'use client';

import { useState, useEffect } from 'react';
import { AdminProductCard } from './AdminProductCard';
import { allProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

export default function AdminPage() {
  const [pendingProducts, setPendingProducts] = useState<Product[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setPendingProducts(allProducts.filter((p) => p.status === 'pending'));
    setIsMounted(true);
  }, []);

  const handleProductDecision = (productId: string) => {
    setPendingProducts((prevProducts) =>
      prevProducts.filter((p) => p.id !== productId)
    );
  };
  
  if (!isMounted) {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="font-headline text-4xl font-bold">Loading...</h1>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold">Admin Approval Tool</h1>
        <p className="text-muted-foreground">
          Review new product submissions and use AI assistance to make decisions.
        </p>
      </div>
      <Separator className="mb-8" />
      <div className="space-y-8">
        {pendingProducts.length > 0 ? (
          pendingProducts.map((product) => (
            <AdminProductCard
              key={product.id}
              product={product}
              onDecision={handleProductDecision}
            />
          ))
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h2 className="text-2xl font-semibold text-muted-foreground">All Clear!</h2>
            <p className="text-muted-foreground mt-2">There are no pending products to review.</p>
          </div>
        )}
      </div>
    </div>
  );
}
