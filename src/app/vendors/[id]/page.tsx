
"use client";

import { useState, use } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Minus, 
  ShoppingBag, 
  MapPin, 
  Star, 
  Flame, 
  ChevronLeft,
  Share2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const MENU_ITEMS = [
  { 
    id: 'm1', 
    name: 'Tacos al Pastor', 
    price: 3.50, 
    desc: '3 soft corn tacos with marinated pork, pineapple, onion & cilantro.', 
    category: 'Tacos',
    image: 'https://picsum.photos/seed/taco1/300/200',
    popular: true 
  },
  { 
    id: 'm2', 
    name: 'Quesabirria', 
    price: 4.50, 
    desc: 'Beef birria with melted cheese and consommé on the side.', 
    category: 'Tacos',
    image: 'https://picsum.photos/seed/birria/300/200',
    spicy: true 
  },
  { 
    id: 'm3', 
    name: 'Elote Loco', 
    price: 3.00, 
    desc: 'Sweet corn on a stick with mayo, cheese, chili powder, and lime.', 
    category: 'Snacks',
    image: 'https://picsum.photos/seed/corn/300/200'
  },
  { 
    id: 'm4', 
    name: 'Churros de Canela', 
    price: 2.50, 
    desc: '2 large churros dusted with cinnamon sugar.', 
    category: 'Dessert',
    image: 'https://picsum.photos/seed/churro/300/200'
  },
  { 
    id: 'm5', 
    name: 'Agua de Jamaica', 
    price: 2.00, 
    desc: 'Homemade hibiscus cold tea.', 
    category: 'Drinks',
    image: 'https://picsum.photos/seed/drink/300/200'
  },
];

export default function VendorDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { toast } = useToast();
  const [cart, setCart] = useState<Record<string, number>>({});
  
  const addToCart = (id: string, name: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    toast({
      title: "Agregado",
      description: `${name} se añadió a tu orden.`,
    });
  };

  const removeFromCart = (id: string) => {
    if (cart[id] > 0) {
      setCart(prev => ({ ...prev, [id]: prev[id] - 1 }));
    }
  };

  const cartTotal = MENU_ITEMS.reduce((acc, item) => acc + (item.price * (cart[item.id] || 0)), 0);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Mobile Header Nav */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4">
        <Button variant="secondary" size="icon" className="rounded-full bg-white/80 backdrop-blur-sm shadow-sm" asChild>
          <Link href="/vendors"><ChevronLeft className="h-6 w-6" /></Link>
        </Button>
        <Button variant="secondary" size="icon" className="rounded-full bg-white/80 backdrop-blur-sm shadow-sm">
          <Share2 className="h-5 w-5" />
        </Button>
      </div>

      {/* Hero Banner */}
      <div className="relative h-72 w-full">
        <Image
          src="https://picsum.photos/seed/puesto/800/600"
          alt="Street Food Banner"
          fill
          className="object-cover"
          priority
          data-ai-hint="street food stall"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      {/* Vendor Info Section */}
      <div className="container mx-auto px-4 -mt-16 relative z-10">
        <Card className="border-none shadow-xl rounded-3xl overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-black font-headline text-foreground leading-none mb-2">El Rey del Taco</h1>
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Esquina 5ta y Central</span>
                </div>
              </div>
              <div className="bg-accent text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold shadow-lg">
                <Star className="h-4 w-4 fill-white" />
                <span>4.9</span>
              </div>
            </div>

            <div className="flex gap-4 py-2 overflow-x-auto no-scrollbar border-t mt-4">
              <Badge variant="secondary" className="whitespace-nowrap rounded-lg px-4 py-1.5 bg-primary/10 text-primary border-none">
                Abierto Ahora
              </Badge>
              <Badge variant="secondary" className="whitespace-nowrap rounded-lg px-4 py-1.5">
                5-10 min
              </Badge>
              <Badge variant="secondary" className="whitespace-nowrap rounded-lg px-4 py-1.5">
                Efectivo / QR
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Categories / Sticky Selector could go here */}
        <div className="mt-10 mb-6">
          <h2 className="text-2xl font-black font-headline flex items-center gap-2">
            <Flame className="h-6 w-6 text-primary" />
            Lo Más Caliente
          </h2>
        </div>

        {/* Menu Grid */}
        <div className="grid gap-6">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl p-4 flex gap-4 shadow-sm border border-border/50 active:scale-[0.98] transition-all">
              <div className="relative h-24 w-24 rounded-2xl overflow-hidden flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
                {item.popular && (
                  <div className="absolute top-1 left-1 bg-accent text-[10px] text-white px-1.5 py-0.5 rounded-md font-bold uppercase tracking-tighter">
                    Best Seller
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                    <span className="font-black text-primary text-lg">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                
                <div className="flex justify-end mt-2">
                  <div className="flex items-center gap-2 bg-secondary rounded-full p-1">
                    {cart[item.id] > 0 && (
                      <>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-full hover:bg-white"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-black text-sm w-4 text-center">{cart[item.id]}</span>
                      </>
                    )}
                    <Button 
                      variant="primary" 
                      size="icon" 
                      className="h-8 w-8 rounded-full bg-primary text-white shadow-md active:scale-90"
                      onClick={() => addToCart(item.id, item.name)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Bar - Fixed at Bottom */}
      {cartCount > 0 && (
        <div className="fixed bottom-8 left-4 right-4 z-50 animate-in slide-in-from-bottom-10 duration-300">
          <Button className="w-full h-16 bg-primary text-white shadow-2xl flex justify-between px-8 rounded-3xl border-4 border-white/20">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 h-10 w-10 flex items-center justify-center rounded-2xl font-black text-lg">
                {cartCount}
              </div>
              <span className="font-black text-xl tracking-tight uppercase">Ver mi Orden</span>
            </div>
            <span className="font-black text-xl">${cartTotal.toFixed(2)}</span>
          </Button>
        </div>
      )}
    </div>
  );
}
