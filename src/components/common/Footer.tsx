import { Feather } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Feather className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-bold">
              Artesanía Auténtica
            </span>
          </div>
          <nav className="flex gap-4 mb-4 md:mb-0">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">About</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
          </nav>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Artesanía Auténtica. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
