/* =========================================================================
   Fraze-semnătură & fraze interzise — Langer Rozi.

   SURSA UMANĂ: C:/MasterC-data/projects/langerrozi/branding/voice.md
   Direcția de sincronizare: voice.md → aici. Niciodată invers.

   Frazele-semnătură sunt verbatim de pe langerrozi.ro. Se folosesc ca atare;
   nu se rescriu în sinonime „mai comerciale".

   ⚠️ Atenție la copy de UI: mai multe fraze interzise sunt exact ce ar ajunge
   pe un buton („Vásárolj most", „Ne maradj le", „Utolsó helyek").
   ========================================================================= */

export interface PhraseGroup {
  key: string
  label: string
  phrases: string[]
}

/* ---- SEMNĂTURĂ — se folosesc -------------------------------------------- */

export const signatureGroups: PhraseGroup[] = [
  {
    key: 'mag',
    label: 'Miezul ofertei',
    phrases: [
      'biztonságos, ítélkezésmentes tér',
      'tudatos jelenlét',
      'belső stabilitás',
      'mentálhigiénés kísérés',
      'elcsendesedés',
      'megtartó közeg',
      'figyelemhigiéné',
    ],
  },
  {
    key: 'tempo',
    label: 'Ritmul cititoarei',
    phrases: ['a saját tempódban', 'a saját ritmusodban', 'lassítani', 'jelen lenni'],
  },
  {
    key: 'mondatok',
    label: 'Fraze întregi',
    phrases: [
      'Abban kísérlek, hogy…',
      'Nem vagy ezzel egyedül.',
      'Nincs két egyforma történet – és nincs kész recept sem.',
      'Bárhogyan is érkeztél, örülök, hogy itt vagy.',
      'Az alábbi témákban tudlak kísérni.',
      'Itt nem kell jól csinálnod semmit.',
      'Hogyan tudlak kísérni téged?',
    ],
  },
  {
    key: 'formatum',
    label: 'Etichete de format (UPPERCASE, exact așa)',
    phrases: [
      'KIZÁRÓLAG ONLINE',
      'SZEMÉLYES ÉS ONLINE',
      'EGYÉNI KONZULTÁCIÓ',
      'CSOPORTOS FOLYAMATOK',
      'WORKSHOPOK ELŐADÁSOK',
      'GYAKORLÓTÉR',
    ],
  },
]

/* ---- INTERZISE ---------------------------------------------------------- */

export const forbiddenGroups: PhraseGroup[] = [
  {
    key: 'terapia',
    label: 'Terminologie clinică — nu e psihoterapeut',
    phrases: ['terápia', 'terapeuta', 'gyógyítás', 'gyógyítalak', 'kezelés', 'diagnózis', 'páciens'],
  },
  {
    key: 'igeret',
    label: 'Promisiuni de rezultat',
    phrases: [
      'garantált eredmény',
      'garantáltan',
      '100%-ban',
      'végleg megszabadulsz',
      'örökre megoldja',
      'biztos megoldás',
    ],
  },
  {
    key: 'surgetes',
    label: 'Urgență și rărire artificială',
    phrases: [
      'utolsó helyek',
      'csak ma',
      'siess',
      'ne maradj le',
      'lejár az ajánlat',
      'korlátozott ideig',
      'azonnal jelentkezz',
    ],
  },
  {
    key: 'marketing',
    label: 'Superlative de marketing',
    phrases: ['a legjobb', 'a legjobb módszer', 'egyedülálló módszer', 'forradalmi', 'titkos technika'],
  },
  {
    key: 'ui',
    label: 'Copy de buton interzis',
    phrases: ['Vásárolj most', 'Kattints ide', 'Kattints', 'Iratkozz fel most', 'Jelentkezz azonnal'],
  },
  {
    key: 'megszolitas',
    label: 'Adresare greșită',
    phrases: ['Ön', 'Önnek', 'Kedves Ügyfelünk', 'csapatunk'],
  },
]

/* ---- Ce nu se fabrică NICIODATĂ în design ------------------------------- */

export const neverFabricate = [
  'recenzii, nume de cliente, scoruri cu steluțe',
  'număr de participanți sau de abonați',
  'certificări și diplome',
  'prețuri care nu sunt în magazinul live (prețul abonamentului Hangtár NU e stabilit)',
]

/* ---- Decis, nu se mai reinventează ------------------------------------- */

export const settled = {
  /* Site-ul are încă pagina „8 hetes MBSR tanfolyam". Corectarea titlului, a
     textului și a adresei aparține fazei de conținut — dar în design și în
     copy se scrie 10. */
  csoportosProgramHossza: '10 hetes',
  /* „Fellélegzés" NU e brand separat. Nu apare ca supratitlu peste titlurile
     de pagină, deși machetele lui Rozi îl foloseau așa. */
  fellelegzesKulonMarka: false,
}

export const signature = signatureGroups.flatMap((g) => g.phrases)
export const forbidden = forbiddenGroups.flatMap((g) => g.phrases)
