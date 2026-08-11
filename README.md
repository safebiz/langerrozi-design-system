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

## Componenta-semnătură: Hangtár — direcția C „Csend"

Biblioteca audio (`src/components/Hangtar.tsx`) e piesa centrală a site-ului nou: căutare, filtrare
pe șase categorii reale, titlu + descriere + durată, buton de play de 44px, marcaj de acces pentru
abonați și **descărcare per material** — clienta a cerut-o „unde e permis", deci e o proprietate a
materialului, nu o regulă globală.

Forma e **un rând, nu un card**: fără fundal, fără umbră, doar o linie de păr și mult aer. Lista se
răsfoiește cu degetul, seara. Nu există încă pe site — materialele din `hangtarSamples` sunt
**exemple de structură**, categoriile sunt reale.

### De ce C, și nu A sau B

Trei direcții au fost generate și evaluate; clienta a ales C (2026-08-11). Celelalte două rămân
documentate aici ca să nu fie repropuse:

| | De ce a căzut |
|---|---|
| **A · „Kotta"** — editorială, titlu serif mare, durata ca număr de pagină | Frumoasă, dar cere lățime: într-o grilă de trei coloane se strânge urât. Fundalul alb pe crem forma o placă cu muchii vizibile, contrazicând propria intenție de „linie de păr, fără chenar" |
| **B · „Ablak"** — fotografia e cardul | Două defecte măsurate: etichetele albe de sus stăteau pe fotografie **fără văl**, cu contrast de 1,76–3,45:1 pe trei din patru imagini (prag 4,5:1); și cardul **ieșea din ecran cu 38px la 320px**, fiindcă cele două etichete nu încăpeau pe un rând. În plus cere fotografii de atmosferă — perete, pernă, ceașcă — pe care clienta nu le are: toate cele 38 au un om în cadru |

**Intrarea în bibliotecă nu se face doar prin categorii.** `StateEntry.tsx` adaugă două uși venite
din machetele clientei: după **stare** („Fáradt vagyok", „Sok a gondolat") și după **moment**
(„3 perces gyakorlatok", „munka közben"). Vizitatoarea nu știe ce categorie caută, dar știe că e
obosită.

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
