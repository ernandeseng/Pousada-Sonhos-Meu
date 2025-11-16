import Image from 'next/image';
import { imageMap } from '@/lib/images';
import { MapPin, Waves, ShoppingCart, UtensilsCrossed } from 'lucide-react';

const galleryImages = [
  imageMap.get('about-gallery-1'),
  imageMap.get('about-gallery-2'),
  imageMap.get('about-gallery-3'),
  imageMap.get('about-gallery-4'),
].filter(Boolean) as any[];

const features = [
  {
    icon: <Waves className="h-8 w-8 text-accent" />,
    title: 'A 600m da Praia',
    description: 'Nossa pousada está a uma curta caminhada da tranquila e limpa Praia de Boracéia, ideal para toda a família.',
  },
  {
    icon: <UtensilsCrossed className="h-8 w-8 text-accent" />,
    title: 'Lazer e Pesca',
    description: 'A praia oferece locais excelentes para pesca nas encostas e um belíssimo pôr-do-sol.',
  },
  {
    icon: <ShoppingCart className="h-8 w-8 text-accent" />,
    title: 'Comércio Próximo',
    description: 'Conte com a conveniência de bares, pizzarias, restaurantes e supermercados a poucos passos.',
  },
  {
    icon: <MapPin className="h-8 w-8 text-accent" />,
    title: 'Localização Estratégica',
    description: 'Estamos localizados a apenas 1km do famoso Condomínio Morada da Praia.',
  }
];

export default function About() {
  return (
    <section id="pousada" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
             <div className="text-center md:text-left mb-12">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
                Um Refúgio de Paz em Bertioga
                </h2>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
                Descubra a tranquilidade e a natureza na Pousada Sonhos Meu, o local perfeito para criar memórias inesquecíveis com sua família.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col items-center text-center md:flex-row md:text-left md:items-start gap-4">
                  <div className="flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold font-headline text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
            {galleryImages.map((img, index) => (
              <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover aspect-[3/2] transform hover:scale-105 transition-transform duration-300"
                  data-ai-hint={img.imageHint}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
