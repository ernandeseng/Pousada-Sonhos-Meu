import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { imageMap } from '@/lib/images';
import { Waves, ToyBrick, UtensilsCrossed, Dices, Coffee, BedDouble } from 'lucide-react';

const facilities = [
  {
    icon: <Waves className="h-8 w-8 text-accent" />,
    title: 'Piscina',
    description: 'Com 12m de comprimento e 6m de largura com profundidade de 1,40m em toda a sua extensão.',
    image: imageMap.get('facilities-pool'),
  },
  {
    icon: <ToyBrick className="h-8 w-8 text-accent" />,
    title: 'Mini Playground',
    description: 'Diversão garantida para as crianças.',
    image: imageMap.get('facilities-playground'),
  },
  {
    icon: <UtensilsCrossed className="h-8 w-8 text-accent" />,
    title: 'Churrasqueira',
    description: 'Área de uso coletivo, podendo também ser utilizada pelas mamães.',
    image: imageMap.get('facilities-bbq'),
  },
  {
    icon: <Dices className="h-8 w-8 text-accent" />,
    title: '2 Mesas de Bilhar',
    description: 'Entretenimento para toda família.',
    image: imageMap.get('facilities-billiards'),
  },
  {
    icon: <Coffee className="h-8 w-8 text-accent" />,
    title: 'Café da Manhã Continental',
    description: 'Incluso na diária e é servido das 8h às 10:30h.',
    image: imageMap.get('facilities-breakfast'),
  },
  {
    icon: <BedDouble className="h-8 w-8 text-accent" />,
    title: 'Suítes Espaçosas',
    description: 'Suítes para até 6 pessoas.',
    image: imageMap.get('facilities-suite'),
  },
];

export default function Accommodations() {
  return (
    <section id="acomodacoes" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Acomodações e Comodidades
          </h2>
          <div className="prose max-w-none text-muted-foreground mx-auto text-center">
            <p>
              Para a comodidade dos nossos hóspedes, oferecemos um kit praia (duas cadeiras e um guarda-sol) para cada suíte, frigobar (abastecido pelo hóspede), as suítes são equipadas com várias tomadas, todas com voltagem de 220V.
            </p>
            <p>
              Nas dependências da pousada temos o refeitório onde é servido o café da manhã, a churrasqueira coletiva, onde disponibilizamos o fogão, micro-ondas, além dos utensílios para o preparo do churrasco ou para as mamães prepararem as refeições e a mamadeira dos bebês.
            </p>
            <p>
              Temos ainda um mini playground e duas mesas de bilhar, além da nossa piscina para completar a diversão.
            </p>
            <p className="font-semibold text-primary/80">
              ⚠️ A utilização de todas as áreas em comum devem respeitar o limite das 23hs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {facilities.map((facility, index) => (
            <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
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
      </div>
    </section>
  );
}
