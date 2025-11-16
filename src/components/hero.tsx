"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { imageMap } from '@/lib/images';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowRight, MessageSquare, Tag } from 'lucide-react';
import { Logo } from './logo';

const WHATSAPP_LINK_CONSULT = "https://wa.me/5511997725517?text=Olá! Gostaria de consultar sobre pacotes.";
const WHATSAPP_LINK_REVEILLON = "https://wa.me/5511997725517?text=Olá! Gostaria de consultar sobre Natal e Réveillon.";

const promoCards = [
  {
    title: "Tarifário e Pacotes para Novembro",
    buttonText: "VER TARIFAS",
    href: "#tarifario",
    icon: <ArrowRight className="h-4 w-4" />
  },
  {
    title: "Feriado da Consciência Negra",
    subtitle: "Confira nosso Pacote",
    buttonText: "CONSULTAR PACOTE",
    href: WHATSAPP_LINK_CONSULT,
    icon: <MessageSquare className="h-4 w-4" />
  },
  {
    title: "Natal e Réveillon: consulte-nos",
    subtitle: "(11) 99772-5517",
    buttonText: "CONSULTAR",
    href: WHATSAPP_LINK_REVEILLON,
    icon: <MessageSquare className="h-4 w-4" />
  },
  {
    title: "Desconto para pagamento à vista",
    badge: "ECONOMIA GARANTIDA",
  },
];

export default function Hero() {
  const heroImage = imageMap.get('hero-background');

  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full flex flex-col justify-center items-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <div className="mb-8 animate-fade-in-down">
          <Logo className="h-20 w-auto" />
        </div>
        
        <div className="w-full max-w-4xl">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {promoCards.map((card, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="flex flex-col justify-between h-full bg-black/30 backdrop-blur-sm border-white/20 text-white">
                      <CardContent className="flex flex-col items-center justify-center text-center p-6 flex-grow">
                        <h3 className="font-headline font-semibold text-lg">{card.title}</h3>
                        {card.subtitle && <p className="text-sm text-neutral-300 mt-1">{card.subtitle}</p>}
                        {card.badge && <Badge variant="secondary" className="mt-4 text-sm">{card.badge}</Badge>}
                        {card.buttonText && (
                          <Button asChild variant="default" size="sm" className="mt-4 bg-primary hover:bg-primary/90">
                            <Link href={card.href || '#'} target={card.href?.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                              {card.icon}
                              <span className="ml-2">{card.buttonText}</span>
                            </Link>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-20px] top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-white/40 border-none" />
            <CarouselNext className="absolute right-[-20px] top-1/2 -translate-y-1/2 text-white bg-white/20 hover:bg-white/40 border-none" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
