'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '../Section';

const WORDS =
  'Plus jamais à court. Une seule ration, dupliquée à l’infini, captée dans l’air que tu respires.'.split(
    ' '
  );

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.35'],
  });

  return (
    <section className="bg-poivre py-32 text-sel md:py-48">
      <Container>
        <p className="mb-10 text-xs uppercase tracking-[0.3em] text-glow/70">
          Le manifeste
        </p>
        <p
          ref={ref}
          className="display max-w-5xl text-[clamp(2rem,6vw,5rem)] leading-[1.02]"
        >
          {WORDS.map((word, i) => {
            const start = i / WORDS.length;
            const end = start + 1 / WORDS.length;
            return <Word key={i} progress={scrollYProgress} range={[start, end]}>{word}</Word>;
          })}
        </p>
      </Container>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}
