# R.A.B — Ration Autonome de Base

Site web produit cinématique pour **R.A.B**, un duplicateur alimentaire portatif (objet conceptuel). Niveau Awwwards / page produit Apple.

> Y'en aura toujours.

## Stack

- **Next.js 14** (App Router) + TypeScript — export statique
- **Tailwind CSS** — design system (Blanc Sel, Noir Poivre, Vert Ration, Glow olive)
- **Framer Motion** — reveals, micro-interactions, transitions de page
- **Lenis** (smooth scroll) + **GSAP ScrollTrigger** — galerie horizontale pinnée, anatomie scroll-driven

## Démarrer en local

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build / aperçu statique

```bash
npm run build        # génère le dossier out/
npx serve out        # aperçu local du site exporté
```

## Pages

- `/` — accueil (hero, manifeste, galerie pinnée, procédé, modes Clone/Boost, anatomie, specs, précommande, FAQ)
- `/checkout` — précommande
- `/confirmation` — confirmation de commande

## Déploiement

Hébergé sur **GitHub Pages** via GitHub Actions (`.github/workflows/deploy.yml`) — build statique déployé automatiquement à chaque push sur `main`.

---

Objet conceptuel — fiction produit.
