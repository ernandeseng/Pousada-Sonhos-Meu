"use client";

import Link from 'next/link';
import { Menu, MessageSquare } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navLinks = [
  { href: '#home', label: 'PRINCIPAL' },
  { href: '#pousada', label: 'A POUSADA' },
  { href: '#acomodacoes', label: 'ACOMODAÇÕES' },
  { href: '#tarifario', label: 'TARIFÁRIO' },
  { href: '#contato', label: 'FALE CONOSCO' },
];

const WHATSAPP_LINK = "https://wa.me/5511997725517?text=Olá! Gostaria de fazer uma reserva.";

export default function Header() {
  const isMobile = useIsMobile();
  const [isSheetOpen, setSheetOpen] = useState(false);

  const NavLinkItems = ({ className }: { className?: string }) => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "text-sm font-medium transition-colors hover:text-primary",
            className
          )}
          onClick={() => isMobile && setSheetOpen(false)}
        >
          {link.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent text-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:h-20 md:px-6">
        <Logo />
        
        {isMobile ? (
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-background text-foreground">
              <div className="p-6">
                <Logo />
              </div>
              <nav className="flex flex-col items-start gap-6 p-6">
                <NavLinkItems className="text-lg" />
                <Button asChild size="lg" className="w-full mt-4" variant="secondary">
                  <Link href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    RESERVAR
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        ) : (
          <div className="flex items-center gap-6">
            <nav className="flex items-center gap-6 text-sm font-medium">
              <NavLinkItems className="hover:text-primary" />
            </nav>
            <Button asChild variant="secondary">
              <Link href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageSquare className="mr-2 h-4 w-4" />
                RESERVAR
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
