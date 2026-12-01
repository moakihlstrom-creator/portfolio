# Moa Kihlström – Portfolio

Startsidan för min portfolio, byggd i HTML, vanlig CSS och lite vanilla JavaScript utifrån Figma-designen *Portfolio_2026* (sida *Startsida*). Inga ramverk och inga byggsteg.

Live: <https://moakihlstrom-creator.github.io/portfolio/>

> Sidan uppdateras inte automatiskt när designen ändras i Figma. Ändringar i Figma måste byggas in i koden och pushas.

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
js/main.js        – mobilmeny och bildrader (slider)
images/           – bilder från Figma
videos/           – animationen i Familjhem
fonts/            – Corinthia + licens
PLAN.md           – plan och beslut för bygget
```

## Sektioner

1. **Navigation** – namnet i Corinthia, länkarna Case, About, Contact, Contact. Helskärmsmeny på mobil.
2. **Hero** – porträtt, About-text och Resume.
3. **Works** – två case (Familjhem och Vetenskapens Gränd) med bild, text och bildrad.
4. **Other projects** – fem projektkort i en bildrad med "Show all" och pilar.

## Typsnitt

| Typsnitt | Används till | Källa |
|---|---|---|
| Corinthia | namnet i navigeringen | `fonts/`, SIL Open Font License |
| Neue Haas Grotesk Display Pro (45 Light, 55 Roman) | länkarna och Other projects | Adobe Fonts – se nedan |
| Helvetica Neue | allt annat | systemtypsnitt |

**Koppla in Adobe Fonts:**

1. Gå till <https://fonts.adobe.com> och logga in med ditt Creative Cloud-konto.
2. Sök på *Neue Haas Grotesk Display*. Klicka på `</>`, "Add to Web Project", och välj vikterna **45 Light** och **55 Roman**.
3. Skapa ett webbprojekt (t.ex. "portfolio") och kopiera `<link>`-taggen, som ser ut som `<link rel="stylesheet" href="https://use.typekit.net/xxxxxxx.css">`.
4. Klistra in den i `index.html` där kommentaren om Adobe Fonts står.

Tills dess används Helvetica Neue i stället.

## Design och responsivitet

- **Färger:** bakgrund `#fffefb`, text `#1c1512` och `#000`.
- **Grid:** 6 kolumner på mobil och 12 från 768 px. Max 1440 px bred, centrerad.
- **Flytande storlekar:** typsnitt, marginaler och avstånd skalar med `clamp()` från mobil (375 px) till desktop (1440 px). Värdena finns i `css/tokens.css` med Figma-måtten i kommentarerna.
- **Surfplatta (768–1023 px):** hero-texterna staplas i stället för att ligga i två smala spalter.
- **Mobil:** Figmas mobildesign är inte uppdaterad med den nya navigeringen och Other projects, så de delarna är anpassade efter desktopdesignen.

## Bilder

Bilderna ligger i `images/` och är hämtade från Figma. Stora original är nedskalade och komprimerade (från upp till 15 MB till under 800 KB).

| Fil | Var |
|---|---|
| `portrait.jpg` | porträttet i hero (beskuret som i Figma) |
| `familjhem-1.png`, `familjhem-3.png` | bildraden i Familjhem |
| `vetenskapens-grand.jpg` | huvudbilden i Vetenskapens Gränd |
| `vetenskapens-grand-1–4.jpg` | bildraden i Vetenskapens Gränd |
| `blysjon-ostra.jpg`, `vetenskapens-grand-interior.jpg`, `gamla-nissastigen.jpg`, `charles-the-first.jpg`, `poseidon-hotel.jpg` | Other projects |

Grå rutor är platshållare: kort 2 och 4 i Familjhems bildrad.

**Video:** `videos/familjhem-animation.mp4` är huvudbilden i Familjhem (komprimerad till 720p, 12 MB, från `Hela_Animation_Liggande_MoaK_med_ljud_v5_tyst_svisch.mp4`). Den startar ljudlöst och loopar; ljud och paus finns i kontrollerna. Figma kan inte exportera video, så en ny version måste läggas in manuellt.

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
| `slider__item--wide` | 632:355 | korten i Works-bildraderna |
| `project__media--wide` / `--portrait` / `--landscape` | 16:9 / 4:5 / 5:4 | korten i Other projects |

Bildraderna (`.slider__track`) kan ha hur många kort som helst.

**Kvar att fylla i:**

- [ ] Adobe Fonts-länken för Neue Haas Grotesk Display
- [ ] Bilder till de grå platshållarna
- [ ] Länkar för "Läs mer", Resume, "Show all" och projektkorten (pekar på `#` nu)
- [ ] En kontaktsektion med `id="contact"`, eller ändra Contact-länkarna (två i navigeringen, som i Figma)
- [ ] Riktig text i hero och case
- [ ] Favicon

## Tillgänglighet

- Länken "Hoppa till innehållet" syns när man tabbar in på sidan.
- Tydlig fokusmarkering på allt som går att klicka på.
- Mobilmenyn har `aria-expanded`, stängs med Esc och låser sidan bakom.
- Pilarna i bildraderna har etiketter och inaktiveras i ändarna. Bildraderna går att svepa och skrolla med tangentbordet.
- `prefers-reduced-motion` stänger av animationer.
