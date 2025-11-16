import Header from '@/components/header';
import Hero from '@/components/hero';
import ImportantNotice from '@/components/important-notice';
import About from '@/components/about';
import Accommodations from '@/components/accommodations';
import Tariffs from '@/components/tariffs';
import ContactFooter from '@/components/contact-footer';
import Copyright from '@/components/copyright';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow">
        <Hero />
        <Header />
        <ImportantNotice />
        <About />
        <Accommodations />
        <Tariffs />
        <ContactFooter />
      </main>
      <Copyright />
    </div>
  );
}
