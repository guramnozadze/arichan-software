# Arichan Software

Portfolio site of Guram Nozadze's independent software studio. One page, dark only: intro, selected work, studio, contact.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | All copy: studio details, projects, capabilities, sectors. Edit this to change text or add a project. |
| `assets/work/` | Project screenshots. Imported statically, so each build gets content-hashed URLs and blur placeholders. |
| `components/WorkIndex.tsx` | Project list with the live preview. Cycles through projects until the visitor hovers or focuses one. |
| `components/LineMark.tsx`, `lib/mark.ts` | The line-drawn "A" mark: a 3D projection with hidden-line removal, drawn as SVG. |
| `app/og-shared.tsx` | Social preview image for Open Graph and Twitter. |

## Add a project

1. Add an entry to `PROJECTS` in `content/site.ts`.
2. Add its capture settings to `SHOTS` in `scripts/capture-work.mjs`.
3. Run `npm run capture:work <slug>` to make `<slug>.webp` and `<slug>-sm.webp` in `assets/work/`.

## Refresh screenshots

```bash
npm run capture:work
```

The script opens each live site in Chrome and saves a 16:10 frame for desktop and a 4:3 crop for phones. Set `CHROME_PATH` to use a different Chromium build.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
