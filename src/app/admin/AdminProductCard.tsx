'use client';

import { useState } from 'react';
import Image from 'next/image';
import { approveProduct, type ApproveProductOutput } from '@/ai/flows/approve-products';
import { getPlaceholderImageById, getSellerById } from '@/lib/data';
import type { Product, Seller } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, ThumbsUp, ThumbsDown, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface AdminProductCardProps {
  product: Product;
  onDecision: (productId: string) => void;
}

export function AdminProductCard({ product, onDecision }: AdminProductCardProps) {
  const { toast } = useToast();
  const [aiResult, setAiResult] = useState<ApproveProductOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const seller = getSellerById(product.sellerId) as Seller;
  const image = getPlaceholderImageById(product.imageId);

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setAiResult(null);
    try {
      const result = await approveProduct({
        title: product.title,
        description: product.description,
      });
      setAiResult(result);
    } catch (error) {
      console.error('AI suggestion failed:', error);
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Could not get AI suggestion.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDecision = (decision: 'Approved' | 'Rejected') => {
    toast({
      title: `Product ${decision}`,
      description: `"${product.title}" has been ${decision.toLowerCase()}.`,
    });
    onDecision(product.id);
  };

  return (
    <Card className="overflow-hidden">
      <div className="grid md:grid-cols-3">
        <div className="md:col-span-2">
          <CardHeader>
            <Badge variant="secondary" className="w-fit mb-2">{product.category}</Badge>
            <CardTitle className="font-headline text-2xl">{product.title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Submitted by: <span className="font-medium text-foreground">{seller.storeName}</span> | Price: <span className="font-medium text-foreground">${product.price.toFixed(2)}</span>
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/80">{product.description}</p>
            <div className="mt-6">
              <Button onClick={handleGetSuggestion} disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Get AI Suggestion
              </Button>
              {aiResult && (
                <Alert className={`mt-4 ${aiResult.recommendation === 'approve' ? 'border-green-500' : 'border-red-500'}`}>
                    {aiResult.recommendation === 'approve' ? <CheckCircle className="h-4 w-4 text-green-500" /> : <XCircle className="h-4 w-4 text-red-500" />}
                  <AlertTitle className="font-semibold">AI Recommendation: {aiResult.recommendation === 'approve' ? "Approve" : "Reject"}</AlertTitle>
                  <AlertDescription>
                    <strong>Reasoning:</strong> {aiResult.reasoning}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </div>
        <div className="md:col-span-1 p-4 md:p-0 flex flex-col">
            <div className="relative aspect-square w-full h-auto bg-muted md:rounded-l-none rounded-lg overflow-hidden">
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
            <CardFooter className="flex-1 flex items-end gap-2 p-4 pb-4 md:p-6">
                <Button variant="outline" className="w-full" onClick={() => handleDecision('Approved')}>
                    <ThumbsUp className="mr-2 h-4 w-4" /> Approve
                </Button>
                <Button variant="destructive" className="w-full" onClick={() => handleDecision('Rejected')}>
                    <ThumbsDown className="mr-2 h-4 w-4" /> Reject
                </Button>
            </CardFooter>
        </div>
      </div>
    </Card>
  );
}
