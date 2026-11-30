# Portfolio – plan

Startsidan från Figma (`Portfolio_2026`, sida *Startsida*) byggs i HTML, CSS och lite vanilla JS.

- Desktop-design: frame `62:193` (1440 px)
- Mobil-design: frame `43:307` (375 px)

## Beslut

| Fråga | Beslut |
|---|---|
| Teknik | HTML + vanlig CSS. Minimal vanilla JS för menyn och slider-pilarna |
| Typsnitt | Helvetica Neue överallt (fallback: Helvetica, Arial, sans-serif) |
| Responsivitet | Mobil först. En brytpunkt vid 768 px. Typsnitt och marginaler skalar med `clamp()` mellan 375 och 1440 px |
| Mobilmeny | Helskärmsmeny (overlay) med About, Case och Contact |
| Innehåll | Platshållare som i Figma. Byts till riktigt innehåll senare |
| Slider | 4 platshållarkort utan länkar. Antalet bestäms senare. CSS scroll-snap, svepbar, pilknappar i JS |
| Repo | Lokalt git + GitHub |

## Filstruktur

```
index.html
css/
  reset.css      – minimal reset
  tokens.css     – färger, typsnitt, spacing (CSS-variabler)
  style.css      – layout och komponenter
js/
  main.js        – meny + slider
assets/
  images/
```

## Steg (en commit per steg)

1. **Grund**: filstruktur, `index.html`-skelett med semantiska sektioner, reset och design tokens hämtade från Figma (färger, typsnitt, storlekar, spacing, grid-marginaler).
2. **Navigation**: logotyp/namn och länkar på desktop. Namn och "Menu"-knapp på mobil.
3. **Mobilmeny**: helskärmsoverlay med JS-toggle, `aria-expanded`, Esc stänger och skrollen låses när menyn är öppen.
4. **Hero**: bild, avdelare, "About"-etikett, textkolumner och Resume-länk. Desktop- och mobillayout.
5. **Text-sektion**: "Rubrik" plus grid med Tools/Education-listor (3 kolumner på desktop, 2 på mobil).
6. **Slider**: kort med scroll-snap och pilknappar som skrollar ett kort åt gången och inaktiveras i ändarna.
7. **Responsiv finputs**: jämförelse sida vid sida med Figma på 375, 768, 1024 och 1440 px. Rätta avvikelser i spacing och typsnitt.
8. **Avslut**: tillgänglighetskontroll (fokus, kontrast, alt-texter), validering av HTML/CSS, README.

Varje steg stäms av med dig innan vi går vidare.
