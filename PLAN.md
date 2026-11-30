# Portfolio – plan

Startsidan från Figma (`Portfolio_2026`, sida *Startsida*) byggs i HTML, CSS och lite vanilla JS.

- Desktop-design: frame `62:193` (1440 px)
- Mobil-design: frame `43:307` (375 px)

## Beslut

| Fråga | Beslut |
|---|---|
| Teknik | HTML + vanlig CSS. Minimal vanilla JS för menyn och slider-pilarna |
| Typsnitt | Helvetica Neue överallt (fallback: Helvetica, Arial, sans-serif). Även namnet i mobilnavigeringen, som i Figma är Intel One Mono |
| Bakgrund | `#fffefb` överallt |
| Responsivitet | Mobil först. En brytpunkt vid 768 px (6 → 12 kolumner). Typsnitt och marginaler skalar med `clamp()` mellan 375 och 1440 px |
| Mobilmeny | Helskärmsmeny (overlay) med About, Case och Contact |
| Innehåll | Platshållare (gråa rutor och platshållartext). Byts till riktigt innehåll senare |
| Works-slider | Platshållarkort utan länkar. Antalet bestäms senare. CSS scroll-snap, svepbar, pilknappar i JS |
| Repo | Lokalt git + GitHub (publicerat via GitHub Desktop) |

## Filstruktur

```
index.html
css/
  reset.css      – minimal reset
  tokens.css     – färger, typsnitt, storlekar, grid (CSS-variabler)
  style.css      – layout och komponenter
js/
  main.js        – meny + slider
```

## Steg (en commit per steg)

1. **Grund** ✅: filstruktur, semantiskt `index.html`-skelett, reset, design tokens och grid.
2. **Navigation** ✅: namn och länkar på desktop. Namn och "Menu"-knapp på mobil.
3. **Mobilmeny** ✅: helskärmsoverlay med JS-toggle, `aria-expanded`, Esc stänger och skrollen låses när menyn är öppen.
4. **Hero** ✅: bild, avdelare, "About"-etikett, textkolumner och Resume-länk.
5. **Works – innehåll** ✅: avdelare, "Latest work", "Läs mer"-knapp (bara desktop), kategori, titel, bild och beskrivning. Två case på alla skärmstorlekar.
6. **Works – slider** ✅: bildrad med scroll-snap och pilknappar som skrollar ett kort åt gången och inaktiveras i ändarna.
7. **Text-sektion** ✅: "Rubrik" plus grid med Tools/Education-listor.
8. **Responsiv finjustering** ✅: granskat på 320–1920 px. Hero-texterna staplas på 768–1023 px och titlarna får hela bredden under 375 px.
9. **Avslut** ✅: tillgänglighet (fokus, kontrast, alt-texter), validering, README.

Varje steg stäms av med dig innan vi går vidare.
