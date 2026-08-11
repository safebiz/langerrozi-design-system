# Langer Rozi — Design System

Manualul de brand al lui **Langer Rozi** (*lelki egészségmegőrzés* — sănătate mintală, mindfulness,
însoțire mentálhigiénés), scris ca bibliotecă de componente React ca să poată fi citit de
[Claude Design](https://claude.ai/design) ca sursă de adevăr.

Brandul e maghiar: tot conținutul din `src/data/content.ts` e în maghiară, verbatim de pe
`langerrozi.ro` acolo unde e marcat așa.

---

## Ce citește Claude Design

| Fișier | Ce conține |
|---|---|
| `src/styles/tokens.css` | **sursa unică** — culori, fonturi, spacing, radii, umbre, praguri, contraste |
| `src/styles/app.css` | importul de fonturi + clasele de componentă, mobile-first |
| `src/data/content.ts` | conținut REAL: hero, servicii, Hangtár, prețuri, Rólam, contact |
| `src/data/voice.ts` | regulile de copy: persoană, ton, structura unei pagini, butoane |
| `src/data/phrases.ts` | fraze-semnătură și fraze **interzise** |
| `src/components/*` | componentele, cu motivul fiecărei decizii în comentariu |
| `public/logo/*` | logo-urile REALE (nu se redesenează) |
| `public/photos/*` | fotografii profesionale reale, redimensionate |

---

## LOCKED — nu se modifică

1. **Logo-urile.** Se folosesc ca imagine, din `public/logo/`. Claude Design a redesenat logo-ul în
   5 din 5 cazuri anterioare pe logo-uri detaliate — după fiecare generare: verificare vizuală și
   reîncărcarea fișierului real.
2. **Hexurile din `tokens.css`.** Verdele de brand `#5c755f` e **măsurat pe pixeli** în logo
   (34.554 px identici), nu citit dintr-un screenshot.
3. **Cele trei familii de fonturi:** Cormorant Garamond (titluri) · Roboto (text) ·
   Montserrat (etichete). Toate au subsetul latin-ext — obligatoriu pentru `ő` și `ű`.
4. **Arhitectura mobile-first** și pragurile 640 / 900 / 1200.

## Liber — al designerului

Layout, compoziție, densitate, ritm, ornament, textură, felul în care se așază fotografia,
copy-ul din mockup, ordinea secțiunilor, componente noi.

---

## Reguli care nu sunt estetice

**Fără roz.** Marca originală conține roz-pudrat `#fbd2cd`, dar el e **scos din brand**
(decizia clientei, 2026-08-11). De aceea varianta implicită de logo în interfață e cea **mono
verde**, nu cea color.

**Pe verde pal, textul nu e niciodată alb.** Alb pe `#bfd3c9` dă 1,57:1 — invizibil. Site-ul live
face exact greșeala asta la hover pe butonul principal.

**Fără roșu, nici pentru erori.** Paleta nu are roșu. O eroare de formular se marchează cu contur
gros și text îngroșat.

**Fără urgență.** Fără numărătoare inversă, „ultimele locuri", insigne de ofertă. Brandul vinde
oprire; graba îl contrazice direct.

**Recenziile nu se fabrică.** `testimonials` din `content.ts` e placeholder marcat. Clienta are
cliente reale; textele vin de la ele, cu acord.

**Prețurile sunt reale**, citite din magazinul live. Prețul abonamentului Hangtár **nu e stabilit**
și locul lui rămâne gol în mod deliberat.

---

## Componenta-semnătură: Hangtár

Biblioteca audio (`src/components/Hangtar.tsx`) e piesa centrală a site-ului nou: căutare, filtrare
pe șase categorii reale, titlu + descriere + durată în minute, buton de play de 44px și marcaj de
acces pentru abonați. Nu există încă pe site — materialele din `hangtarSamples` sunt **exemple de
structură**, categoriile sunt reale.

A doua componentă cu identitate proprie e **„momentul de oprire"** (`Pause.tsx`) — singura secțiune
din sistem care nu cere nimic: fără buton, fără link. Dacă i se adaugă un CTA, își pierde rostul.

---

## Rulare locală

```bash
npm install
npm run build
npx vite preview --port 4173
```

## Porțile de QA (toate obligatorii înainte de push)

```bash
npm run build                                   # 1. tsc + vite fără erori
npx vite preview --port 4173 &                  # 2. servește dist/
node responsive-audit.js --url http://localhost:4173/ --open-selector ".header__toggle"
```

3. **Zero 404** — logo-urile și fotografiile lipsă sunt cauza numărul unu.
4. **Verificare vizuală** — un screenshot full-page, privit efectiv. Auditul nu vede „urât",
   doar „rupt".

Banda **900–1100px** e cea mai ratată: treci la 375 și la 1440, și ratezi exact intervalul unde
navigația de desktop nu mai încape.

---

## Structura

```
langerrozi-design-system/
├── index.html · package.json · vite.config.ts · tsconfig*.json
├── public/
│   ├── logo/      logo-urile reale + variantele derivate prin recolorare
│   └── photos/    fotografii profesionale, redimensionate la 1120px
└── src/
    ├── App.tsx            vitrina care compune tot + style guide
    ├── styles/tokens.css  SURSA DE ADEVĂR
    ├── styles/app.css     base + componente, mobile-first
    ├── data/              content.ts · voice.ts · phrases.ts
    └── components/        Header · Hero · Pause · Services · ServiceCard ·
                           Hangtar · Steps · Offers · LeadMagnet · About ·
                           Testimonials · FAQ · EmailTemplate · Footer ·
                           Button · Badge · Card · SectionHeading
```

---

*Construit pentru Safebiz Solutions. Structura repo-ului derivă din
`safebiz/safebiz-design-system`; brandul, conținutul și componentele sunt ale lui Langer Rozi.*
