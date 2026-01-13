import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Smartphone } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/products';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function Home() {
  const heroImage = products[0];
  const featuredProducts = products.slice(1, 6);

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="relative z-20 container mx-auto px-4 flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight drop-shadow-lg font-headline">
            Tênis Importados <span className="text-destructive">100% Originais</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200 drop-shadow-md">
            Qualidade e estilo que marcam seus passos. Encontre os modelos mais desejados do mundo.
          </p>
          <Button asChild size="lg" className="mt-8 bg-destructive hover:bg-destructive/90 text-destructive-foreground">
            <Link href="#catalog">Ver Catálogo</Link>
          </Button>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">Nosso Catálogo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section id="highlights" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Novos Modelos em Breve</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-12">
            Estamos sempre buscando as últimas tendências e os lançamentos mais aguardados. Fique de olho nas novidades!
          </p>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {featuredProducts.map((product) => (
                <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <ProductCard product={product} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Entre em Contato</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Pronto para garantir o seu? Fale conosco e faça seu pedido.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#E1306C] hover:bg-[#c92a60] text-white">
              <Link href="https://instagram.com/tnsdogm" target="_blank" rel="noopener noreferrer">
                <Instagram />
                Comprar no Instagram
              </Link>
            </Button>
            <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#1DA851] text-white">
              <Link href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                <Smartphone />
                Comprar no WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
