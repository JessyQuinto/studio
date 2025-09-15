import { ProductCard } from '@/components/ProductCard';
import { allProducts } from '@/lib/data';
import type { Product } from '@/lib/types';

export default function Home() {
  const approvedProducts = allProducts.filter(
    (product) => product.status === 'approved'
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center my-12">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
          Discover Authentic Craftsmanship
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Explore a curated collection of unique, handcrafted goods from artisans
          around the world.
        </p>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-semibold mb-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {approvedProducts.map((product) => (
            <ProductCard key={product.id} product={product as Product} />
          ))}
        </div>
      </section>
    </div>
  );
}
