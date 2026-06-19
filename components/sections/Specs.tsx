'use client';

import { Container } from '../Section';
import Reveal, { RevealStagger, RevealItem } from '../Reveal';
import Counter from '../Counter';

type Spec = {
  value: number | null;
  decimals?: number;
  suffix?: string;
  text?: string;
  label: string;
};

const SPECS: Spec[] = [
  { value: 1.5, decimals: 1, suffix: ' L', label: 'Réservoir d’eau' },
  { value: 0.8, decimals: 1, suffix: ' s', label: 'Temps de scan' },
  { value: null, text: 'Clone / Boost', label: 'Modes de duplication' },
  { value: 0, suffix: '', label: 'Recharge requise' },
  { value: 1.9, decimals: 1, suffix: ' kg', label: 'Poids à vide' },
  { value: 3, suffix: '', label: 'Finitions disponibles' },
];

export default function Specs() {
  return (
    <section id="specs" className="bg-poivre py-28 text-sel md:py-40">
      <Container>
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-glow/70">Les chiffres</p>
          <h2 className="mt-4 max-w-2xl text-[clamp(2.2rem,5.5vw,4.2rem)] font-extrabold leading-[0.98] tracking-tightest">
            Petit format. Réserve infinie.
          </h2>
        </Reveal>

        <RevealStagger className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-4xl border border-sel/10 bg-sel/10 md:grid-cols-3">
          {SPECS.map((s) => (
            <RevealItem
              key={s.label}
              className="bg-poivre p-7 transition-colors duration-500 hover:bg-[#232220] md:p-10"
            >
              <div className="text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-none tracking-tightest text-glow">
                {s.value !== null ? (
                  <>
                    <Counter value={s.value} decimals={s.decimals ?? 0} />
                    {s.suffix}
                  </>
                ) : (
                  <span className="text-[clamp(1.6rem,4vw,3rem)]">{s.text}</span>
                )}
              </div>
              <p className="mt-4 text-sm uppercase tracking-[0.12em] text-sel/55">
                {s.label}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
