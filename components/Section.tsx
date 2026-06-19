import type { ReactNode } from 'react';

type Tone = 'sel' | 'poivre' | 'ration';

const toneMap: Record<Tone, string> = {
  sel: 'bg-sel text-poivre',
  poivre: 'bg-poivre text-sel',
  ration: 'bg-ration text-sel',
};

export default function Section({
  children,
  tone = 'sel',
  id,
  className = '',
  full = false,
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  full?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative w-full ${toneMap[tone]} ${
        full ? 'min-h-screen flex flex-col justify-center' : 'py-24 md:py-36'
      } ${className}`}
    >
      {children}
    </section>
  );
}

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}
