"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MessageSquare } from "lucide-react";
import Link from "next/link";

const WHATSAPP_LINK_BUDGET = "https://wa.me/5511997725517?text=Olá! Gostaria de solicitar um orçamento.";

const tariffPackages = [
  {
    id: "dezembro",
    title: "Dezembro 2025 (exceto Natal e Réveillon)",
    content: "Consulte nossos valores especiais para o mês de Dezembro. Aproveite o início do verão conosco!",
  },
  {
    id: "consciencia-negra",
    title: "Feriado da Consciência Negra 2025",
    content: "Pacote especial para o feriado. Inclui café da manhã e late check-out. Entre em contato para mais detalhes.",
  },
  {
    id: "proclamacao-republica",
    title: "15 de Novembro - Proclamação da República 2025",
    content: "Aproveite o feriado prolongado em Boracéia. Temos pacotes para casais e famílias.",
  },
  {
    id: "finados",
    title: "Finados 2025",
    content: "Pacote de 3 dias e 2 noites com condições especiais. Garanta já sua reserva!",
  },
  {
    id: "novembro",
    title: "Novembro 2025",
    content: "Tarifas promocionais durante todo o mês de Novembro. Perfeito para uma escapada antes da alta temporada.",
  },
];

export default function Tariffs() {
  return (
    <section id="tarifario" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
            Tarifas e Pacotes
          </h2>
          <p className="text-muted-foreground mt-2 text-lg">
            Confira nossos valores para 2025
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {tariffPackages.map((pkg) => (
            <AccordionItem key={pkg.id} value={pkg.id}>
              <AccordionTrigger className="font-headline text-lg hover:no-underline">
                {pkg.title}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {pkg.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12 flex flex-col items-center">
            <Badge variant="secondary" className="text-base mb-6 p-2">
            💰 Desconto especial para pagamento à vista!
            </Badge>
          <Button asChild size="lg" variant="secondary" className="text-base md:text-lg py-6 px-6 md:px-8">
            <Link href={WHATSAPP_LINK_BUDGET} target="_blank" rel="noopener noreferrer">
              <MessageSquare className="mr-3 h-5 w-5 md:h-6 md:w-6" />
              SOLICITAR ORÇAMENTO
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
