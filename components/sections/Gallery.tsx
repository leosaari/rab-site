'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SLIDES = [
  { src: '/rab-mountain.png', caption: 'En montagne.', sub: 'Une barre. Puis dix.' },
  { src: '/rab-van.png', caption: 'En van.', sub: 'Le dîner se réplique tout seul.' },
  { src: '/rab-beach.png', caption: 'À la plage.', sub: 'Cinq pêches sorties du vide.' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current!;
      const section = sectionRef.current!;
      const getScrollAmount = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${getScrollAmount()}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="galerie" className="bg-poivre text-sel">
      {/* Desktop / tablet: pinned horizontal */}
      <div ref={sectionRef} className="relative hidden h-screen overflow-hidden md:block">
        <div className="pointer-events-none absolute left-10 top-28 z-10">
          <p className="text-xs uppercase tracking-[0.3em] text-glow/70">La galerie</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tighter">Partout. Toujours.</p>
        </div>
        <div ref={trackRef} className="flex h-full items-center gap-8 pl-[6vw] pr-[6vw] will-change-transform">
          {SLIDES.map((s, i) => (
            <article
              key={s.src}
              className="relative h-[68vh] w-[78vw] shrink-0 overflow-hidden rounded-4xl lg:w-[62vw]"
            >
              <Image
                src={s.src}
                alt={s.caption}
                fill
                sizes="78vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-poivre/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <span className="text-xs uppercase tracking-[0.25em] text-glow">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-4xl font-extrabold tracking-tighter lg:text-6xl">
                  {s.caption}
                </h3>
                <p className="mt-1 text-sel/70">{s.sub}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile: native swipe carousel */}
      <div className="md:hidden">
        <div className="px-6 pb-6 pt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-glow/70">La galerie</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tighter">Partout. Toujours.</p>
        </div>
        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          data-lenis-prevent
        >
          {SLIDES.map((s, i) => (
            <article
              key={s.src}
              className="relative aspect-[4/5] w-[82vw] shrink-0 snap-center overflow-hidden rounded-3xl"
            >
              <Image src={s.src} alt={s.caption} fill sizes="82vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-poivre/80 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="text-xs uppercase tracking-[0.25em] text-glow">0{i + 1}</span>
                <h3 className="mt-1 text-3xl font-extrabold tracking-tighter">{s.caption}</h3>
                <p className="text-sm text-sel/70">{s.sub}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
