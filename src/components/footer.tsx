import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          © {new Date().getFullYear()} TNSDOGM – Tênis Importados. Todos os direitos reservados.
        </p>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <Button asChild variant="ghost" size="icon" aria-label="Instagram">
            <Link href="https://instagram.com/tnsdogm" target="_blank" rel="noopener noreferrer">
              <Instagram className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
