import Link from 'next/link';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppFAB() {
  const WHATSAPP_LINK = "https://wa.me/5511997725517?text=Olá! Vim pelo site e gostaria de mais informações.";

  return (
    <Link 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center h-16 w-16 rounded-full bg-whatsapp-green text-white shadow-lg transition-transform hover:scale-110"
      aria-label="Fale Conosco pelo WhatsApp"
    >
      <MessageSquare className="h-8 w-8" />
    </Link>
  );
}
