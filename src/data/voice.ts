/* =========================================================================
   Voce & ton — Langer Rozi.

   SURSA UMANĂ: C:/MasterC-data/projects/langerrozi/branding/voice.md
   Fișierul ăsta e OGLINDA ei, ca Claude Design să vadă regulile.
   Direcția de sincronizare: branding/voice.md → aici. Niciodată invers.

   Limba brandului e MAGHIARA. Exemplele sunt verbatim de pe langerrozi.ro.
   ========================================================================= */

/* ---- Persoana ---------------------------------------------------------- */

export const person = {
  reader: 'persoana a II-a singular, informal („te"), de la primul cuvânt. Fără plural de politețe, fără „Ön".',
  self: 'persoana I singular. Ea vorbește despre sine: „Abban kísérlek…", „Hiszem és tapasztalom…"',
  never: 'formal („Ön"), impersonal, sau plural corporativ („csapatunk", „mi a cégnél").',
  example:
    'Amikor túl sok a zaj kívül és belül, már nehéz meghallani, mire van igazán szükséged.',
}

/* ---- Cuvântul-cheie al brandului --------------------------------------- */

export const coreWord = {
  word: 'kísérés',
  meaning: 'însoțire — ea merge alături, nu conduce și nu vindecă',
  why: 'Apare în aproape fiecare text. E o alegere de fond, nu stilistică. „Terápia", „gyógyítás", „kezelés" sunt interzise: nu e psihoterapeut.',
  variants: ['Abban kísérlek, hogy…', 'kísérlek ezen az úton', 'mentálhigiénés kísérés'],
}

/* ---- Cele patru trăsături de ton --------------------------------------- */

export interface Trait {
  key: string
  name: string
  what: string
  example: string
}

export const traits: Trait[] = [
  {
    key: 'calm',
    name: 'Calm, nu energic',
    what: 'Textele nu împing. Cea mai puternică secțiune a site-ului nu cere nimic.',
    example: 'Mielőtt továbbgörgetnél, állj meg egy pillanatra.',
  },
  {
    key: 'recunoastere',
    name: 'Recunoaște starea înainte de a oferi ceva',
    what: 'Fiecare pagină începe cu situația cititoarei, nu cu serviciul. Urmează normalizarea.',
    example:
      'Lehetséges, hogy úgy érzed, túl sok a feszültség az életedben, folyamatosan rohansz… Nem vagy ezzel egyedül.',
  },
  {
    key: 'limite',
    name: 'Onest despre limite',
    what: 'Fiecare pagină de serviciu spune și cui NU-i este destinat. E trăsătură de brand, nu notă legală — nu se scoate ca să pară oferta mai largă.',
    example: 'Nem javasolt azoknak, akik akut pszichés krízisben vannak.',
  },
  {
    key: 'fara-retete',
    name: 'Fără rețete',
    what: 'Refuză explicit promisiunea de soluție universală.',
    example: 'Nincs két egyforma történet – és nincs kész recept sem.',
  },
]

/* ---- Structura unei pagini de serviciu (tipar repetat pe site) ---------- */

export const servicePageShape = [
  'titlu + eticheta de format (KIZÁRÓLAG ONLINE)',
  'promisiune scurtă, la persoana a II-a',
  'descrierea stării — „Lehetséges, hogy úgy érzed…"',
  'normalizare — „Nem vagy ezzel egyedül."',
  'Kinek szól? — listă cu „–"',
  'Nem javasolt, ha… — listă cu „–"',
  'Miben segít? / Mire számíthatsz?',
  'A program felépítése — pașii',
  'buton',
]

/* ---- Punctuație și ortografie ------------------------------------------ */

export const typography = {
  listMarker: '–',   // en dash, NU „•" și NU „-"
  dash: '–',         // liniuța de pauză, cu spații
  diacritics:
    'Diacriticele maghiare se scriu complet: ő ű á é í ó ö ú ü. Un „ö" în loc de „ő" e greșeală de brand. Fontul TREBUIE să aibă subsetul latin-ext.',
  name: 'Langer Rozi — așa se semnează. Nu „Rozália", nu „Rozi Langer".',
  english: '„mindfulness" rămâne în engleză, cu literă mică, așa cum e pe site.',
  uppercase:
    'Etichetele UPPERCASE au 1–3 cuvinte. Propoziții întregi cu majuscule sunt interzise: Ő și Ű majuscule devin greu de citit.',
}

/* ---- Butoane ----------------------------------------------------------- */

export const buttons = {
  rule: 'Butonul e scris ca reacția cititoarei („mă interesează"), nu ca ordin către ea.',
  real: ['érdekel', 'Érdekel a Csoportos oktatás', 'Megnézem a 8 hetes programot', 'Meghallgatom'],
  never: ['Vásárolj most', 'Kattints ide', 'Ne maradj le', 'Jelentkezz azonnal'],
}
