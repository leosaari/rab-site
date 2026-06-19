'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Button } from '../Button';
import { Container } from '../Section';

const EASE = [0.16, 1, 0.3, 1] as const;
const TITLE = ['Y’en', 'aura', 'toujours.'];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="apercu"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-12"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120vh] w-[120vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(157,190,90,0.16),transparent_60%)]" />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: EASE }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-poivre/15 bg-poivre/[0.03] px-4 py-1.5 text-xs font-medium tracking-tight text-ash"
            >
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-ration" />
              Food Duplicator · Édition Fondateurs
            </motion.p>

            <h1 className="display text-[clamp(3.2rem,11vw,8.5rem)]">
              {TITLE.map((word, i) => (
                <span key={word} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? { opacity: 0 } : { y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ delay: 0.15 * i + 0.25, duration: 0.9, ease: EASE }}
                  >
                    {word === 'toujours.' ? (
                      <span className="text-ration">{word}</span>
                    ) : (
                      word
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, ease: EASE }}
              className="mt-7 max-w-md text-lg text-poivre/70 md:text-xl"
            >
              Le premier sac qui duplique ta nourriture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button href="/checkout" variant="primary">
                Précommander · 249 €
              </Button>
              <Button href="/#galerie" variant="ghost">
                Voir en action
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="mt-8 text-xs uppercase tracking-[0.18em] text-ash"
            >
              Livraison 2026 · Édition Fondateurs limitée
            </motion.p>
          </div>

          {/* Packshot */}
          <motion.div style={{ y, scale, opacity: fade }} className="relative">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, filter: 'blur(18px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ delay: 0.35, duration: 1.1, ease: EASE }}
              className="relative mx-auto aspect-square w-full max-w-[560px]"
            >
              <div className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(157,190,90,0.22),transparent_65%)] blur-2xl" />
              <Image
                src="/rab-pack.png"
                alt="Sac à dos R.A.B — duplicateur alimentaire portatif"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 560px"
                className="object-contain drop-shadow-[0_30px_60px_rgba(27,26,24,0.18)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ash md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <span className="h-9 w-[1px] overflow-hidden bg-poivre/15">
          <motion.span
            className="block h-3 w-full bg-ration"
            animate={{ y: [-12, 36] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  );
}
