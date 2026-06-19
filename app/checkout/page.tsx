'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';

const COLORS = [
  { name: 'Olive', hex: '#5A6E3A' },
  { name: 'Noir', hex: '#1B1A18' },
  { name: 'Sable', hex: '#C9BBA1' },
];

const PRICE = 249;
const SHIP = 0;

const FIELDS = [
  { id: 'prenom', label: 'Prénom', type: 'text', auto: 'given-name' },
  { id: 'nom', label: 'Nom', type: 'text', auto: 'family-name' },
  { id: 'email', label: 'Email', type: 'email', auto: 'email', full: true },
  { id: 'adresse', label: 'Adresse', type: 'text', auto: 'street-address', full: true },
  { id: 'ville', label: 'Ville', type: 'text', auto: 'address-level2' },
  { id: 'cp', label: 'Code postal', type: 'text', auto: 'postal-code' },
] as const;

export default function Checkout() {
  const router = useRouter();
  const [color, setColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  const total = useMemo(() => PRICE * qty + SHIP, [qty]);

  const valid =
    (values.prenom?.trim().length ?? 0) > 0 &&
    (values.nom?.trim().length ?? 0) > 0 &&
    /\S+@\S+\.\S+/.test(values.email ?? '') &&
    (values.adresse?.trim().length ?? 0) > 0 &&
    (values.ville?.trim().length ?? 0) > 0 &&
    (values.cp?.trim().length ?? 0) > 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || loading) return;
    setLoading(true);
    setTimeout(() => router.push('/confirmation'), 1100);
  };

  return (
    <div className="min-h-screen bg-sel">
      <header className="sticky top-0 z-40 border-b border-poivre/10 bg-sel/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3" data-cursor="hover">
            <Image src="/rab-logo.png" alt="R.A.B" width={36} height={36} className="h-8 w-8 rounded-lg object-cover" />
            <span className="text-sm font-semibold tracking-tight">R.A.B</span>
          </Link>
          <Link href="/" className="text-sm text-ash transition-colors hover:text-poivre" data-cursor="hover">
            ← Retour
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <p className="text-xs uppercase tracking-[0.3em] text-ration">Précommande</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3.4rem)] font-extrabold tracking-tightest">
          Finalise ta ration.
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Form */}
          <form onSubmit={submit} className="order-2 lg:order-1">
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-ash">
              Livraison
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {FIELDS.map((f) => (
                <div key={f.id} className={'full' in f && f.full ? 'col-span-2' : 'col-span-2 sm:col-span-1'}>
                  <label htmlFor={f.id} className="mb-1.5 block text-xs font-medium text-poivre/60">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    autoComplete={f.auto}
                    required
                    value={values[f.id] ?? ''}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, [f.id]: e.target.value }))
                    }
                    className="w-full rounded-xl border border-poivre/15 bg-white/40 px-4 py-3 text-sm outline-none transition-colors focus:border-ration focus:bg-white/70"
                  />
                </div>
              ))}
            </div>

            <h2 className="mt-9 text-sm font-semibold uppercase tracking-[0.15em] text-ash">
              Paiement
            </h2>
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-poivre/60">Numéro de carte</label>
                <input
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  className="w-full rounded-xl border border-poivre/15 bg-white/40 px-4 py-3 text-sm outline-none focus:border-ration focus:bg-white/70"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="MM / AA" className="rounded-xl border border-poivre/15 bg-white/40 px-4 py-3 text-sm outline-none focus:border-ration focus:bg-white/70" />
                <input placeholder="CVC" className="rounded-xl border border-poivre/15 bg-white/40 px-4 py-3 text-sm outline-none focus:border-ration focus:bg-white/70" />
              </div>
            </div>

            <button
              type="submit"
              disabled={!valid || loading}
              data-cursor="hover"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-ration py-4 text-sm font-semibold text-sel shadow-soft transition-all duration-300 hover:bg-[#4c5e31] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-sel/40 border-t-sel" />
                  Traitement…
                </>
              ) : (
                <>Payer {total} €</>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-ash">
              Paiement fictif · Aucune carte ne sera débitée
            </p>
          </form>

          {/* Order recap */}
          <aside className="order-1 lg:order-2">
            <div className="sticky top-24 rounded-3xl border border-poivre/10 bg-white/40 p-6">
              <div className="flex gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-poivre/5">
                  <Image src="/rab-pack.png" alt="R.A.B" fill sizes="96px" className="object-contain p-2" />
                </div>
                <div className="flex-1">
                  <p className="font-bold tracking-tight">R.A.B — Édition Fondateurs</p>
                  <p className="text-sm text-ash">Coloris {COLORS[color].name}</p>
                  <div className="mt-2 flex items-center gap-2">
                    {COLORS.map((c, i) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColor(i)}
                        aria-label={c.name}
                        className={`h-6 w-6 rounded-full border transition-transform ${
                          color === i ? 'scale-110 border-ration ring-2 ring-ration/40' : 'border-poivre/20'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-poivre/10 pt-5">
                <span className="text-sm text-poivre/70">Quantité</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-8 w-8 place-items-center rounded-full border border-poivre/15 hover:border-poivre/40"
                  >
                    −
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(5, q + 1))}
                    className="grid h-8 w-8 place-items-center rounded-full border border-poivre/15 hover:border-poivre/40"
                  >
                    +
                  </button>
                </div>
              </div>

              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-poivre/60">Sous-total</dt>
                  <dd>{PRICE * qty} €</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-poivre/60">Livraison</dt>
                  <dd className="text-ration">Offerte</dd>
                </div>
              </dl>
              <motion.div
                key={total}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                className="mt-4 flex items-end justify-between border-t border-poivre/10 pt-4"
              >
                <span className="text-sm font-medium">Total</span>
                <span className="text-2xl font-extrabold tracking-tighter">{total} €</span>
              </motion.div>

              <p className="mt-5 rounded-xl bg-ration/10 px-4 py-3 text-xs text-ration">
                Édition limitée · 38 unités restantes sur 100 · Livraison 2026
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
