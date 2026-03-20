# Prospect Prototype Generator

> Ce projet sert à générer des landing pages de prospection en 2-3h max.
> Chaque prototype est une page unique, personnalisée pour un prospect précis,
> déployée sur Vercel et envoyée par message LinkedIn.

---

## Objectif

Créer une landing page qui provoque cette réaction chez le prospect :
**"Quelqu'un a fait ça pour moi ? Il faut que je le rappelle."**

Le prototype n'est PAS un livrable final. C'est une démonstration de compétence
qui doit être suffisamment impressionnante visuellement pour déclencher un appel.

---

## Stack technique

- **Framework** : Next.js (App Router) + TypeScript
- **Styling** : Tailwind CSS v4
- **Composants** : shadcn/ui + Lucide Icons
- **Déploiement** : Vercel (URL temporaire par prospect)
- **Pas de backend** : tout est statique (SSG), pas d'API, pas de BDD, pas d'auth

---

## Structure du projet

```
prospect-prototype/
├── CLAUDE.md                  ← ce fichier
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── _shared/                   ← composants réutilisables entre prototypes
│   ├── CTASection.tsx         ← CTA générique (headline, subline, boutons)
│   ├── Footer.tsx             ← footer avec signature Julien
│   ├── TrustBar.tsx           ← barre de confiance (XP, zone, devis gratuit)
│   ├── ServiceCard.tsx        ← carte service avec icône Lucide
│   └── SectionWrapper.tsx     ← wrapper de section (padding, max-width, bg)
├── prototypes/
│   ├── er-maconnerie/         ← 1 dossier par prospect
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   │   └── prospect-config.ts
│   │   └── public/images/
│   ├── rmp-travaux/
│   │   ├── ...
│   └── erbc-design/
│       ├── ...
└── .claude/
    └── rules/
        └── design.md          ← règles de design spécifiques (optionnel)
```

---

## Réutilisation entre prototypes

**Règle : réutiliser la structure, personnaliser le rendu.**

Avant de créer un nouveau composant, vérifier si un équivalent existe dans
`_shared/` ou dans un prototype précédent. Si oui, le copier et l'adapter —
ne pas repartir de zéro.

Composants à mutualiser systématiquement :

- **SectionWrapper** : padding, max-width, background — identique partout
- **Footer** : signature Julien + coordonnées prospect — seul le contenu change
- **CTASection** : structure CTA (headline + boutons) — seul le texte et les couleurs changent
- **ServiceCard** : carte avec icône + titre + description — réutilisable tel quel
- **TrustBar** : barre horizontale "X ans d'expérience | Zone | Devis gratuit"

Composants à créer à chaque fois (trop spécifiques pour être mutualisés) :

- **Hero** : layout, photo, accroche — unique par prototype
- **Sections métier** : contenu et structure varient trop d'une niche à l'autre

En cas de doute : copier-adapter est plus rapide que abstraire.
Le but est la vitesse de production, pas l'architecture parfaite.

---

## Fichier de configuration prospect

Toute la personnalisation est centralisée dans `src/lib/prospect-config.ts`.
C'est le SEUL fichier à modifier pour changer de prospect.

```typescript
// src/lib/prospect-config.ts
export const prospect = {
  // Identité
  name: "Nom de l'entreprise",
  owner: "Prénom Nom",
  tagline: "Accroche principale en 1 ligne",
  phone: "06 XX XX XX XX",
  email: "contact@entreprise.fr",
  address: "Lyon et alentours",
  
  // Niche (détermine les sections, le ton, les visuels)
  niche: "renovation" | "paysagiste" | "architecte" | "climatisation" | "coach",
  
  // Couleurs (extraites du logo ou de l'identité visuelle du prospect)
  colors: {
    primary: "#2563EB",    // couleur dominante
    accent: "#F59E0B",     // couleur d'accentuation
    dark: "#0F172A",       // fonds sombres
    light: "#F8FAFC",      // fonds clairs
  },
  
  // Contenu
  services: [
    { title: "Service 1", description: "...", icon: "Hammer" },
    { title: "Service 2", description: "...", icon: "PaintBucket" },
  ],
  realisations: [
    { title: "Projet X", description: "...", image: "/images/realisation-1.jpg" },
  ],
  testimonials: [
    { name: "Client X", text: "...", role: "Particulier" },
  ],
  
  // CTA
  cta: {
    headline: "Demandez votre devis gratuit",
    subline: "Réponse sous 24h",
    buttonText: "Demander un devis",
    // Le formulaire redirige vers un mailto: ou un lien Calendly
    action: "mailto:contact@entreprise.fr?subject=Demande de devis",
  },
} as const;
```

---

## Sections par niche

Chaque niche a un ordre de sections et un contenu prioritaire différent.

### Rénovation générale

1. **Hero** : photo chantier avant/après en split-screen, accroche "Votre intérieur, transformé"
2. **Spécialités** : salle de bain, cuisine, extension, rénovation complète (grille avec icônes)
3. **Avant/Après** : slider ou grille comparative (impact visuel maximal)
4. **Garanties** : assurance décennale, certifications, devis gratuit
5. **Témoignages** : avis clients avec photo et localisation
6. **CTA** : formulaire devis rapide (nom, téléphone, type de projet, budget estimé)

### Paysagiste

1. **Hero** : photo plein écran d'un jardin réalisé, accroche "Votre extérieur prend vie"
2. **Portfolio** : galerie photo immersive (le visuel EST l'argument de vente)
3. **Services** : création, entretien, aménagement, élagage
4. **Zone d'intervention** : carte ou liste des communes couvertes
5. **Devis** : formulaire simple avec surface estimée et type de projet

### Architecte

1. **Hero** : image architecturale épurée, accroche sobre et premium
2. **Portfolio** : grille minimaliste avec filtre par type de projet
3. **Approche** : processus de travail en étapes (esquisse → APS → chantier)
4. **Types de projets** : neuf, rénovation, extension, commercial (filtre client implicite)
5. **Contact** : formulaire élégant, pas de "devis gratuit" — plutôt "Discutons de votre projet"

### Climatisation / Chauffage

1. **Hero** : accroche directe "Installation & entretien clim et chauffage — Lyon"
2. **Services** : PAC, clim réversible, chaudière, entretien, dépannage
3. **Certifications** : RGE, QualiPAC, QualiClimat (logos en barre de confiance)
4. **Urgences** : mise en avant du numéro de téléphone et du délai d'intervention
5. **Devis** : formulaire avec type de prestation et urgence

### Coach

1. **Hero** : photo portrait pro du coach, promesse de transformation claire
2. **Offre** : une seule offre bien présentée (pas de catalogue)
3. **Méthode** : 3-4 étapes du parcours client
4. **Témoignages** : résultats concrets avec photos et prénoms
5. **CTA** : lien vers prise de RDV (Calendly ou équivalent), pas de formulaire complexe

---

## Directives de design

### Principes fondamentaux

- **Chaque prototype doit être visuellement unique** — pas de template copié-collé reconnaissable
- **Le design doit être adapté au métier du prospect** — un architecte et un plombier ne reçoivent pas le même style
- **Mobile-first** — beaucoup de ces prospects consultent LinkedIn sur mobile
- **Performance** — Lighthouse 90+ minimum (c'est notre argument commercial)

### Typographie

- Charger les fonts via `next/font/google`
- Utiliser un couple display + body distinct pour chaque prototype
- Suggestions par niche :
  - **Rénovation** : DM Sans + Inter, ou Outfit + Source Sans 3
  - **Paysagiste** : Playfair Display + Lato, ou Cormorant Garamond + Montserrat
  - **Architecte** : Instrument Serif + Geist, ou Sora + DM Sans
  - **Climatisation** : Manrope + Inter, ou Space Grotesk + DM Sans
  - **Coach** : Bricolage Grotesque + Nunito, ou Plus Jakarta Sans + Inter
- NE PAS utiliser les mêmes fonts d'un prototype à l'autre

### Couleurs

- Extraire les couleurs du logo ou de l'identité existante du prospect
- Si pas de logo : choisir une palette cohérente avec le secteur
- Utiliser les CSS variables Tailwind pour que tout soit centralisé
- Contraste minimum WCAG AA

### Images

- Utiliser des images libres de droits haute qualité (Unsplash, Pexels)
- Les placer dans `public/images/`
- Optimiser avec `next/image` (format WebP, lazy loading)
- Si le prospect a des photos sur Instagram/Google : les mentionner dans la config comme placeholder, on les remplacera manuellement
- Les images doivent refléter le MÉTIER du prospect, pas des images génériques

### Animations

- Animations d'entrée subtiles au scroll (intersection observer ou framer-motion)
- Transitions hover sur les CTA et les cartes
- Pas de surcharge — le contenu prime sur l'effet

### Layout

- Sections pleine largeur avec conteneur interne max-w-7xl
- Espacement généreux entre les sections (py-20 à py-32)
- Au moins une section avec un layout non-standard (asymétrique, overlap, bento grid)
- Hero toujours au-dessus de la ligne de flottaison

---

## Workflow de création

### Étape 1 — Briefing (5 min)

Je fournis à Claude Code :

```
Crée un prototype pour [nom entreprise], [niche].
Couleurs : [hex du logo ou "à ta discrétion"]
Services : [liste]
Zone : [ville/région]
Photos dispo : [oui/non + source]
Accroche : [angle du message ou "propose"]
```

### Étape 2 — Génération (Claude Code fait tout)

1. Met à jour `prospect-config.ts` avec les infos du prospect
2. Adapte les sections selon la niche
3. Choisit une direction design unique (fonts, palette, layout)
4. Génère tous les composants
5. Télécharge et place les images dans `public/images/`
6. Vérifie le responsive (mobile, tablette, desktop)

### Étape 3 — Review rapide (10-15 min)

Je vérifie visuellement et ajuste si besoin via des instructions correctrices.

### Étape 4 — Déploiement

```bash
vercel --prod
```

L'URL temporaire est envoyée au prospect dans le message LinkedIn.

---

## Règles Git — obligatoires à chaque nouveau prototype

Lors de la création d'un nouveau prototype (nouveau dossier dans `freelance_protos/`) :

1. **Toujours créer un `.gitignore` Next.js complet** dans le dossier du prototype, avant le premier commit.
   Il doit contenir au minimum : `node_modules`, `.next/`, `.env*`, `.vercel`, `*.tsbuildinfo`.

2. **Ne jamais commiter `node_modules` ou `.next/`** — ces dossiers sont régénérés par `npm install` et `npm run build`.

3. Si des fichiers lourds ont été commités par erreur, les retirer avec :
   ```bash
   git rm --cached -r node_modules .next
   git commit -m "chore: retirer node_modules et .next du tracking git"
   ```

---

## Ce qu'il NE FAUT PAS faire

- Utiliser un dark mode par défaut (les artisans et PME préfèrent les fonds clairs en général)
- Mettre du lorem ipsum — tout le texte doit être réaliste et spécifique au prospect
- Ajouter plus de 6 sections — la landing page doit rester concise
- Utiliser des icônes ou illustrations génériques "tech/SaaS" pour un artisan
- Coder un backend, une API, un formulaire fonctionnel — c'est un prototype statique
- Inclure des mentions légales, cookies, RGPD — ce n'est pas un site livré
- Passer plus de 2h30 sur un seul prototype

---

## Qualité attendue

Le prototype doit donner l'impression que le prospect a DÉJÀ un site professionnel.
Un visiteur lambda ne doit pas voir la différence avec un site payé 2 000-3 000€.

Critères de validation :

- [ ] Score Lighthouse Performance > 90
- [ ] Responsive parfait (mobile 375px, tablette 768px, desktop 1440px)
- [ ] Aucun texte placeholder/lorem ipsum
- [ ] Images pertinentes et de qualité
- [ ] CTA visible au-dessus de la ligne de flottaison ET en bas de page
- [ ] Temps de chargement < 2s
- [ ] Zéro erreur console

---

## Signature

Chaque prototype inclut un footer discret :

```
Prototype réalisé par Julien Desbard — Développeur Web Freelance
julien.desbard@gmail.com • 06 69 12 08 85
```

Pas de lien vers le profil Malt ou GitHub — juste le contact direct.
