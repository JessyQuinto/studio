import Image from 'next/image';
import Link from 'next/link';
import type { Product, Seller } from '@/lib/types';
import { getPlaceholderImageById, getSellerById } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const seller = getSellerById(product.sellerId) as Seller;
  const image = getPlaceholderImageById(product.imageId);

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-square relative">
            {image && (
              <Image
                src={image.imageUrl}
                alt={product.title}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="font-headline text-xl leading-tight truncate">
            {product.title}
          </CardTitle>
          <CardDescription className="mt-1 text-sm text-muted-foreground">
            by {seller.storeName}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <p className="text-lg font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
