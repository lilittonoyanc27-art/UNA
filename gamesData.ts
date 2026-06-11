export interface Game1Question {
  id: number;
  noun: string;
  armenianTranslation: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}

export interface Game2Word {
  id: number;
  word: string;
  translation: string;
  gender: 'masculino' | 'femenino';
  tip: string;
  explanation: string;
}

export interface Game3Sentence {
  id: number;
  sentenceBefore: string;
  sentenceAfter: string;
  armenianTranslation: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}

export interface Game4Pair {
  id: string;
  spanish: string; // e.g. "el", "unas", etc.
  armenian: string; // e.g. "Որոշյալ, Արական, Եզակի", etc.
  pairId: number;
}

export interface Game5ErrorCase {
  id: number;
  incorrectPhrase: string;
  correctPhrase: string;
  correctArticle: string;
  armenianExplanation: string;
  options: string[];
}

export interface Game6Challenge {
  id: number;
  phrase: string;
  translation: string;
  isValid: boolean;
  explanation: string;
}

// GAME 1 DATA: Choose the correct article
export const game1Questions: Game1Question[] = [
  {
    id: 1,
    noun: "___ libro nuevo",
    armenianTranslation: "նոր գիրքը",
    correctAnswer: "el",
    options: ["el", "la", "los", "las"],
    explanation: "'Libro' բառը վերջանում է -o-ով, արական սեռի է և եզակի թիվ է, ուստի ստանում է 'el' որոշյալ արտիկլը։"
  },
  {
    id: 2,
    noun: "___ mesa redonda",
    armenianTranslation: "կլոր սեղանը",
    correctAnswer: "la",
    options: ["el", "la", "un", "una"],
    explanation: "'Mesa' բառը վերջանում է -a-ով, իգական սեռի է և եզակի թիվ է, ուստի ստանում է 'la' որոշյալ արտիկլը։"
  },
  {
    id: 3,
    noun: "___ chicas simpáticas",
    armenianTranslation: "համակրելի աղջիկները",
    correctAnswer: "las",
    options: ["los", "las", "unas", "la"],
    explanation: "'Chicas' բառը իգական սեռի է, հոգնակի թիվ, ուստի որոշյալ արտիկլը 'las' է։"
  },
  {
    id: 4,
    noun: "___ coches rápidos",
    armenianTranslation: "արագ մեքենաները",
    correctAnswer: "los",
    options: ["el", "los", "las", "unos"],
    explanation: "'Coches' (մեքենաները) արական սեռի է, հոգնակի թիվ: Որոշյալ արտիկլն է 'los'։"
  },
  {
    id: 5,
    noun: "___ problema difícil",
    armenianTranslation: "մի դժվար խնդիր",
    correctAnswer: "un",
    options: ["un", "una", "el", "la"],
    explanation: "'Problema' բառը վերջանում է -a-ով, սակայն հունական ծագում ունեցող '-ma' վերջավորության պատճառով արական սեռի է։ 'Մի դժվար խնդիր' թարգմանության համար օգտագործվում է 'un' անորոշ արտիկլը։"
  },
  {
    id: 6,
    noun: "___ manzana roja",
    armenianTranslation: "մի կարմիր խնձոր",
    correctAnswer: "una",
    options: ["un", "una", "la", "unas"],
    explanation: "'Manzana' (խնձոր) բառը իգական սեռի է, եզակի թիվ։ 'Մի կարմիր խնձոր' թարգմանության համար անհրաժեշտ է 'una' անորոշ արտիկլը։"
  },
  {
    id: 7,
    noun: "___ mapa antiguo",
    armenianTranslation: "հին քարտեզը",
    correctAnswer: "el",
    options: ["el", "la", "un", "una"],
    explanation: "'Mapa' բառը հայտնի բացառություն է, այն արական սեռի է (-pa վերջավորություն), ուստի ստանում է 'el' որոշյալ արտիկլը։"
  },
  {
    id: 8,
    noun: "___ mano limpia",
    armenianTranslation: "մաքուր ձեռքը",
    correctAnswer: "la",
    options: ["el", "la", "un", "una"],
    explanation: "'Mano' (ձեռք) բառը, թեև վերջանում է -o-ով, բացառություն է և իգական սեռի է, ուստի ճիշտ է 'la mano'։"
  }
];

// GAME 2 DATA: Gender sorting
export const game2Words: Game2Word[] = [
  {
    id: 1,
    word: "gato (կատու)",
    translation: "կատու",
    gender: "masculino",
    tip: "Վերջավորությունը՝ -o",
    explanation: "Վերջանում է -o-ով, ուստի սովորական արական գոյական է (el gato / un gato)։"
  },
  {
    id: 2,
    word: "casa (տուն)",
    translation: "տուն",
    gender: "femenino",
    tip: "Վերջավորությունը՝ -a",
    explanation: "Վերջանում է -a-ով, ուստի սովորական իգական գոյական է (la casa / una casa)։"
  },
  {
    id: 3,
    word: "universidad (համալսարան)",
    translation: "համալսարան",
    gender: "femenino",
    tip: "Վերջավորությունը՝ -dad",
    explanation: "Բոլոր գոյականները, որոնք վերջանում են -dad-ով, միշտ իգական սեռի են (la universidad)։"
  },
  {
    id: 4,
    word: "mapa (քարտեզ)",
    translation: "քարտեզ",
    gender: "masculino",
    tip: "Բացառություն, վերջանում է -pa",
    explanation: "'Mapa'-ն բացառություն է, այն արական սեռի է, թեև վերջանում է -a-ով (el mapa / un mapa)։"
  },
  {
    id: 5,
    word: "mano (ձեռք)",
    translation: "ձեռք",
    gender: "femenino",
    tip: "Բացառություն, վերջանում է -o",
    explanation: "'Mano'-ն իգական սեռի բացառություն է, թեև վերջանում է -o-ով (la mano / una mano)։"
  },
  {
    id: 6,
    word: "canción (երգ)",
    translation: "երգ",
    gender: "femenino",
    tip: "Վերջավորությունը՝ -ción",
    explanation: "Բոլոր -ción վերջավորությամբ բառերը իգական սեռի են (la canción / una canción)։"
  },
  {
    id: 7,
    word: "clase (դաս/դասարան)",
    translation: "դասարան",
    gender: "femenino",
    tip: "Վերջավորությունը՝ -e",
    explanation: "-e-ով վերջացող բառերը կարող են լինել թե՛ արական, թե՛ իգական, բայց 'clase'-ն իգական է (la clase)։"
  },
  {
    id: 8,
    word: "sistema (համակարգ)",
    translation: "համակարգ",
    gender: "masculino",
    tip: "Վերջավորությունը՝ -ma (Հունական)",
    explanation: "-ma վերջացող հունական ծագմամբ բառերը արական սեռի են (el sistema / un sistema)։"
  }
];

// GAME 3 DATA: Fill in the blank
export const game3Sentences: Game3Sentence[] = [
  {
    id: 1,
    sentenceBefore: "Ella quiere comprar",
    sentenceAfter: "casa en la playa.",
    armenianTranslation: "Նա ցանկանում է մի տուն գնել լողափին։",
    correctAnswer: "una",
    options: ["la", "una", "un", "el"],
    explanation: "'Տուն լողափին' հիշատակվում է առաջին անգամ և անորոշ է (ուղղակի ինչ-որ մի տուն), ուստի օգտագործվում է իգական, անորոշ եզակի 'una' արտիկլը։"
  },
  {
    id: 2,
    sentenceBefore: "Me gusta mucho",
    sentenceAfter: "sol de la mañana.",
    armenianTranslation: "Ինձ շատ է դուր գալիս առավոտյան արևը։",
    correctAnswer: "el",
    options: ["un", "el", "la", "los"],
    explanation: "Արևը (sol) եզակի, տիեզերակարգային երևույթ է, որը պահանջում է որոշյալ արտիկլ։ Քանի որ 'sol'-ը արական սեռի է, օգտագործվում է 'el'։"
  },
  {
    id: 3,
    sentenceBefore: "He traído",
    sentenceAfter: "libros para estudiar.",
    armenianTranslation: "Ես մի քանի գրքեր եմ բերել սովորելու համար։",
    correctAnswer: "unos",
    options: ["los", "unos", "las", "unas"],
    explanation: "'Գրքեր' բառը նշում է անորոշ քանակ (մի քանի գրքեր): Քանի որ 'libros'-ը արական հոգնակի է, ընտրվում է 'unos'։"
  },
  {
    id: 4,
    sentenceBefore: "Ayer conocí a",
    sentenceAfter: "chica muy inteligente.",
    armenianTranslation: "Երեկ ես մի շատ խելացի աղջկա հանդիպեցի։",
    correctAnswer: "una",
    options: ["la", "una", "un", "las"],
    explanation: "Աղջկան հանդիպել ենք առաջին անգամ, նա անորոշ է մեզ համար, ուստի օգտագործվում է անորոշ իգական 'una' արտիկլը։"
  },
  {
    id: 5,
    sentenceBefore: "Tengo que lavar",
    sentenceAfter: "platos de la cena.",
    armenianTranslation: "Ես պետք է լվանամ ընթրիքի սպասքը (ափսեները)։",
    correctAnswer: "los",
    options: ["los", "unos", "las", "el"],
    explanation: "Այստեղ խոսքը ոչ թե ընդհանուր, այլ կոնկրետ ընթրիքի ափսեների մասին է, որոնք կեղտոտ են, ուստի օգտագործում ենք որոշյալ արական հոգնակի 'los' արտիկլը։"
  },
  {
    id: 6,
    sentenceBefore: "Siempre bebo un vaso de",
    sentenceAfter: "agua por la mañana.",
    armenianTranslation: "Ես միշտ մի բաժակ ջուր եմ խմում առավոտյան։",
    correctAnswer: "agua", // wait, "agua" has complex phonology, let's write sentence to match article: "Siempre bebo ___ agua fresca..."
    options: [], // Let's simplify this question to focus on article
    explanation: ""
  }
];

// Let's replace question 6 with a clean one
game3Sentences[5] = {
  id: 6,
  sentenceBefore: "Necesito usar",
  sentenceAfter: "bolígrafo para escribir.",
  armenianTranslation: "Ինձ անհրաժեշտ է օգտագործել մի գրիչ գրելու համար։",
  correctAnswer: "un",
  options: ["el", "un", "la", "una"],
  explanation: "'Bolígrafo' (գրիչ) բառը արական սեռի է, և դա ուղղակի որևէ գրիչ է (անորոշ), ուստի ճիշտ տարբերակն է 'un'։"
};


// GAME 4 DATA: Pair Matcher
// Here we have 8 pairs (matching ID 1-8).
export const game4Pairs: Game4Pair[] = [
  { id: "s1", spanish: "el", armenian: "Որոշյալ, Արական, Եզակի", pairId: 1 },
  { id: "a1", spanish: "la", armenian: "Որոշյալ, Իգական, Եզակի", pairId: 2 },
  { id: "s2", spanish: "los", armenian: "Որոշյալ, Արական, Հոգնակի", pairId: 3 },
  { id: "a2", spanish: "las", armenian: "Որոշյալ, Իգական, Հոգնակի", pairId: 4 },
  { id: "s3", spanish: "un", armenian: "Անորոշ, Արական, Եզակի", pairId: 5 },
  { id: "a3", spanish: "una", armenian: "Անորոշ, Իգական, Եզակի", pairId: 6 },
  { id: "s4", spanish: "unos", armenian: "Անորոշ, Արական, Հոգնակի", pairId: 7 },
  { id: "a4", spanish: "unas", armenian: "Անորոշ, Իգական, Հոգնակի", pairId: 8 }
];

// GAME 5 DATA: Find and Fix the Error
export const game5ErrorCases: Game5ErrorCase[] = [
  {
    id: 1,
    incorrectPhrase: "*el casa grande",
    correctPhrase: "la casa grande",
    correctArticle: "la",
    armenianExplanation: "'Casa' (տուն) բառը իգական սեռի է, ուստի պահանջում է 'la' որոշյալ արտիկլը, ոչ թե 'el'։",
    options: ["el", "la", "un", "unas"]
  },
  {
    id: 2,
    incorrectPhrase: "*un canción bonita",
    correctPhrase: "una canción bonita",
    correctArticle: "una",
    armenianExplanation: "'-ción' վերջավորությամբ բառերը միշտ իգական սեռի են, ուստի պետք է լինի 'una canción' (մի գեղեցիկ երգ), ոչ թե 'un'։",
    options: ["un", "una", "el", "unos"]
  },
  {
    id: 3,
    incorrectPhrase: "*la problema del coche",
    correctPhrase: "el problema del coche",
    correctArticle: "el",
    armenianExplanation: "'Problema' բառը վերջանում է -ma-ով և հունական ծագմամբ արական բառ է: Ճիշտ ձևն է 'el problema'։",
    options: ["la", "el", "una", "los"]
  },
  {
    id: 4,
    incorrectPhrase: "*unos mesa limpia",
    correctPhrase: "una mesa limpia",
    correctArticle: "una",
    armenianExplanation: "Այստեղ կա թվի անհամապատասխանություն: 'Mesa' բառը եզակի թիվ է և իգական, ուստի պահանջում է 'una', ոչ թե հոգնակի 'unos'։",
    options: ["un", "una", "unos", "la"]
  },
  {
    id: 5,
    incorrectPhrase: "*el agua frío",
    correctPhrase: "el agua fría",
    correctArticle: "fría", // wait, here we are changing the adjective, but let's change the article for consistency of "fixing the article error" OR changing the improper article! 
    // Let's modify the bad phrase to be "*la agua limpia" instead - which is easier and directly article-focused!
    armenianExplanation: "" ,
    options: []
  }
];

// Re-write query 5 to focus precisely on the incorrect article
game5ErrorCases[4] = {
  id: 5,
  incorrectPhrase: "*la agua fría",
  correctPhrase: "el agua fría",
  correctArticle: "el",
  armenianExplanation: "'Agua' (ջուր) բառը իգական սեռի է, բայց քանի որ այն սկսվում է շեշտված 'a' հնչյունով, եզակի թվում բարեհնչյունության համար ստանում է արական 'el' արտիկլը (el agua fría)։",
  options: ["la", "el", "un", "una"]
};

// Add one more error case
game5ErrorCases.push({
  id: 6,
  incorrectPhrase: "*unos manos sucias",
  correctPhrase: "unas manos sucias",
  correctArticle: "unas",
  armenianExplanation: "'Mano' (ձեռք) բառը իգական սեռի է։ Հոգնակի թվում այն պետք է ստանա 'unas' անորոշ արտիկլը՝ 'unas manos' (մի քանի կեղտոտ ձեռքեր)։",
  options: ["unos", "unas", "los", "las"]
});


// GAME 6 DATA: Speed Challenge (True or False)
export const game6Challenges: Game6Challenge[] = [
  { id: 1, phrase: "el día", translation: "օրը", isValid: true, explanation: "'Día'-ն վերջանում է -a-ով, բայց բացառություն է և արական սեռի է, ուստի 'el día'-ն ճիշտ է։" },
  { id: 2, phrase: "la mapa", translation: "քարտեզը", isValid: false, explanation: "'Mapa'-ն արական սեռի բացառություն է (-pa): Պետք է լինի 'el mapa'։" },
  { id: 3, phrase: "una mano", translation: "մի ձեռք", isValid: true, explanation: "'Mano'-ն իգական սեռի է, ուստի 'una mano' տարբերակը ճիշտ է։" },
  { id: 4, phrase: "el estación", translation: "կայարանը", isValid: false, explanation: "'-ción' վերջավորությամբ բոլոր բառերը իգական են: Պետք է լինի 'la estación'։" },
  { id: 5, phrase: "un problema", translation: "մի խնդիր", isValid: true, explanation: "-ma վերջավորությամբ բառը արական է, ուստի 'un problema'-ն լիովին ճիշտ է։" },
  { id: 6, phrase: "las luces", translation: "լույսերը", isValid: true, explanation: "'Luz' (լույս) բառը իգական սեռի է, հոգնակիում դառնում է 'luces' և պահանջում է 'las'։" },
  { id: 7, phrase: "los universidades", translation: "համալսարանները", isValid: false, explanation: "'-dad'-ով վերջացող բառերը իգական են: Հոգնակիում պետք է լինի 'las universidades'։" },
  { id: 8, phrase: "el agua dulce", translation: "քաղցրահամ ջուրը", isValid: true, explanation: "Բարեհնչյունության համար եզակիում 'agua'-ի հետ օգտագործվում է 'el', ուստի սա ճիշտ է։" },
  { id: 9, phrase: "unos libros", translation: "մի քանի գրքեր", isValid: true, explanation: "'Libros'-ը արական հոգնակի է, ուստի 'unos' արտիկլը ճիշտ է։" },
  { id: 10, phrase: "una coche", translation: "մի մեքենա", isValid: false, explanation: "'Coche'-ն արական սեռի է, ուստի պետք է լինի 'un coche'։" }
];
