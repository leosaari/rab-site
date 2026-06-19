'use client';

import { Container } from '../Section';
import Reveal, { RevealStagger, RevealItem } from '../Reveal';

const STEPS = [
  {
    n: '01',
    title: 'Scan atome par atome',
    body: 'Pose un aliment dans la trappe. Le R.A.B cartographie sa structure jusqu’à l’échelle atomique en 0,8 seconde.',
  },
  {
    n: '02',
    title: 'Reconstruction moléculaire',
    body: 'Le cœur réplique la matière couche par couche. Texture, goût, valeurs nutritionnelles : identiques à l’original.',
  },
  {
    n: '03',
    title: 'Matière captée dans l’air',
    body: 'Carbone, eau, azote — la masse manquante est aspirée dans l’atmosphère. Aucune recharge, aucune cartouche.',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-sel py-28 md:py-40">
      <Container>
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-ration">Le procédé</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2.2rem,5.5vw,4.2rem)] font-extrabold leading-[0.98] tracking-tightest">
            Trois gestes entre toi et l’abondance.
          </h2>
        </Reveal>

        <RevealStagger className="mt-16 grid gap-px overflow-hidden rounded-4xl border border-poivre/10 bg-poivre/10 md:grid-cols-3">
          {STEPS.map((s) => (
            <RevealItem key={s.n} className="group bg-sel p-8 transition-colors duration-500 hover:bg-[#efe9dd] md:p-10">
              <div className="text-[clamp(3rem,7vw,5rem)] font-extrabold leading-none tracking-tightest text-ration/25 transition-colors duration-500 group-hover:text-ration/50">
                {s.n}
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-poivre/65">{s.body}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
