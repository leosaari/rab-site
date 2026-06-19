'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from './Button';
import Magnetic from './Magnetic';

const LINKS = [
  { label: 'Aperçu', href: '/#apercu' },
  { label: 'Modes', href: '/#modes' },
  { label: 'Spécs', href: '/#specs' },
  { label: 'Galerie', href: '/#galerie' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ease-soft md:px-10 ${
            scrolled
              ? 'my-2 rounded-full border border-poivre/10 bg-sel/70 py-2.5 backdrop-blur-xl supports-[backdrop-filter]:bg-sel/55'
              : 'my-3 py-3'
          }`}
        >
          <Link href="/" aria-label="R.A.B accueil" className="flex items-center gap-3" data-cursor="hover">
            <Image
              src="/rab-logo.png"
              alt="R.A.B"
              width={40}
              height={40}
              className="h-9 w-9 rounded-lg object-cover"
              priority
            />
            <span className="hidden text-[11px] font-medium uppercase leading-tight tracking-[0.18em] text-ash sm:block">
              Ration
              <br />
              Autonome de Base
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <Magnetic key={l.href} strength={0.3}>
                <Link
                  href={l.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-poivre/70 transition-colors hover:text-poivre"
                  data-cursor="hover"
                >
                  {l.label}
                </Link>
              </Magnetic>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button href="/checkout" variant="primary" className="px-5 py-2.5 text-[13px]">
                Précommander
              </Button>
            </div>
            <button
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setOpen((v) => !v)}
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-poivre/15 md:hidden"
              data-cursor="hover"
            >
              <div className="flex flex-col gap-[5px]">
                <span
                  className={`block h-[1.5px] w-5 bg-poivre transition-all duration-300 ${
                    open ? 'translate-y-[6.5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-5 bg-poivre transition-all duration-300 ${
                    open ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-5 bg-poivre transition-all duration-300 ${
                    open ? '-translate-y-[6.5px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-poivre text-sel md:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-12 pt-28">
              <nav className="flex flex-col gap-2">
                {LINKS.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i + 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-4xl font-extrabold tracking-tightest"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div>
                <Button href="/checkout" variant="primary" className="w-full">
                  Précommander · 249 €
                </Button>
                <p className="mt-6 text-sm text-glow">Y’en aura toujours.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
