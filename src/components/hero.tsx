"use client";

import Image from 'next/image';
import { imageMap } from '@/lib/images';
import { Logo } from './logo';
import { BlurFade } from './ui/blur-fade';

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
        <BlurFade delay={0.15} inView>
            <Logo className="h-20 w-auto mb-8" />
        </BlurFade>
        
        <div className="max-w-4xl text-center">
            <BlurFade delay={0.25} inView>
                <h1 
                    className="text-4xl md:text-6xl font-extrabold font-headline text-white drop-shadow-lg"
                >
                    Seu refúgio tropical em Boracéia
                </h1>
            </BlurFade>
            <BlurFade delay={0.35} inView>
                <p 
                    className="mt-4 text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto drop-shadow-md"
                >
                    Lazer, tranquilidade e natureza a 600m da praia
                </p>
            </BlurFade>
        </div>

      </div>
    </section>
  );
}
