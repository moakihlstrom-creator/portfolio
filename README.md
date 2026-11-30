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

## Byt platshållare mot riktigt innehåll

Alla bilder är grå platshållare (`.media`). Så här byter du till en riktig bild:

```html
<!-- Före -->
<div class="media media--wide work__media" role="img" aria-label="…"></div>

<!-- Efter -->
<div class="media media--wide work__media">
  <img src="images/familjhem.jpg" alt="Beskrivning av bilden">
</div>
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

- [ ] Riktiga bilder och alt-texter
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
