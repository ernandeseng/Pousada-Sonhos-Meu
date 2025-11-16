import Header from '@/components/header';
import Hero from '@/components/hero';
import ImportantNotice from '@/components/important-notice';
import About from '@/components/about';
import Accommodations from '@/components/accommodations';
import Tariffs from '@/components/tariffs';
import ContactFooter from '@/components/contact-footer';
import Copyright from '@/components/copyright';
import WhatsAppFAB from '@/components/whatsapp-fab';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-16 md:pt-20">
        <Hero />
        <ImportantNotice />
        <About />
        <Accommodations />
        <Tariffs />
        <ContactFooter />
      </main>
      <Copyright />
      <WhatsAppFAB />
    </div>
  );
}
