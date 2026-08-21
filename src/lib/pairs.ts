export type Creature = {
  name: string;
  species: string;
  krefter: string[];
  body: string; // main colour (css var-free hex used only inside canvas rendering)
  accent: string;
  shape: "penguin" | "bear" | "bird" | "spider" | "fox" | "wolf" | "parrot" | "cub";
};

export type Pair = {
  id: string;
  tittel: string;
  garnfarge: string;
  bakgrunn: [string, string];
  en: Creature;
  to: Creature;
};

export const PAIRS: Pair[] = [
  {
    id: "pingu-maone",
    tittel: "Pingu & Måone",
    garnfarge: "#1f8f8f",
    bakgrunn: ["#0d1b2a", "#1c3d5a"],
    en: {
      name: "Pingu",
      species: "Pingvin",
      krefter: ["Is", "Snø"],
      body: "#3a3f47",
      accent: "#f7a13b",
      shape: "penguin",
    },
    to: {
      name: "Måone",
      species: "Bjørn",
      krefter: ["Søvn", "Måne"],
      body: "#2b2b30",
      accent: "#2f8fd8",
      shape: "bear",
    },
  },
  {
    id: "hakk-gift",
    tittel: "Hakk & Gift",
    garnfarge: "#b8232a",
    bakgrunn: ["#141c12", "#2c3d22"],
    en: {
      name: "Hakk",
      species: "Hakkespett",
      krefter: ["Tre", "Blomst"],
      body: "#4b5057",
      accent: "#e98b1c",
      shape: "bird",
    },
    to: {
      name: "Gift",
      species: "Edderkopp",
      krefter: ["Gift", "Blod"],
      body: "#4b35c9",
      accent: "#8f1f2a",
      shape: "spider",
    },
  },
  {
    id: "fozyl-wolulv",
    tittel: "Fozyl & Wolulv",
    garnfarge: "#5b2fbf",
    bakgrunn: ["#1a1206", "#3d2a10"],
    en: {
      name: "Fozyl",
      species: "Ildrev",
      krefter: ["Ild", "Fly"],
      body: "#e8761c",
      accent: "#ff3fa4",
      shape: "fox",
    },
    to: {
      name: "Wolulv",
      species: "Gressulv",
      krefter: ["Gress", "Bakke"],
      body: "#2fa32f",
      accent: "#e8d21c",
      shape: "wolf",
    },
  },
  {
    id: "falzima-beary",
    tittel: "Falzima & Beary",
    garnfarge: "#6b3fd4",
    bakgrunn: ["#101426", "#2a2358"],
    en: {
      name: "Falzima",
      species: "Papegøye",
      krefter: ["Psykokinese", "Tid"],
      body: "#eef1f7",
      accent: "#d62a86",
      shape: "parrot",
    },
    to: {
      name: "Beary",
      species: "Lynbjørn",
      krefter: ["Blått lyn", "Raskhet"],
      body: "#dbe8f7",
      accent: "#1fb8d4",
      shape: "cub",
    },
  },
];
