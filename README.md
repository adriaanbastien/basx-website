# BASX

Angular 22, TypeScript 6 en lokaal gebundelde Manrope Variable. Gebruik Node 22.22.3+, 24.15+ of 26+. Installeer met `npm ci` en ontwikkel met `npm start`.

## Aanpassen

- In `src/app/content.ts` staan de teksten, navigatie, SEO, contactgegevens en afbeeldingspaden.
- Wijzig de kleuren in `src/styles.css`. De pixelillustraties worden met `node scripts/art.mjs` gegenereerd. Pas het palet bovenaan dat script aan. Jersey 10 staat met zijn licentie in `public/fonts`.
- Het tijdelijke woordmerk combineert tekst met een X. Vervang de inhoud van de logolink in `src/app/app.html` door je eigen logo en pas het favicon in `src/index.html` aan.
- De paginastijlen staan in `src/app/app.css`, de interacties in `src/app/home-page.ts`.

## Statisch hosten

Draai `npm run build` en upload de inhoud van `dist/basx/browser/` naar de webroot. Er is geen Node-server nodig. Contact opent het mailprogramma van de bezoeker.
