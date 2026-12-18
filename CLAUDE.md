@AGENTS.md

## Reprise par Paul

**But** : page publique « Timeline Dark Kitchen » (rétroplanning de lancement), les étapes et délais pour ouvrir une dark kitchen avec ProKitchens. À partager aux prospects.
**Prod** : https://prokitchens-timeline-eta.vercel.app (Vercel, team `pro-kitchens1`, projet `prokitchens-timeline`).
**Stack** : Next.js 16 (lire `AGENTS.md` : APIs différentes des versions précédentes), React 19, TypeScript, Tailwind. Pas de base de données ni de variable d'environnement.

**Commandes** (pas de `.nvmrc` : utiliser Node 20 ou plus, `nvm use 22` conseillé) :
- `npm ci` : installation
- `npm run dev` : local sur http://localhost:3000
- `npm run build` : vérifier avant de pousser

**Dossiers importants** :
- `app/data/timelineData.ts` : **tout le contenu** (phases, étapes, durées). C'est ici qu'on modifie le texte.
- `app/components/` : `Hero`, `Timeline`, `TimelinePhase`, `TimelineItem`, `Header`, `Footer`
- `app/page.tsx`, `app/layout.tsx`, `app/globals.css` : page, métadonnées, styles

**Déployer** : `git push` sur `main` lance un déploiement Vercel automatique.
- L'auteur git doit être **ProKitchens**, sinon Vercel Hobby bloque le déploiement.
- Le déploiement via `vercel` CLI est bloqué.

**Pièges connus** :
- Build en échec sur `next/font` (Google Fonts) : erreur ponctuelle, relancer le déploiement (Vercel > Deployments > Redeploy).
- Le dossier local `.vercel.ancien-compte/` (non versionné) est un reste de l'ancien compte Vercel : ne pas l'utiliser.
