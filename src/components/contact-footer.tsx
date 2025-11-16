import { Instagram, Facebook, MessageSquare, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  {
    name: 'Instagram',
    icon: <Instagram className="h-7 w-7 text-white" />,
    href: 'https://www.instagram.com/sonhosmeupousada/',
    hoverColor: 'hover:text-[#E4405F]', // Instagram pink
  },
  {
    name: 'Facebook',
    icon: <Facebook className="h-7 w-7 text-white" />,
    href: 'https://www.facebook.com/pousadasonhosmeu/',
    hoverColor: 'hover:text-[#1877F2]', // Facebook blue
  },
  {
    name: 'WhatsApp',
    icon: <MessageSquare className="h-7 w-7 text-white" />,
    href: 'https://wa.me/5511997725517',
    hoverColor: 'hover:text-whatsapp-green', // WhatsApp green
  },
];

const contactDetails = [
    {
      name: 'WhatsApp',
      value: '(11) 99772-5517',
      href: 'https://wa.me/5511997725517',
      icon: <MessageSquare className="h-5 w-5 mr-3 text-secondary" />,
    },
    {
      name: 'Telefone',
      value: '(13) 3312-1812',
      href: 'tel:+551333121812',
      icon: <Phone className="h-5 w-5 mr-3 text-secondary" />,
    },
    {
      name: 'E-mail',
      value: 'contato@sonhosmeupousada.com.br',
      href: 'mailto:contato@sonhosmeupousada.com.br',
      icon: <Mail className="h-5 w-5 mr-3 text-secondary" />,
    },
]

export default function ContactFooter() {
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.485608298715!2d-45.99240322477543!3d-23.837340378656155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94d2719a710928a3%3A0xe54e262145b2b528!2sSonhos%20Meu%20Pousada!5e0!3m2!1spt-BR!2sbr!4v1716315570221!5m2!1spt-BR!2sbr";
  
  return (
    <footer id="contato" className="bg-gradient-to-br from-accent to-sky-blue-dark text-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12">
          
          <div>
            <h3 className="font-headline text-3xl font-bold mb-6">Visite-nos!</h3>
            <div className="flex items-start mb-6">
                <MapPin className="h-6 w-6 mr-3 mt-1 text-secondary flex-shrink-0" />
                <p className="text-lg">
                    Av. Tenente Ário Pecoraro Jr., 765<br/>
                    Praia de Boracéia - Bertioga/SP
                </p>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-lg border-2 border-secondary/50 shadow-lg">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Pousada Sonhos Meu no Google Maps"
              ></iframe>
            </div>
          </div>
          
          <div>
            <h3 className="font-headline text-3xl font-bold mb-6">Entre em contato:</h3>
            <ul className="space-y-4 mb-8">
              {contactDetails.map((item) => (
                <li key={item.name}>
                    <Link href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center text-lg hover:text-secondary transition-colors">
                        {item.icon}
                        <span>{item.value}</span>
                    </Link>
                </li>
              ))}
            </ul>
            
            <h4 className="font-headline text-2xl font-bold mb-4">Redes Sociais</h4>
            <div className="flex space-x-6">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`transition-transform hover:scale-110 ${social.hoverColor}`}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
