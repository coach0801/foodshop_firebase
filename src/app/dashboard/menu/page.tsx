
"use client";

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  ArrowLeft,
  LayoutGrid
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

function MenuContent() {
  const searchParams = useSearchParams();
  const branchId = searchParams.get('branch') || 'default';
  
  const [menu] = useState([
    { id: '1', name: 'Classic Street Taco', category: 'Tacos', price: 3.50, status: 'Active' },
    { id: '2', name: 'Al Pastor Especial', category: 'Tacos', price: 4.25, status: 'Active' },
    { id: '3', name: 'Churros (3pcs)', category: 'Sides', price: 5.00, status: 'Active' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <Link href="/dashboard"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold font-headline">Gestionar Menú</h1>
            <Badge variant="secondary" className="mt-1">
              Segmentado: {branchId === 'b1' ? 'Sucursal Centro' : 'Sucursal Norte'}
            </Badge>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar en esta sucursal..." className="pl-10 h-12 rounded-xl" />
            </div>
            <Button className="bg-primary hover:bg-primary/90 rounded-xl h-12 px-6">
              <Plus className="mr-2 h-5 w-5" />
              Nuevo Producto
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="px-6 py-4 text-left">Producto</th>
                  <th className="px-6 py-4 text-left">Categoría</th>
                  <th className="px-6 py-4 text-left">Precio</th>
                  <th className="px-6 py-4 text-left">Estado</th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {menu.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-black text-slate-900">{item.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="font-medium bg-white">{item.category}</Badge>
                    </td>
                    <td className="px-6 py-4 font-black text-primary">${item.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${item.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`} />
                        <span className="font-bold text-slate-600">{item.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl">
                          <DropdownMenuItem className="flex items-center gap-2 py-2">
                            <Edit2 className="h-4 w-4" /> Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem className="flex items-center gap-2 py-2 text-destructive">
                            <Trash2 className="h-4 w-4" /> Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function MenuManagementPage() {
  return (
    <Suspense fallback={<div>Cargando menú...</div>}>
      <MenuContent />
    </Suspense>
  );
}
