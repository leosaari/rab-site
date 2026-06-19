'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';

const ORDER = '#RAB-2026-0038';

export default function Confirmation() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-poivre px-6 text-center text-sel">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[90vh] w-[90vh] rounded-full bg-[radial-gradient(circle,rgba(157,190,90,0.18),transparent_60%)]" />

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.1 }}
        className="relative grid h-24 w-24 place-items-center rounded-full bg-ration"
      >
        <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
          <motion.path
            d="M12 24l8 8 16-18"
            stroke="#F4F0E8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          />
        </svg>
        <motion.span
          className="absolute inset-0 rounded-full ring-2 ring-glow/50"
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5, repeat: 1 }}
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 text-[clamp(2.2rem,6vw,4rem)] font-extrabold leading-[0.98] tracking-tightest"
      >
        Ta ration est réservée.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5 max-w-md text-sel/70"
      >
        Merci d’avoir rejoint l’Édition Fondateurs. Un email de confirmation file
        vers ta boîte. Livraison prévue en 2026.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 rounded-2xl border border-sel/15 bg-sel/5 px-7 py-4"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-ash">Numéro de commande</p>
        <p className="mt-1 text-xl font-bold tracking-tight text-glow">{ORDER}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <Button href="/" variant="primary">
          Retour à l’accueil
        </Button>
        <Link
          href="/#galerie"
          className="text-sm text-sel/60 underline-offset-4 transition-colors hover:text-sel hover:underline"
          data-cursor="hover"
        >
          Revoir le R.A.B
        </Link>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="mt-16 text-sm tracking-tight text-glow/80"
      >
        Y’en aura toujours.
      </motion.p>
    </div>
  );
}
