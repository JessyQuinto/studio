import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductById, getSellerById, getPlaceholderImageById } from '@/lib/data';
import type { Seller } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const seller = getSellerById(product.sellerId) as Seller;
  const image = getPlaceholderImageById(product.imageId);

  return (
    <div className="container mx-auto px-4 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to all products
      </Link>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
          {image && (
            <Image
              src={image.imageUrl}
              alt={product.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>

        <div className="flex flex-col">
          <Badge variant="secondary" className="w-fit">
            {product.category}
          </Badge>
          <h1 className="font-headline text-4xl lg:text-5xl font-bold my-4">
            {product.title}
          </h1>
          <p className="text-3xl font-semibold text-primary mb-4">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <Separator className="my-8" />

          <div className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider">
              Sold by
            </h2>
            <p className="text-xl font-headline">{seller.storeName}</p>
            <p className="text-sm text-muted-foreground italic">
              "{seller.bio}"
            </p>
          </div>

          <div className="mt-auto pt-8">
            <Link href="/checkout">
              <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Add to Cart
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
