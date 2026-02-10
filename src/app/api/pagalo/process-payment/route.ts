import { NextRequest, NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { SERVICE_FEE_GTQ, PAGALO_API_URL } from '@/lib/constants';
import { FieldValue } from 'firebase-admin/firestore';

interface PagaloPaymentRequest {
  orderId: string;
  vendorId: string;
  branchId: string;
  amount: number;
  items: { id_producto: string; cantidad: number; nombre: string; precio: number }[];
  card: {
    nameCard: string;
    accountNumber: string;
    expirationMonth: string;
    expirationYear: string;
    cvv: string;
  };
  customer: {
    firstName: string;
    lastName: string;
    email: string;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: PagaloPaymentRequest = await request.json();
    const { orderId, vendorId, branchId, amount, items, card, customer } = body;

    if (!orderId || !amount || amount < 1 || !card.accountNumber) {
      return NextResponse.json(
        { error: 'Datos incompletos para procesar el pago.' },
        { status: 400 }
      );
    }

    // Validate environment variables
    const idenEmpresa = process.env.PAGALO_IDEN_EMPRESA;
    const keyPublic = process.env.PAGALO_KEY_PUBLIC;
    const keySecret = process.env.PAGALO_KEY_SECRET;
    const token = process.env.PAGALO_TOKEN;

    if (!idenEmpresa || !keyPublic || !keySecret || !token) {
      console.error('Pagalo credentials not configured');
      return NextResponse.json(
        { error: 'Pasarela de pago no configurada.' },
        { status: 500 }
      );
    }

    // Build Pagalo request
    const pagaloBody = {
      empresa: {
        idenEmpresa,
        key_public: keyPublic,
        key_secret: keySecret,
      },
      cliente: {
        firstName: customer.firstName || 'Cliente',
        lastName: customer.lastName || '',
        street1: '',
        city: 'Guatemala',
        state: 'Guatemala',
        country: 'GT',
        postalCode: '01001',
        email: customer.email || 'cliente@svh.gt',
        ipAddress: request.headers.get('x-forwarded-for') || '0.0.0.0',
        Total: amount,
        fecha_transaccion: new Date().toISOString().split('T')[0],
        identifier: 'CF',
      },
      tarjetaPagalo: {
        nameCard: card.nameCard,
        accountNumber: card.accountNumber.replace(/\s/g, ''),
        expirationMonth: card.expirationMonth.padStart(2, '0'),
        expirationYear: card.expirationYear,
        CVVCard: card.cvv,
      },
      detalle: items.map((item, idx) => ({
        id_producto: item.id_producto || String(idx + 1),
        cantidad: item.cantidad,
        tipo: 'product',
        nombre: item.nombre,
        precio: item.precio,
      })),
    };

    // Call Pagalo API
    const pagaloResponse = await fetch(`${PAGALO_API_URL}/${token}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pagaloBody),
    });

    const pagaloData = await pagaloResponse.json();

    const db = getAdminFirestore();
    const orderRef = db.collection('orders').doc(orderId);

    // Check Pagalo response - decision "ACCEPT" means payment succeeded
    const isSuccess =
      pagaloData.decision === 'ACCEPT' ||
      pagaloData.status === 'ACCEPT' ||
      pagaloData.estado === 'ACEPTADA' ||
      pagaloResponse.ok && pagaloData.decision !== 'DECLINE';

    if (isSuccess && pagaloData.decision !== 'DECLINE') {
      const pagaloTxnId = pagaloData.transaccion || pagaloData.id || pagaloData.referencia || orderId;

      // Update order to paid
      await orderRef.update({
        status: 'paid',
        pagaloTransactionId: pagaloTxnId,
        paymentStatus: 'succeeded',
        paidAt: Date.now(),
        updatedAt: Date.now(),
      });

      // Calculate vendor amount
      const vendorAmount = amount - SERVICE_FEE_GTQ;

      // Create transaction record
      const transactionRef = db.collection('transactions').doc();
      await transactionRef.set({
        id: transactionRef.id,
        orderId,
        vendorId: vendorId || '',
        branchId: branchId || '',
        amount,
        serviceFee: SERVICE_FEE_GTQ,
        vendorAmount: Math.max(0, vendorAmount),
        pagaloTransactionId: pagaloTxnId,
        currency: 'gtq',
        status: 'succeeded',
        createdAt: Date.now(),
      });

      // Update wallet balance
      if (vendorId) {
        const walletRef = db.collection('wallets').doc(vendorId);
        const walletDoc = await walletRef.get();

        if (walletDoc.exists) {
          await walletRef.update({
            balance: FieldValue.increment(Math.max(0, vendorAmount)),
            totalEarned: FieldValue.increment(Math.max(0, vendorAmount)),
            updatedAt: Date.now(),
          });
        }
      }

      return NextResponse.json({
        success: true,
        transactionId: pagaloTxnId,
        message: 'Pago procesado exitosamente.',
      });
    } else {
      // Payment failed
      const errorMessage =
        pagaloData.descripcion ||
        pagaloData.message ||
        pagaloData.error ||
        'El pago fue rechazado.';

      await orderRef.update({
        paymentStatus: 'failed',
        updatedAt: Date.now(),
      });

      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 402 }
      );
    }
  } catch (error: any) {
    console.error('Error processing Pagalo payment:', error);
    return NextResponse.json(
      { error: error.message || 'Error interno del servidor.' },
      { status: 500 }
    );
  }
}
