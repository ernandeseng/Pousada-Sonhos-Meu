import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { imageMap } from '@/lib/images';
import { Waves, ToyBrick, UtensilsCrossed, Dices, Coffee, BedDouble, Wifi, Tv, ParkingSquare } from 'lucide-react';

const facilities = [
  {
    icon: <Waves className="h-8 w-8 text-accent" />,
    title: 'Piscina Ampla',
    description: 'Relaxe em nossa piscina de 12x6m, com 1,40m de profundidade, perfeita para adultos e crianças.',
    image: imageMap.get('facilities-pool'),
  },
  {
    icon: <BedDouble className="h-8 w-8 text-accent" />,
    title: 'Suítes Confortáveis',
    description: 'Oferecemos suítes para até 6 pessoas, equipadas com frigobar e tomadas 220V.',
    image: imageMap.get('facilities-suite'),
  },
  {
    icon: <UtensilsCrossed className="h-8 w-8 text-accent" />,
    title: 'Cozinha e Churrasqueira',
    description: 'Área coletiva com fogão, micro-ondas e utensílios para seu churrasco ou refeições rápidas.',
    image: imageMap.get('facilities-bbq'),
  },
  {
    icon: <Coffee className="h-8 w-8 text-accent" />,
    title: 'Café da Manhã Completo',
    description: 'Comece seu dia bem com nosso delicioso café da manhã continental, incluso na diária.',
    image: imageMap.get('facilities-breakfast'),
  },
  {
    icon: <Dices className="h-8 w-8 text-accent" />,
    title: 'Salão de Jogos',
    description: 'Divirta-se com a família e amigos em nossas duas mesas de bilhar profissionais.',
    image: imageMap.get('facilities-billiards'),
  },
  {
    icon: <ToyBrick className="h-8 w-8 text-accent" />,
    title: 'Playground para Crianças',
    description: 'Um espaço seguro e divertido para os pequenos gastarem energia e fazerem novas amizades.',
    image: imageMap.get('facilities-playground'),
  },
];

export default function Accommodations() {
  return (
    <section id="acomodacoes" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossa Estrutura para seu Conforto
          </h2>
          <p className="text-lg text-muted-foreground">
            Pensamos em cada detalhe para que sua única preocupação seja relaxar e aproveitar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {facilities.map((facility, index) => (
            <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-card">
              {facility.image && (
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={facility.image.imageUrl}
                    alt={facility.image.description}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                    data-ai-hint={facility.image.imageHint}
                  />
                </div>
              )}
              <CardHeader className="flex-row items-center gap-4">
                {facility.icon}
                <CardTitle className="font-headline text-xl text-foreground">{facility.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{facility.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center p-8 bg-background rounded-lg shadow-md border">
          <h3 className="font-headline text-2xl font-bold text-foreground mb-4">E ainda mais...</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto text-muted-foreground">
            <div className="flex flex-col items-center gap-2">
              <Wifi className="h-7 w-7 text-accent" />
              <span className="font-medium">Wi-Fi Gratuito</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Tv className="h-7 w-7 text-accent" />
              <span className="font-medium">TV nas Suítes</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ParkingSquare className="h-7 w-7 text-accent" />
              <span className="font-medium">Estacionamento</span>
            </div>
             <div className="flex flex-col items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-umbrella h-7 w-7 text-accent"><path d="M22 12a10.06 10.06 1 0 0-20 0Z"/><path d="M12 12v8a2 2 0 0 0 4 0v-2"/></svg>
                </div>
              <span className="font-medium">Kit Praia</span>
            </div>
          </div>
           <p className="text-sm text-primary/80 mt-6 font-semibold">
              ⚠️ A utilização de todas as áreas em comum deve respeitar o limite das 23hs.
            </p>
        </div>

      </div>
    </section>
  );
}
