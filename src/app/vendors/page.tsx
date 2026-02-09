
"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Star, Clock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const VENDORS = [
  {
    id: '1',
    name: 'Taco Haven',
    category: 'Mexican',
    rating: 4.8,
    reviews: 124,
    time: '5-10 min',
    image: 'taco-stand',
    address: 'Main St & 4th Ave'
  },
  {
    id: '2',
    name: 'Burger Boss',
    category: 'American',
    rating: 4.6,
    reviews: 89,
    time: '10-15 min',
    image: 'burger-truck',
    address: 'Union Square'
  },
  {
    id: '3',
    name: 'City Brews',
    category: 'Coffee',
    rating: 4.9,
    reviews: 215,
    time: '2-5 min',
    image: 'coffee-cart',
    address: 'Financial District'
  },
  {
    id: '4',
    name: 'Classic Dogs',
    category: 'Street Food',
    rating: 4.5,
    reviews: 56,
    time: '2 min',
    image: 'hot-dog-stand',
    address: 'Central Park Entrance'
  }
];

export default function VendorsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVendors = VENDORS.filter(v => 
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 flex-grow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold font-headline mb-2">Find Local Vendors</h1>
            <p className="text-muted-foreground">Discover the best street food and services near you.</p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name or cuisine..." 
              className="pl-10 h-12 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredVendors.map((vendor) => {
            const vendorImage = PlaceHolderImages.find(img => img.id === vendor.image);
            return (
              <Link key={vendor.id} href={`/vendors/${vendor.id}`}>
                <Card className="h-full overflow-hidden hover:shadow-lg transition-all border-none group">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={vendorImage?.imageUrl || 'https://picsum.photos/seed/vendor/400/300'}
                      alt={vendor.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-3 right-3 bg-white/90 text-primary hover:bg-white backdrop-blur-sm border-none">
                      {vendor.category}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-headline font-bold text-lg">{vendor.name}</h3>
                      <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
                        <Star className="h-4 w-4 fill-current" />
                        {vendor.rating}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary/60" />
                        {vendor.address}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary/60" />
                        {vendor.time}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 border-t bg-slate-50/50 flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">{vendor.reviews} reviews</span>
                    <Button variant="link" size="sm" className="p-0 text-primary font-bold h-auto">
                      View Menu
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            )
          })}
        </div>

        {filteredVendors.length === 0 && (
          <div className="text-center py-24">
            <div className="bg-slate-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">No vendors found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms.</p>
            <Button variant="outline" className="mt-6" onClick={() => setSearchTerm('')}>
              Clear Search
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
