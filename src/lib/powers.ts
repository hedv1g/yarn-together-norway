export type PowerId =
  | "is"
  | "sno"
  | "ild"
  | "fly"
  | "blomst"
  | "tre"
  | "gift"
  | "blod"
  | "psykonkinese"
  | "tid"
  | "blattlyn"
  | "rask"
  | "gress"
  | "bakke"
  | "mane"
  | "sove";

export type PowerInfo = {
  navn: string;
  ikon: string;
  /** Hvor lenge effekten varer (sekunder). */
  varighet: number;
  /** Ventetid før krafta kan brukes igjen (sekunder). */
  cooldown: number;
  beskrivelse: string;
};

export const POWERS: Record<PowerId, PowerInfo> = {
  is: {
    navn: "Is",
    ikon: "🧊",
    varighet: 12,
    cooldown: 6,
    beskrivelse: "Et lite isberg dukker opp foran deg.",
  },
  sno: {
    navn: "Snø",
    ikon: "❄️",
    varighet: 5,
    cooldown: 8,
    beskrivelse: "Skyter masse snøballer fremover i 5 sekunder.",
  },
  ild: {
    navn: "Ild",
    ikon: "🔥",
    varighet: 5,
    cooldown: 9,
    beskrivelse: "Starter en brann foran deg i 5 sekunder.",
  },
  fly: {
    navn: "Fly",
    ikon: "🪽",
    varighet: 6,
    cooldown: 8,
    beskrivelse: "Du kan fly — hopp igjen i luften.",
  },
  blomst: {
    navn: "Blomst",
    ikon: "🌸",
    varighet: 14,
    cooldown: 7,
    beskrivelse: "En blomst kommer og hjelper deg opp.",
  },
  tre: {
    navn: "Tre",
    ikon: "🌳",
    varighet: 14,
    cooldown: 8,
    beskrivelse: "Et tre kommer foran deg og beskytter.",
  },
  gift: {
    navn: "Gift",
    ikon: "🧪",
    varighet: 6,
    cooldown: 9,
    beskrivelse: "Forgifter alt foran seg.",
  },
  blod: {
    navn: "Blod",
    ikon: "🩸",
    varighet: 12,
    cooldown: 8,
    beskrivelse: "En liten grop med rødt vann bak deg.",
  },
  psykonkinese: {
    navn: "Psykonkinese",
    ikon: "🌀",
    varighet: 10,
    cooldown: 14,
    beskrivelse: "Hypnotiser den andre og styr den i 10 sekunder.",
  },
  tid: {
    navn: "Tid",
    ikon: "🕐",
    varighet: 0.6,
    cooldown: 10,
    beskrivelse: "Tiden går tilbake 3 sekunder.",
  },
  blattlyn: {
    navn: "Blått lyn",
    ikon: "⚡",
    varighet: 1.2,
    cooldown: 8,
    beskrivelse: "Du lyser og et blått lyn slår ned foran deg.",
  },
  rask: {
    navn: "Rask",
    ikon: "💨",
    varighet: 60,
    cooldown: 70,
    beskrivelse: "Dobbelt så rask i 1 minutt.",
  },
  gress: {
    navn: "Gress",
    ikon: "🌿",
    varighet: 12,
    cooldown: 8,
    beskrivelse: "En klump av grønt gress fanger det foran deg.",
  },
  bakke: {
    navn: "Bakke",
    ikon: "🪨",
    varighet: 12,
    cooldown: 8,
    beskrivelse: "En haug av jord stenger inne foran deg.",
  },
  mane: {
    navn: "Måne",
    ikon: "🌙",
    varighet: 12,
    cooldown: 14,
    beskrivelse: "Det blir natt og bare spillerne lyser.",
  },
  sove: {
    navn: "Sove",
    ikon: "😴",
    varighet: 4,
    cooldown: 12,
    beskrivelse: "Hopp frem og sov på den foran deg.",
  },
};
