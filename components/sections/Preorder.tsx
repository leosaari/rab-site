'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../Section';
import Reveal from '../Reveal';
import { Button } from '../Button';

const COLORS = [
  { name: 'Olive', hex: '#5A6E3A' },
  { name: 'Noir', hex: '#1B1A18' },
  { name: 'Sable', hex: '#C9BBA1' },
];

const REMAINING = 38;
const TOTAL = 100;

export default function Preorder() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-ration py-28 text-sel md:py-40">
      <Container>
        <div className="grid items-center gap-12 rounded-[2.5rem] bg-poivre/10 p-6 backdrop-blur-sm md:grid-cols-2 md:p-12">
          <Reveal className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(244,240,232,0.25),transparent_65%)] blur-2xl" />
              <Image
                src="/rab-pack.png"
                alt="R.A.B édition Fondateurs"
                fill
                sizes="(max-width: 768px) 80vw, 420px"
                className="object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.3)]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-xs uppercase tracking-[0.3em] text-sel/70">Édition Fondateurs</p>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[0.98] tracking-tightest">
              Réserve la tienne.
            </h2>
            <p className="mt-4 max-w-sm text-sel/80">
              Série limitée, numérotée. Livraison 2026. Garantie à vie sur le cœur de duplication.
            </p>

            <div className="mt-8">
              <p className="mb-3 text-sm font-medium">
                Coloris — <span className="text-glow">{COLORS[active].name}</span>
              </p>
              <div className="flex gap-3">
                {COLORS.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setActive(i)}
                    aria-label={c.name}
                    data-cursor="hover"
                    className={`relative h-11 w-11 rounded-full border transition-all duration-300 ${
                      active === i
                        ? 'scale-110 border-sel'
                        : 'border-sel/30 hover:border-sel/70'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {active === i && (
                      <motion.span
                        layoutId="color-ring"
                        className="absolute -inset-1 rounded-full ring-2 ring-glow"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-end justify-between">
                <span className="text-4xl font-extrabold tracking-tighter">249 €</span>
                <span className="text-sm text-sel/70">
                  {REMAINING} restantes / {TOTAL}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-poivre/30">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(REMAINING / TOTAL) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full bg-glow"
                />
              </div>
            </div>

            <div className="mt-9">
              <Button href="/checkout" variant="dark" className="w-full sm:w-auto">
                Précommander maintenant
              </Button>
              <p className="mt-4 text-xs text-sel/60">
                Sans engagement · Annulation jusqu’à l’expédition
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
