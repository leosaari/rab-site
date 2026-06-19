'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '../Section';

type Spot = {
  label: string;
  desc: string;
  // position of the label block, in %
  pos: string;
  // origin side for the connector
  side: 'left' | 'right';
};

const SPOTS: Spot[] = [
  { label: 'Réservoir d’eau', desc: 'Jauge 2 L rétroéclairée', pos: 'top-[12%] right-[2%] md:right-[-4%]', side: 'right' },
  { label: 'Magasin à capsules', desc: 'Cinq logements rapides', pos: 'top-[46%] left-[2%] md:left-[-4%]', side: 'left' },
  { label: 'Trappe four', desc: 'Chambre de reconstruction', pos: 'top-[30%] right-[2%] md:right-[-4%]', side: 'right' },
  { label: 'Dashboard +/−', desc: 'Quantité & modes', pos: 'bottom-[14%] right-[2%] md:right-[-4%]', side: 'right' },
  { label: 'Port capsule', desc: 'Molette de calibrage', pos: 'bottom-[8%] left-[2%] md:left-[-4%]', side: 'left' },
];

function Annotation({
  spot,
  progress,
  index,
  total,
}: {
  spot: Spot;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const start = 0.1 + (index / total) * 0.6;
  const end = start + 0.12;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(
    progress,
    [start, end],
    [spot.side === 'left' ? -24 : 24, 0]
  );
  const lineScale = useTransform(progress, [start, end], [0, 1]);

  return (
    <motion.div style={{ opacity }} className={`absolute ${spot.pos} z-20 w-[42vw] max-w-[200px]`}>
      <motion.div style={{ x }} className={spot.side === 'right' ? 'text-right' : 'text-left'}>
        <div className="flex items-center gap-2" style={{ justifyContent: spot.side === 'right' ? 'flex-end' : 'flex-start' }}>
          <span className="h-1.5 w-1.5 rounded-full bg-glow" />
          <p className="text-sm font-bold tracking-tight">{spot.label}</p>
        </div>
        <p className="mt-1 text-xs text-sel/55">{spot.desc}</p>
        <motion.div
          style={{
            scaleX: lineScale,
            transformOrigin: spot.side === 'right' ? 'right' : 'left',
          }}
          className="mt-2 h-px w-full bg-gradient-to-r from-glow/0 via-glow/70 to-glow/0"
        />
      </motion.div>
    </motion.div>
  );
}

export default function Anatomy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 1.02]);

  return (
    <section className="bg-poivre text-sel">
      <div ref={ref} className="relative h-[260vh] md:h-[300vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
          <Container className="absolute top-16 z-30 md:top-24">
            <p className="text-xs uppercase tracking-[0.3em] text-glow/70">L’anatomie</p>
            <h2 className="mt-3 max-w-xl text-[clamp(1.8rem,4.5vw,3.2rem)] font-extrabold leading-[1] tracking-tightest">
              Chaque détail, pensé pour durer.
            </h2>
          </Container>

          <div className="relative mt-10 aspect-square w-[88vw] max-w-[620px]">
            <div className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(157,190,90,0.16),transparent_60%)] blur-2xl" />
            <motion.div style={{ scale: imgScale }} className="relative h-full w-full">
              <Image
                src="/rab-pack.png"
                alt="Anatomie du sac R.A.B"
                fill
                sizes="(max-width: 768px) 88vw, 620px"
                className="object-contain"
              />
            </motion.div>
            {SPOTS.map((spot, i) => (
              <Annotation
                key={spot.label}
                spot={spot}
                progress={scrollYProgress}
                index={i}
                total={SPOTS.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
