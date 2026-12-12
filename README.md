# Portfolio · Sacha Taupin

Site Next.js bilingue (FR/EN), exporté en site statique.

- Textes, projets, compétences et liens : `lib/content.ts`
- Mise en page : `components/Portfolio.tsx`
- Couleurs et style : `app/globals.css` (variables en haut du fichier)
- Captures d'écran : `public/projets/`

## Lancer

Node n'est pas installé sur la machine, donc tout passe par Docker :

```bash
docker run --rm -it -u $(id -u):$(id -g) -e HOME=/tmp -p 3000:3000 -v "$PWD":/w -w /w node:22-alpine npm run dev -- -H 0.0.0.0
```

Puis ouvrir http://localhost:3000.

## Construire et publier

```bash
docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v "$PWD":/w -w /w node:22-alpine npm run build
```

Le site complet est dans `out/`.

## Mise en ligne

Chaque `git push` sur `main` construit le site et le publie sur GitHub Pages
(workflow `.github/workflows/deploy.yml`) : https://nakou03.github.io
