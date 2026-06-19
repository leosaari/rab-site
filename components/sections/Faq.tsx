'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from '../Section';
import Reveal from '../Reveal';

const FAQS = [
  {
    q: 'C’est légal ?',
    a: 'Parfaitement. Le R.A.B ne crée rien d’interdit : il réorganise des atomes que tu possèdes déjà. Aucune loi ne régit encore la multiplication des sandwichs.',
  },
  {
    q: 'Le goût est identique ?',
    a: 'Au moléculaire près. La copie partage la structure exacte de l’original — même croquant, même fondant. Ton palais ne fera pas la différence. Personne ne la fait.',
  },
  {
    q: 'Et si je clone une pizza ?',
    a: 'Tu obtiens une deuxième pizza. Puis une troisième. Le R.A.B ne juge pas tes choix de vie. Il les multiplie.',
  },
  {
    q: 'Faut-il recharger ?',
    a: 'Jamais. La matière manquante est captée dans l’air ambiant — carbone, eau, azote. Le seul carburant, c’est l’atmosphère. Zéro cartouche, zéro abonnement.',
  },
];

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={index * 0.05}>
      <div className="border-b border-poivre/12">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-6 py-6 text-left"
          data-cursor="hover"
        >
          <span className="text-lg font-semibold tracking-tight md:text-2xl">{q}</span>
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-poivre/15 transition-transform duration-500 ease-soft ${
              open ? 'rotate-45 bg-ration text-sel' : ''
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-7 text-poivre/65 md:text-lg">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function Faq() {
  return (
    <section className="bg-sel py-28 md:py-40">
      <Container className="max-w-4xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-ration">Questions</p>
          <h2 className="mt-4 text-[clamp(2.2rem,5.5vw,4rem)] font-extrabold leading-[0.98] tracking-tightest">
            Tout ce que tu te demandes.
          </h2>
        </Reveal>
        <div className="mt-12">
          {FAQS.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
