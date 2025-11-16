"use client";

import Image from 'next/image';
import { imageMap } from '@/lib/images';
import { Logo } from './logo';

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
        
        <div className="max-w-4xl text-center">
            <h1 
                className="text-4xl md:text-6xl font-extrabold font-headline text-white drop-shadow-lg animate-fade-in-up"
                style={{ animationDelay: '0.2s' }}
            >
                Seu refúgio tropical em Boracéia
            </h1>
            <p 
                className="mt-4 text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto drop-shadow-md animate-fade-in-up"
                style={{ animationDelay: '0.4s' }}
            >
                Lazer, tranquilidade e natureza a 600m da praia
            </p>
        </div>

      </div>
    </section>
  );
}
