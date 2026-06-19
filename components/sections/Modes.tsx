'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '../Section';
import Reveal from '../Reveal';

type Mode = {
  tag: string;
  title: string;
  body: string;
  bullets: string[];
  src: string;
  align: 'left' | 'right';
};

const MODES: Mode[] = [
  {
    tag: 'Mode 01',
    title: 'CLONE',
    body: 'Duplique à l’identique. Une ration devient une réserve. Même masse, même goût, copie parfaite.',
    bullets: ['Copie 1:1', 'Jusqu’à ×8 par cycle', 'Idéal expédition longue'],
    src: '/rab-mountain.png',
    align: 'left',
  },
  {
    tag: 'Mode 02',
    title: 'BOOST',
    body: 'Agrandis la matière. Une pêche devient un festin. Le R.A.B gonfle le volume sans dénaturer.',
    bullets: ['Volume ×3', 'Densité nutritionnelle conservée', 'Idéal partage'],
    src: '/rab-beach.png',
    align: 'right',
  },
];

function ModeCard({ mode }: { mode: Mode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const isLeft = mode.align === 'left';

  return (
    <div
      ref={ref}
      className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
        isLeft ? '' : 'md:[&>*:first-child]:order-2'
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-4xl bg-poivre/40 md:aspect-[4/5]">
        <motion.div style={{ y }} className="absolute inset-[-8%]">
          <Image
            src={mode.src}
            alt={mode.title}
            fill
            sizes="(max-width: 768px) 90vw, 45vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute left-6 top-6 rounded-full bg-poivre/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-glow backdrop-blur">
          {mode.tag}
        </div>
      </div>

      <Reveal>
        <h3 className="text-[clamp(3rem,9vw,7rem)] font-extrabold leading-none tracking-tightest text-glow">
          {mode.title}
        </h3>
        <p className="mt-5 max-w-md text-lg text-sel/75">{mode.body}</p>
        <ul className="mt-8 space-y-3">
          {mode.bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 text-sel/85">
              <span className="h-1.5 w-1.5 rounded-full bg-ration" />
              {b}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export default function Modes() {
  return (
    <section id="modes" className="bg-poivre py-28 text-sel md:py-40">
      <Container>
        <Reveal className="mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] text-glow/70">Deux modes</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2.2rem,5.5vw,4.2rem)] font-extrabold leading-[0.98] tracking-tightest">
            Copier. Ou voir grand.
          </h2>
        </Reveal>
        <div className="space-y-24 md:space-y-36">
          {MODES.map((m) => (
            <ModeCard key={m.title} mode={m} />
          ))}
        </div>
      </Container>
    </section>
  );
}
