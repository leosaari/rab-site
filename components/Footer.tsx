'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Container } from './Section';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-poivre text-sel">
      <Container className="py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/rab-logo.png"
                alt="R.A.B"
                width={48}
                height={48}
                className="h-11 w-11 rounded-lg object-cover"
              />
              <div className="text-sm leading-tight text-sel/70">
                Ration Autonome
                <br />
                de Base
              </div>
            </div>
            <p className="mt-7 max-w-xs text-3xl font-extrabold leading-[0.95] tracking-tightest">
              Y’en aura
              <br />
              toujours.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-ash">Explorer</h4>
            <ul className="mt-5 space-y-3 text-sel/80">
              {[
                ['Aperçu', '/#apercu'],
                ['Modes', '/#modes'],
                ['Spécifications', '/#specs'],
                ['Galerie', '/#galerie'],
                ['Précommander', '/checkout'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-glow" data-cursor="hover">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-ash">Newsletter</h4>
            <p className="mt-5 text-sm text-sel/70">
              Édition Fondateurs, drops & rations. Zéro spam.
            </p>
            <form
              className="mt-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes('@')) setSent(true);
              }}
            >
              <div className="flex items-center gap-2 rounded-full border border-sel/20 bg-sel/5 p-1.5 pl-5 focus-within:border-glow/60">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ton@email.fr"
                  className="w-full bg-transparent text-sm text-sel placeholder:text-sel/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-glow px-4 py-2 text-xs font-semibold text-poivre transition-transform hover:scale-105"
                  data-cursor="hover"
                >
                  {sent ? 'Inscrit ✓' : 'OK'}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-sel/10 pt-8 text-xs text-ash md:flex-row md:items-center md:justify-between">
          <p>© 2026 R.A.B — Ration Autonome de Base. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/checkout" className="hover:text-sel" data-cursor="hover">Mentions légales</Link>
            <Link href="/checkout" className="hover:text-sel" data-cursor="hover">Confidentialité</Link>
            <span>Objet conceptuel — fiction produit.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
