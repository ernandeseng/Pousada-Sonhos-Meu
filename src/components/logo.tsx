import Image from 'next/image';
import Link from 'next/link';
import { imageMap } from '@/lib/images';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  const logoImage = imageMap.get('logo');
  if (!logoImage) return null;

  return (
    <Link href="/" aria-label="Página Principal da Pousada Sonhos Meu">
      <Image
        src={logoImage.imageUrl}
        alt={logoImage.description}
        width={200}
        height={55}
        priority
        className={cn("h-10 w-auto md:h-12", className)}
      />
    </Link>
  );
}
