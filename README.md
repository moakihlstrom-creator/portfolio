# Moa Kihlström – Portfolio

Startsidan för min portfolio, byggd i HTML, vanlig CSS och lite vanilla JavaScript utifrån Figma-designen *Portfolio_2026* (sida *Startsida*). Inga ramverk och inga byggsteg.

## Kör lokalt

Sidan behöver köras via en webbserver, eftersom CSS och JS laddas som separata filer. Ruby finns redan på macOS:

```bash
ruby -run -e httpd . -p 8000
```

Öppna sedan <http://localhost:8000>.

## Filer

```
index.html        – all HTML
css/reset.css     – minimal reset
css/tokens.css    – design tokens: färger, typsnitt, storlekar, grid
css/style.css     – layout och komponenter
js/main.js        – mobilmeny och slider
PLAN.md           – plan och beslut för bygget
```

## Design och responsivitet

- **Typsnitt:** Helvetica Neue (fallback Helvetica, Arial).
- **Färger:** bakgrund `#fffefb`, text `#1c1512` och `#000`.
- **Grid:** 6 kolumner på mobil och 12 från 768 px. Max 1440 px bred, centrerad.
- **Flytande storlekar:** typsnitt, marginaler och avstånd skalar med `clamp()` från mobil (375 px) till desktop (1440 px). Värdena finns i `css/tokens.css` med Figma-måtten i kommentarerna.
- **Surfplatta (768–1023 px):** hero-texterna staplas i stället för att ligga i två smala spalter.

## Bilder

Bilderna ligger i `images/` och är hämtade från Figma:

| Fil | Var |
|---|---|
| `portrait.jpg` | porträttet i hero (beskuret som i Figma) |
| `familjhem-1.png`, `-2.png`, `-3.png` | bildraden i Familjhem-caset |
| `vetenskapens-grand.jpg` | huvudbilden i Vetenskapens Gränd (beskuren som i Figma och nedskalad från 15 MB) |

Grå rutor är fortfarande platshållare: kort 4–5 i Familjhem, hela bildraden i Vetenskapens Gränd och den gröna ytan (`media--green`) i Familjhem, som i Figma troligen är en animation.

Så här byter du en platshållare mot en bild:

```html
<!-- Före -->
<li class="slider__item slider__item--wide media"></li>

<!-- Efter -->
<li class="slider__item slider__item--wide media">
  <img src="images/min-bild.jpg" width="1920" height="1080" loading="lazy" alt="Beskrivning av bilden">
</li>
```

Bilden fyller rutan och beskärs automatiskt (`object-fit: cover`). Formaten är:

| Klass | Format | Används till |
|---|---|---|
| `media--portrait` | 4:5 | porträttet i hero |
| `media--wide` | 632:355 (≈16:9) | huvudbilden i varje case |
| `slider__item--wide` | 632:355 | breda kort i bildraden |
| `slider__item--tall` | 9:16 | smala kort i bildraden |

Bildraden (`.slider__track`) kan ha hur många kort som helst. Lägg till eller ta bort `<li>` och lägg en `<img>` i varje.

**Kvar att fylla i:**

- [x] Bilderna som finns i Figma
- [ ] Bilder till de grå platshållarna och den gröna animationsytan
- [ ] Länkar för "Läs mer" och Resume (pekar på `#` nu)
- [ ] En kontaktsektion med `id="contact"`, eller ändra Contact-länkarna (två i navigeringen, som i Figma)
- [ ] Riktig text i hero, case och text-sektionen ("Rubrik", "Tools" m.m.)
- [ ] Favicon

## Tillgänglighet

- Länken "Hoppa till innehållet" syns när man tabbar in på sidan.
- Tydlig fokusmarkering på allt som går att klicka på.
- Mobilmenyn har `aria-expanded`, stängs med Esc och låser sidan bakom.
- Slider-pilarna har etiketter och inaktiveras i ändarna. Bildraden går att svepa och skrolla med tangentbordet.
- `prefers-reduced-motion` stänger av animationer.
