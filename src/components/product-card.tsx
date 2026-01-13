import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/products';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Instagram } from 'lucide-react';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="truncate">{product.name}</CardTitle>
        <CardDescription className="text-lg font-semibold text-foreground">{product.price}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center p-0">
        <div className="aspect-square w-full relative">
          <Image
            src={product.imageUrl}
            alt={product.description}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={product.imageHint}
          />
        </div>
      </CardContent>
      <CardFooter className="p-4">
        <Button asChild className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground">
          <Link href="https://instagram.com/tnsdogm" target="_blank" rel="noopener noreferrer">
            <Instagram className="mr-2 h-4 w-4" /> Comprar no Instagram
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
