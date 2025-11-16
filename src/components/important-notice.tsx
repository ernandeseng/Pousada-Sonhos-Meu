import { Ban } from 'lucide-react';

export default function ImportantNotice() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-4 md:px-6">
        <div className="flex items-center justify-center gap-4 text-center">
          <Ban className="h-6 w-6 flex-shrink-0" />
          <p className="text-sm md:text-base font-medium">
            É EXPRESSAMENTE PROIBIDO FUMAR NAS SUÍTES E ÁREAS DE USO COLETIVO.
          </p>
        </div>
      </div>
    </section>
  );
}
