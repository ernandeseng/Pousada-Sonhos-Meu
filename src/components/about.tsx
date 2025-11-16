import Image from 'next/image';
import { imageMap } from '@/lib/images';

const galleryImages = [
  imageMap.get('about-gallery-1'),
  imageMap.get('about-gallery-2'),
  imageMap.get('about-gallery-3'),
  imageMap.get('about-gallery-4'),
].filter(Boolean) as any[];

export default function About() {
  return (
    <section id="pousada" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-6">
              Conheça a Pousada Sonhos Meu
            </h2>
            <p>
              Localizada a 600m da praia de Boracéia, em Bertioga-SP, a Sonhos Meu Pousada possui todas as condições para que você e sua família tenham um período de lazer e hospedagem muito agradável. Um ótimo lugar para descobrir a tranquilidade junto à natureza.
            </p>
            <p>
              A Praia de Boracéia localiza-se em Bertioga, na divisa com o município de São Sebastião, com uma extensão de 4,7 km. Mar limpo e calmo, com águas claras e grande faixa de areia são ideais para caminhadas, passeios de bicicleta e para as crianças construírem seus castelos de areia. Nas suas encostas, sobre as pedras, um excelente lugar para a pesca e para ver o pôr-do-sol.
            </p>
            <p>
              O local conta com uma infraestrutura com bares, pizzarias, restaurantes, farmácia, Supermercado, etc.
            </p>
            <p className="font-semibold text-foreground">
              📍 Estamos a 1km do Condomínio Morada da Praia.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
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
