'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from './Button';

export default function StickyBuyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 1.1;
      const nearBottom =
        window.innerHeight + window.scrollY >
        document.body.scrollHeight - 680;
      setShow(past && !nearBottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3"
        >
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-2xl border border-poivre/10 bg-sel/80 p-2.5 pl-3 shadow-soft backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Image
                src="/rab-pack.png"
                alt="R.A.B"
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl object-contain"
              />
              <div className="leading-tight">
                <p className="text-sm font-bold tracking-tight">R.A.B — Fondateurs</p>
                <p className="text-xs text-ash">249 € · Livraison 2026</p>
              </div>
            </div>
            <Button href="/checkout" variant="primary" className="px-5 py-2.5 text-[13px]">
              Précommander
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
