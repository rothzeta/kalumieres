# Ka Lumières

Site vitrine de **Ka Lumières** (Paris) — services juridiques et rédaction de contenu (légal, slogans, marketing) de tout type.

## Prérequis

- Node.js `>= 20`
- npm (`>= 10`)

## Installation

```bash
npm install
```

Pour les environnements reproductibles / CI :

```bash
npm ci
```

## Développement

```bash
npm run dev
```

## Vérifications qualité

```bash
npm run lint
npm run typecheck
```

## Build & Génération statique

Construction de l'application Nuxt (SSR / Nitro) :

```bash
npm run build
```

Génération du site statique dans `.output/public/` :

```bash
npm run generate
```

Prévisualisation locale du build de production :

```bash
npm run preview
```

## Déploiement

Déployer le contenu généré dans `.output/public/` sur votre hébergeur statique (ou exécuter `npm run build` puis servir `.output/server/index.mjs` en mode Node).

## Licence

Tous droits réservés — © Ka Lumières
