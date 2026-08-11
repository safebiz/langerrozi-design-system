/* =========================================================================
   Langer Rozi — conținut REAL, în maghiară. NU lorem ipsum.

   Sursa: langerrozi.ro, citit prin REST (/wp-json/wp/v2/pages) și din CSS-ul
   randat, 2026-08-11. Textele marcate „verbatim" sunt copiate exact de pe
   site — ele sunt cel mai bun material de test pentru layout, fiindcă au
   lungimea reală a cuvintelor maghiare și diacriticele care sparg designul.

   ⚠️ CE E REAL ȘI CE E MATERIAL DE TEST
   - hero, servicii, despre, prețuri, contact ....... REALE, de pe site
   - categoriile Hangtár ............................ REALE, din documentul lui Rozi
   - materialele audio individuale .................. EXEMPLE de structură (Hangtár nu există încă)
   - GYIK (FAQ) ..................................... plauzibil, scris în vocea ei — material de test
   - recenzii ....................................... PLACEHOLDER marcat, NU se fabrică

   ⚠️ Lista de date care nu se inventează (durata programului, certificări,
   număr de participanți) NU stă aici — aparține fazei de conținut,
   `projects/langerrozi/content/doNotFabricate.md`. Aici ar transforma
   designerul în auditor.
   ========================================================================= */

export const brand = {
  name: 'Langer Rozi',
  tagline: 'lelki egészségmegőrzés',          // verbatim — subtitlul din logo
  role: 'szociológus · mentálhigiénés szakember · mindfulness tanár',
  motto: 'Bárhogyan is érkeztél, örülök, hogy itt vagy.',
  // Cuvântul ei pentru ce face e „kísérés" — însoțire. Nu terapie, nu predare.
  positioning: 'Kísérés a tudatos jelenlét útján — biztonságos, ítélkezésmentes térben.',
}

/* ---- Hero — verbatim de pe főoldal ------------------------------------- */
export const hero = {
  headline: 'Lelki egészségmegőrzés',
  subheadline:
    'Amikor túl sok a zaj kívül és belül, már nehéz meghallani, mire van igazán szükséged. Abban kísérlek, hogy egy biztonságos, ítélkezésmentes térben tisztábban lásd, mi történik benned, és újra meghalld a saját hangodat.',
  ctaPrimary: 'Megnézem a programot',
  ctaSecondary: 'Hogyan tudlak kísérni?',
  image: '/photos/hero-portre.jpg',
  imageAlt: 'Langer Rozi egy fotelnél, oldalról érkező ablakfényben',
}

/* ---- Momentul de oprire ------------------------------------------------
   Singura secțiune din sistem care NU cere nimic — fără buton, fără link.
   Vine din machetele lui Rozi. Dacă cineva adaugă aici un CTA, componenta
   și-a pierdut rostul.                                                    */
export const pause = {
  title: 'Mielőtt továbbgörgetnél, állj meg egy pillanatra.',
  lines: [
    'Tudatosítsd magadban, hogyan érkeztél ide. Milyen gondolatokkal vagy most itt? Milyen érzések vannak benned? Hogy érzi magát a tested? Mire lenne most igazán szükséged?',
    'Lehet, hogy a kíváncsiság hozott ide. Lehet, hogy egy nehezebb élethelyzet. Vagy egyszerűen csak jól esne egy kis csend.',
  ],
  closing: 'Bárhogyan is érkeztél, örülök, hogy itt vagy.',
}

/* ---- Szolgáltatások ----------------------------------------------------
   'live'    = are pagină pe site acum
   'planned' = cerut de Rozi în Web-újratervezés, încă nu există
   Statusul e o informație de arhitectură, nu o etichetă de vânzare.       */
export type ServiceStatus = 'live' | 'planned'
export interface Service {
  slug: string
  format: string          // eticheta UPPERCASE de pe site
  title: string
  text: string
  status: ServiceStatus
  featured?: boolean
  image?: string
}

export const services: Service[] = [
  {
    slug: 'egyeni-mentalhigienes-kiseres',
    format: 'Kizárólag online',
    title: 'Egyéni mentálhigiénés kísérés',
    text: 'Nincs két egyforma történet – és nincs kész recept sem. Személyre szabottan, a te élethelyzetedet és jelenlegi állapotodat figyelembe véve kísérlek egy biztonságos térben, ahol a saját tempódban láthatsz rá önmagadra.',
    status: 'live',
    featured: true,
    image: '/photos/egyeni.jpg',
  },
  {
    slug: 'csoportos-program',
    format: 'Személyes és online',
    title: 'Csoportos program',
    text: 'Egy megtartó közeg, ahol végre leteheted a láthatatlan elvárások súlyát. Itt nem kell jól csinálnod semmit: az elcsendesedés, a tudatos jelenlét alapú gyakorlás és a közös jelenlét biztonságos talajt ad ahhoz, hogy visszatalálj a belső stabilitásodhoz.',
    status: 'live',
    image: '/photos/csoportos.jpg',
  },
  {
    slug: 'workshopok-tematikus-alkalmak',
    format: 'Személyes és online',
    title: 'Workshopok, tematikus alkalmak',
    text: 'Rövidebb, egy alkalmas programok közösségeknek, szervezeteknek vagy egyéni jelentkezőknek. Egy-egy kiemelt témára fókuszálnak – stressz, figyelemhigiéné, kapcsolódás –, és élményszerűen segítenek megélni a tudatos jelenlétet.',
    status: 'live',
    image: '/photos/workshop.jpg',
  },
  {
    slug: 'paros-mindfulness',
    format: 'Kizárólag online',
    title: 'Páros mindfulness',
    text: 'Egy számodra fontos személlyel – legyen ő a párod, gyermeked, testvéred vagy közeli barátod – együtt mélyítsétek a figyelmet, az együttérzést, és tudatosabban kapcsolódjatok egymáshoz.',
    status: 'live',
    image: '/photos/paros.jpg',
  },
  {
    slug: 'egyuttmukodesek',
    format: 'Szervezeteknek',
    title: 'Együttműködések',
    text: 'Szervezetekkel, közösségekkel és partnerekkel közös programok — figyelemhigiéné és mentális egészségmegőrzés a munkahelyen, iskolában, közösségben.',
    status: 'planned',
  },
  {
    slug: 'online-anyagok',
    format: 'Kizárólag online',
    title: 'Online anyagok',
    text: 'Bemutatás és hozzáférés az online gyakorláshoz: felvett workshopok, gyakorlótér, saját tempóban végezhető anyagok.',
    status: 'planned',
  },
  {
    slug: 'ingyenes-programok',
    format: 'Ingyenes',
    title: 'Ingyenes programok',
    text: 'Belépő tartalmak annak, aki most ismerkedik: ingyenes mini tanfolyam, havi meditáció, írások és podcast.',
    status: 'live',
  },
]

export const servicesIntro = {
  eyebrow: 'Szolgáltatások',
  title: 'Hogyan tudlak kísérni téged?',   // verbatim, főoldal
  subtitle:
    'A mindfulness gyakorlása segít lassítani, jelen lenni, és egyensúlyt teremteni a mindennapokban.',
}

/* ---- HANGTÁR — componenta-semnătură a site-ului nou --------------------
   Categoriile sunt REALE (documentul lui Rozi, Web-újratervezés).
   Materialele individuale sunt EXEMPLE de structură — biblioteca audio nu
   există încă; Rozi o umple. Duratele sunt exemple, nu date reale.        */
export interface HangtarCategory { slug: string; title: string; text: string }

export const hangtarCategories: HangtarCategory[] = [
  { slug: 'elmelkedesek', title: 'Elmélkedések', text: 'Gondolatok és nézőpontok, amelyek elkísérnek a hétköznapokba.' },
  { slug: 'elcsendesedesek', title: 'Elcsendesedések', text: 'Vezetett gyakorlatok a lelassuláshoz, a jelenléthez és a feltöltődéshez.' },
  { slug: 'kapaszkodok', title: 'Kapaszkodók', text: 'Rövid hanganyagok nehezebb időszakokra, amikor kell valami, ami megtart.' },
  { slug: 'egyeni-elvonulas', title: 'Egyéni elvonulás', text: 'Vezetett útvonalak: három óra, fél nap vagy egy egész nap csend.' },
  { slug: 'elmetaplalek', title: 'Elmetáplálék', text: 'Pszichoedukációs és figyelemhigiénés tartalom, közérthető nyelven.' },
  { slug: 'havi-ingyenes-meditacio', title: 'Havi ingyenes meditáció', text: 'Minden hónapban egy új gyakorlat, mindenkinek, ingyen.' },
]

export interface HangtarItem {
  title: string
  category: string
  minutes: number
  text: string
  access: 'free' | 'member'
  /* Rozi a cerut explicit „buton download unde e permis" — deci descărcarea e
     o proprietate PER MATERIAL, nu o regulă globală. Ea decide unde. */
  download?: boolean
}

/* PÉLDÁK a struktúrára — nem valós felvételek. A Hangtár még nem létezik. */
export const hangtarSamples: HangtarItem[] = [
  { title: 'Csendes megérkezés', category: 'Elcsendesedések', minutes: 12, text: 'Rövid gyakorlat arra, hogy megérkezz oda, ahol éppen vagy.', access: 'free', download: true },
  { title: 'Napindító jelenlétgyakorlat', category: 'Elcsendesedések', minutes: 8, text: 'Nyolc perc, mielőtt elindul a nap és elindulnak a gondolatok.', access: 'member', download: true },
  { title: 'Amikor túl sok minden egyszerre', category: 'Kapaszkodók', minutes: 6, text: 'Ha most nehéz, és nincs időd hosszú gyakorlatra.', access: 'member' },
  { title: 'Fél napos egyéni elvonulás', category: 'Egyéni elvonulás', minutes: 210, text: 'Vezetett útvonal egy csendes délutánra, otthon.', access: 'member', download: true },
]

export const hangtarIntro = {
  eyebrow: 'Hangtár',
  title: 'Hanganyagok, amikor szükséged van rájuk',
  subtitle: 'Kereshető, kategóriák szerint rendezett hangtár – elcsendesedések, elmélkedések és kapaszkodók.',
  searchPlaceholder: 'Keresés a hangtárban…',
}

/* ---- INTRARE DUPĂ STARE — „Most mire van szükséged?" ⭐ ----------------
   Tiparul din machetele lui Rozi (`redesign/mockups/01-hangtar-oldal.png`),
   transcris ca text — imaginile NU intră în repo. Textele sunt ale ei,
   verbatim din machetă.

   ⚠️ Starea se scrie la PERSOANA I („Fáradt vagyok"), sublinia la persoana a
   II-a. „Fáradt vagy?" ar fi diagnostic pus de altcineva — exact ce brandul
   refuză. Dacă adaugi stări noi, păstrează persoana.                       */
import type { IconName } from '../components/Icon'

export interface StateNeed {
  slug: string
  icon: IconName
  title: string
  text: string
}

export const stateEntryIntro = {
  eyebrow: 'Hangtár',
  title: 'Most mire van szükséged?',
  subtitle: 'Válassz élethelyzeted szerint, és találd meg a hozzá illő hanganyagot.',
}

export const states: StateNeed[] = [
  { slug: 'nehez-lecsendesedni', icon: 'calm', title: 'Nehéz lecsendesedni', text: 'Amikor pörög az agy, és nem tudsz megállni.' },
  { slug: 'tulterhelt', icon: 'overload', title: 'Túlterheltnek érzem magam', text: 'Amikor sok minden nehezedik rám egyszerre.' },
  { slug: 'sok-a-gondolat', icon: 'thoughts', title: 'Sok a gondolat', text: 'Amikor nem tudok kiszállni a fejemben futó körökből.' },
  { slug: 'faradt-vagyok', icon: 'tired', title: 'Fáradt vagyok', text: 'Amikor kimerültnek érzem magam testben és lélekben.' },
  { slug: 'nehez-erzesek', icon: 'feelings', title: 'Nehéz érzésekkel vagyok együtt', text: 'Amikor erős érzések vannak jelen bennem.' },
  { slug: 'kapcsolodni-onmagamhoz', icon: 'self', title: 'Szeretnék kapcsolódni önmagamhoz', text: 'Amikor szükségem van egy kis időre, csak magamnak.' },
]

/* ---- INTRARE DUPĂ MOMENT — „Gyors segítség…" ---------------------------
   Al doilea tipar din aceeași machetă: pentru cine are trei minute, nu o oră. */
export const moments = {
  title: 'Gyors segítség a nap bármely pillanatában',
  subtitle: 'Rövid hanganyagok, amikor csak néhány perced van magadra.',
  items: [
    { icon: 'clock' as IconName, title: '3 perces gyakorlatok', text: 'Gyors visszakapcsolódás a jelen pillanathoz.' },
    { icon: 'calm' as IconName, title: 'Munka közben', text: 'Rövid szünetekhez, fókusz visszanyeréséhez.' },
    { icon: 'self' as IconName, title: 'Két feladat között', text: 'Egy kis levegővétel, hogy könnyebb legyen tovább lépni.' },
  ],
}

/* ---- Program felépítése (pașii) ---------------------------------------- */
export const steps = [
  { title: 'Ingyenes konzultáció', text: 'A jelentkezésed után egy rövid, ingyenes beszélgetéssel kezdünk.' },
  { title: 'Közös irány', text: 'Megnézzük, mire van most szükséged, és melyik forma illik hozzád.' },
  { title: 'Gyakorlás', text: 'A saját tempódban, olyan gyakorlatokkal, amelyek beépíthetők a hétköznapokba.' },
  { title: 'Utána is', text: 'Anyagok és hangtár, hogy legyen mihez visszanyúlnod.' },
]

/* ---- Kínálat — ÁRAK A LIVE BOLTBÓL ------------------------------------
   Citite din https://langerrozi.ro/shop/ la 2026-08-11. Sunt prețuri REALE,
   inclusiv prețul „compare to". NU inventa trepte noi de preț și nu
   extrapola un abonament Hangtár — Rozi încă nu l-a stabilit.            */
export interface Offer {
  name: string
  /* Lipsa prețului NU e o scăpare: cardul afișează „Az ár még nincs
     meghatározva." Prețul abonamentului Hangtár nu e stabilit de clientă. */
  price?: string
  compare?: string
  currency: string
  tagline: string
  highlight: boolean
  /* Panglica descrie CE E produsul, nu ce aleg alții. „Legtöbben ezt
     választják" ar fi o afirmație despre comportamentul clientelor, pe care
     nu o putem verifica — vezi `neverFabricate` din phrases.ts. */
  ribbon?: string
  features: string[]
}

export const offers: Offer[] = [
  {
    name: 'Mindfulness adventi szépségnaptár',
    price: '49',
    compare: '189',
    currency: 'RON',
    tagline: 'Rövid napi gyakorlatok az adventi időszakra.',
    highlight: false,
    features: ['Napi rövid gyakorlat', 'Saját tempóban', 'Online hozzáférés'],
  },
  {
    name: 'Szépségre hangolva',
    price: '110',
    compare: '220',
    currency: 'RON',
    tagline: 'Önértékelés, testkép és önmagunkhoz való viszony.',
    highlight: false,
    features: ['Felvett anyag', 'Írásos segédanyag', 'Visszanézhető'],
  },
  {
    name: 'Tudatos jelenlét: nyugalom és fókusz a mindennapokban',
    price: '385',
    compare: '895',
    currency: 'RON',
    tagline: 'A tudatos jelenlét alapjai, lépésről lépésre.',
    highlight: true,
    ribbon: 'Teljes program',
    features: ['Vezetett gyakorlatok', 'Tudományos háttér, közérthetően', 'Otthoni gyakorlás', 'Írásos segédanyagok'],
  },
  {
    /* Locul rămâne gol DELIBERAT. Nu inventa un preț și nu scoate cardul —
       aici se vede cum arată sistemul când o cifră lipsește încă. */
    name: 'Hangtár előfizetés',
    currency: 'RON',
    tagline: 'Hozzáférés a teljes hanganyag-gyűjteményhez.',
    highlight: false,
    features: ['Minden kategória', 'Új anyagok havonta', 'Letöltés, ahol engedélyezett'],
  },
]

export const offersNote =
  'A Hangtár előfizetés ára még nincs meghatározva – Rozi dönt róla. Addig a helye üresen marad.'

/* ---- Lead magnet — ingyenes mini tanfolyam (létező oldal) -------------- */
export const leadMagnet = {
  eyebrow: 'Ingyenes',
  headline: 'Ingyenes mini tanfolyam',
  subtext:
    'Ha most ismerkedsz a tudatos jelenléttel, itt kezdd. Rövid gyakorlatok, amelyek beleférnek egy hétköznapba – kötelezettség nélkül.',
  checklistTitle: 'Mit kapsz?',
  checklist: [
    'Rövid, vezetett gyakorlatok',
    'Írásos segédanyag mindegyikhez',
    'Havonta egy új ingyenes meditáció',
    'Saját tempóban, bármikor',
  ],
  cta: 'Érdekel',
  consent:
    'Hozzájárulok, hogy a megadott e-mail címre megkapjam az anyagot és a hírlevelet. Bármikor leiratkozhatok.',
}

/* ---- GYIK -------------------------------------------------------------
   MATERIAL DE TEST: întrebările sunt plauzibile și scrise în vocea ei,
   dar site-ul nu are încă o pagină GYIK (Rozi a cerut una pe főoldal).
   Răspunsurile se sprijină pe texte reale de pe paginile de servicii.    */
export const faqs = [
  {
    q: 'Kell hozzá előzetes tapasztalat?',
    a: 'Nem. A programok kezdőknek, haladóknak és újrakezdőknek egyaránt szólnak – a saját tempódban haladsz.',
  },
  {
    q: 'Mi a különbség a mentálhigiénés kísérés és a terápia között?',
    a: 'A kísérés nem gyógyít és nem diagnosztizál. Abban támogat, hogy tisztábban lásd, mi történik benned, és a saját erőforrásaidra támaszkodj. Akut pszichés krízis esetén nem ezt ajánlom.',
  },
  {
    q: 'Online vagy személyesen zajlik?',
    a: 'Az egyéni kísérés és a páros forma kizárólag online. A csoportos programok és a workshopok személyesen és online is.',
  },
  {
    q: 'Mennyi időt kell rászánnom naponta?',
    a: 'A gyakorlatok nagy része néhány perc. A lényeg nem a hossz, hanem a rendszeresség – olyan formában, ami belefér az életedbe.',
  },
  {
    q: 'Mi történik a jelentkezés után?',
    a: 'A jelentkezésed után egy ingyenes konzultációval kezdünk, ahol megnézzük, mire van most szükséged.',
  },
  {
    q: 'Mi az a Hangtár?',
    a: 'Kategóriák szerint rendezett hanganyagok: elcsendesedések, elmélkedések, kapaszkodók és egyéni elvonulások. Egy részük ingyenes, a többi előfizetéssel érhető el.',
  },
]

/* ---- Recenzii — PLACEHOLDER -------------------------------------------
   NU sunt recenzii reale și NU se completează cu text inventat. Rozi are
   cliente reale; textele vin de la ele, cu acord scris.                  */
export const testimonials = [
  { name: '(Név – kitöltendő)', role: 'Egyéni kísérés', quote: '(Hely egy valódi visszajelzésnek – publikálás előtt kitöltendő.)' },
  { name: '(Név – kitöltendő)', role: 'Csoportos program', quote: '(Hely egy valódi visszajelzésnek – publikálás előtt kitöltendő.)' },
  { name: '(Név – kitöltendő)', role: 'Workshop', quote: '(Hely egy valódi visszajelzésnek – publikálás előtt kitöltendő.)' },
]

/* ---- Rólam — verbatim de pe pagina Rólam ------------------------------- */
export const about = {
  eyebrow: 'Rólam',
  title: 'Az önismeret, mint folyamatos utazás',
  role: 'szociológus, mentálhigiénés szakember, mindfulness tanár',
  paragraphs: [
    'Hiszem és tapasztalom, hogy a belső nyugalom elérhető mindannyiunk számára, és hogy a valódi változás belülről indul – a jelenlétből, az önmagunkkal való őszinte találkozásból.',
    'Életemet egy folyamatos önismereti utazásnak tekintem, ahol minden nap új dolgokat fedezek fel magamról és a világról. Úton vagyok – tanulok, fejlődök, tapasztalok. Két kisfiú édesanyjaként, feleségként és segítő szakemberként nap mint nap megélem az élet sokszínűségét, a csendes és viharos pillanatokat egyaránt.',
    'Ezek a tapasztalatok segítenek abban, hogy mélyebb megértéssel, empátiával és ítélkezésmentesen forduljak mások felé.',
  ],
  image: '/photos/rolam.jpg',
  imageAlt: 'Langer Rozi meditációs helyzetben, ablakfényben',
}

/* ---- Șablon email (mockup de brand) -----------------------------------
   În producție se traduce în HTML table-based pentru FluentCRM.          */
export const emailTemplate = {
  subject: 'Egy gyakorlat a hétre',
  preheader: 'Nyolc perc, mielőtt elindul a nap.',
  eyebrow: 'Hírlevél',
  headline: 'Amikor túl sok a zaj',
  greeting: 'Szia,',
  body: [
    'Van, hogy a nap úgy indul, hogy már az első percben hátrányban érzed magad. Erre a hétre egy rövid gyakorlatot hoztam – nem kell hozzá se idő, se csend, csak annyi, hogy megállj egy pillanatra.',
  ],
  bullets: [
    'Nyolc perc, bárhol elvégezhető',
    'Írásos segédanyag mellé',
    'Ha nehezebb a heted: Kapaszkodók',
  ],
  closing: 'Ha jólesett, a Hangtárban több hasonlót is találsz.',
  cta: 'Meghallgatom',
  signature: 'Rozi',
  footerAddress: 'Langer Rozi · lelki egészségmegőrzés · info@langerrozi.ro',
  unsubscribe: 'Azért kapod ezt a levelet, mert feliratkoztál a langerrozi.ro oldalon. Bármikor leiratkozhatsz.',
}

/* ---- Contact — date REALE de pe site ----------------------------------- */
export const contact = {
  email: 'info@langerrozi.ro',
  emailHref: 'mailto:info@langerrozi.ro',
  intro:
    'Ha kérdésed van, vagy nem tudod eldönteni, melyik forma illik hozzád, írj nyugodtan.',
  formTitle: 'kapcsolati űrlap',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/langerrozi' },
    { label: 'Instagram', href: 'https://www.instagram.com/langerrozalia/' },
    // YouTube: Rozi kérte a fejlécbe, de a csatorna URL-je még nincs megerősítve.
    // NEM találunk ki linket — amíg nincs, nem kerül be. (D2, VIZIUNE-ROZI-2026-08.md)
  ],
}

/* ---- Navigație — meniul cerut de Rozi (Web-újratervezés) ---------------
   Deja construit pe stager.langerrozi.ro (kadence_navigation 4483).      */
export const nav = {
  primary: [
    { label: 'Főoldal', href: '/' },
    { label: 'Kezdd itt', href: '/kezdd-itt' },
    { label: 'Szolgáltatások', href: '/szolgaltatasok' },
    { label: 'Könyv', href: '/konyv' },
    { label: 'Hangtár', href: '/hangtar' },
    { label: 'Rólam', href: '/rolam' },
    { label: 'Kapcsolat', href: '/kapcsolat' },
  ],
  primaryCta: { label: 'Saját fiókom', href: '/sajat-fiokom' },
}

export const footerLinks = {
  szolgaltatasok: [
    { label: 'Egyéni mentálhigiénés kísérés', href: '/egyeni-mentalhigienes-kiseres' },
    { label: 'Csoportos program', href: '/csoportos-program' },
    { label: 'Workshopok', href: '/workshopok-tematikus-alkalmak' },
    { label: 'Hangtár', href: '/hangtar' },
    { label: 'Ingyenes programok', href: '/ingyenes-programok' },
  ],
  legal: [
    { label: 'Adatvédelmi tájékoztató', href: '/adatvedelmi-tajekoztato' },
    { label: 'Általános szerződési feltételek', href: '/aszf' },
    { label: 'Süti tájékoztató', href: '/suti-tajekoztato' },
    { label: 'Kapcsolat', href: '/kapcsolat' },
  ],
}
