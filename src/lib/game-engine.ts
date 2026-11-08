import { drawCreature } from "./creature-art";
import { PAIRS, type Pair } from "./pairs";
import { POWERS, type PowerId } from "./powers";

type Rect = { x: number; y: number; w: number; h: number };

export type Level = {
  navn: string;
  hint: string;
  bredde: number;
  hoyde: number;
  start: [number, number];
  plattformer: Rect[];
  farer: Rect[];
  garn: [number, number][];
  mal: Rect;
  /** Fiender som går mot dere når de ser dere. */
  fiender?: [number, number][];
};


export const LEVELS: Level[] = [
  {
    navn: "Øvelsesbane",
    hint: "Trygg bane: løp, hopp, prøv ankeret og plukk garn. Ingen farer her.",
    bredde: 2000,
    hoyde: 800,
    start: [140, 560],
    plattformer: [
      { x: 0, y: 680, w: 2000, h: 120 },
      { x: 420, y: 600, w: 160, h: 40 },
      { x: 700, y: 520, w: 160, h: 30 },
      { x: 980, y: 440, w: 160, h: 30 },
      { x: 1300, y: 560, w: 200, h: 40 },
      { x: 1180, y: 300, w: 180, h: 30 },
    ],
    farer: [],
    garn: [
      [500, 560],
      [780, 480],
      [1060, 400],
      [1260, 260],
      [1400, 520],
    ],
    mal: { x: 1800, y: 560, w: 120, h: 120 },
  },
  {
    navn: "1. Snørullen",
    hint: "Hold sammen — tauet drar dere mot hverandre.",
    bredde: 2400,
    hoyde: 900,
    start: [120, 640],

    plattformer: [
      { x: 0, y: 760, w: 560, h: 140 },
      { x: 700, y: 700, w: 300, h: 200 },
      { x: 1120, y: 620, w: 260, h: 280 },
      { x: 1500, y: 720, w: 380, h: 180 },
      { x: 1980, y: 640, w: 420, h: 260 },
      { x: 940, y: 420, w: 180, h: 30 },
      { x: 1640, y: 460, w: 180, h: 30 },
    ],
    farer: [{ x: 560, y: 860, w: 140, h: 40 }],
    garn: [
      [420, 690],
      [1010, 370],
      [1250, 540],
      [1700, 410],
      [2100, 570],
    ],
    mal: { x: 2240, y: 520, w: 120, h: 120 },
    fiender: [
      [880, 660],
      [1700, 680],
    ],

  },
  {
    navn: "2. Nattgryn",
    hint: "Trykk ankerknappen for å feste deg — partneren kan svinge i tauet.",
    bredde: 2600,
    hoyde: 1000,
    start: [110, 700],
    plattformer: [
      { x: 0, y: 820, w: 480, h: 180 },
      { x: 560, y: 800, w: 260, h: 200 },
      { x: 880, y: 700, w: 240, h: 30 },
      { x: 1180, y: 620, w: 240, h: 30 },
      { x: 1460, y: 700, w: 300, h: 300 },
      { x: 1820, y: 620, w: 240, h: 30 },
      { x: 2100, y: 760, w: 500, h: 240 },
      { x: 2180, y: 520, w: 240, h: 30 },
    ],
    farer: [
      { x: 500, y: 970, w: 40, h: 30 },
      { x: 840, y: 970, w: 560, h: 30 },
      { x: 1800, y: 970, w: 260, h: 30 },
    ],
    garn: [
      [680, 720],
      [990, 630],
      [1290, 550],
      [1930, 550],
      [2290, 450],
    ],

    mal: { x: 2440, y: 640, w: 120, h: 120 },
    fiender: [
      [660, 760],
      [1600, 660],
      [2300, 720],
    ],

  },
  {
    navn: "3. Gifttoppen",
    hint: "Samarbeid: begge må stå i garnnøstet på slutten.",
    bredde: 2800,
    hoyde: 1100,
    start: [110, 800],
    plattformer: [
      { x: 0, y: 920, w: 460, h: 180 },
      { x: 540, y: 880, w: 240, h: 30 },
      { x: 840, y: 790, w: 240, h: 30 },
      { x: 1140, y: 700, w: 240, h: 30 },
      { x: 1440, y: 780, w: 260, h: 320 },
      { x: 1760, y: 680, w: 240, h: 30 },
      { x: 2060, y: 590, w: 240, h: 30 },
      { x: 2340, y: 700, w: 240, h: 30 },
      { x: 2500, y: 860, w: 300, h: 240 },
    ],
    farer: [
      { x: 480, y: 1070, w: 40, h: 30 },
      { x: 800, y: 1070, w: 620, h: 30 },
      { x: 1720, y: 1070, w: 760, h: 30 },
    ],
    garn: [
      [650, 810],
      [950, 720],
      [1250, 630],
      [1870, 610],
      [2170, 520],
      [2450, 630],
    ],

    mal: { x: 2600, y: 740, w: 130, h: 120 },
    fiender: [
      [300, 880],
      [1560, 740],
      [2600, 820],
    ],

  },
  {
    navn: "4. Istinden",
    hint: "Glatte små plattformer oppover — bruk ankeret og sving dere opp.",
    bredde: 2600,
    hoyde: 1200,
    start: [110, 1000],
    plattformer: [
      { x: 0, y: 1120, w: 500, h: 80 },
      { x: 600, y: 1040, w: 240, h: 30 },
      { x: 920, y: 950, w: 240, h: 30 },
      { x: 1240, y: 860, w: 240, h: 30 },
      { x: 1560, y: 770, w: 240, h: 30 },
      { x: 1880, y: 680, w: 240, h: 30 },
      { x: 2200, y: 600, w: 400, h: 600 },
      { x: 300, y: 880, w: 180, h: 30 },
      { x: 1500, y: 560, w: 180, h: 30 },
    ],
    farer: [
      { x: 520, y: 1170, w: 1660, h: 30 },
    ],
    garn: [
      [390, 830],
      [720, 990],
      [1040, 900],
      [1360, 810],
      [1680, 720],
      [2000, 630],
      [1590, 510],
    ],
    mal: { x: 2380, y: 480, w: 130, h: 120 },
    fiender: [
      [300, 1080],
      [2300, 560],
    ],
  },
  {
    navn: "5. Månebakken",
    hint: "Lange svinger over vannet — den ene ankrer, den andre svinger.",
    bredde: 3000,
    hoyde: 1000,
    start: [110, 700],
    plattformer: [
      { x: 0, y: 820, w: 460, h: 180 },
      { x: 700, y: 780, w: 220, h: 30 },
      { x: 1120, y: 720, w: 220, h: 30 },
      { x: 1540, y: 780, w: 220, h: 30 },
      { x: 1960, y: 720, w: 220, h: 30 },
      { x: 2380, y: 780, w: 220, h: 30 },
      { x: 2700, y: 820, w: 300, h: 180 },
      { x: 920, y: 520, w: 160, h: 30 },
      { x: 1760, y: 480, w: 160, h: 30 },
    ],
    farer: [
      { x: 460, y: 970, w: 2240, h: 30 },
    ],
    garn: [
      [810, 720],
      [1000, 470],
      [1230, 660],
      [1650, 720],
      [1840, 430],
      [2070, 660],
      [2490, 720],
    ],
    mal: { x: 2820, y: 700, w: 130, h: 120 },
    fiender: [
      [1230, 680],
      [1650, 740],
      [2800, 780],
    ],
  },
  {
    navn: "6. Lynstormen",
    hint: "Den siste prøvelsen: mange fiender og trange passasjer. Bruk kreftene!",
    bredde: 3200,
    hoyde: 1100,
    start: [110, 800],
    plattformer: [
      { x: 0, y: 920, w: 440, h: 180 },
      { x: 520, y: 860, w: 240, h: 30 },
      { x: 840, y: 780, w: 240, h: 30 },
      { x: 1160, y: 860, w: 300, h: 240 },
      { x: 1540, y: 780, w: 240, h: 30 },
      { x: 1860, y: 700, w: 240, h: 30 },
      { x: 2180, y: 780, w: 300, h: 320 },
      { x: 2560, y: 700, w: 240, h: 30 },
      { x: 2880, y: 800, w: 320, h: 300 },
      { x: 1300, y: 560, w: 180, h: 30 },
      { x: 2300, y: 500, w: 180, h: 30 },
    ],
    farer: [
      { x: 460, y: 1070, w: 680, h: 30 },
      { x: 1480, y: 1070, w: 680, h: 30 },
      { x: 2500, y: 1070, w: 360, h: 30 },
    ],
    garn: [
      [640, 800],
      [960, 720],
      [1390, 510],
      [1660, 720],
      [1980, 640],
      [2390, 450],
      [2680, 640],
      [3000, 740],
    ],
    mal: { x: 3020, y: 680, w: 130, h: 120 },
    fiender: [
      [350, 880],
      [1250, 820],
      [1950, 660],
      [2300, 740],
      [2950, 760],
    ],
  },
];

type Player = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  onGround: boolean;
  facing: number;
  anchored: boolean;
  bob: number;
  fly: number;
  fast: number;
  sleep: number;
  hypno: number;
  hypnoBy: 0 | 1;
  glow: number;
  jumpCd: number;
  hist: { t: number; x: number; y: number }[];
};

/** Kraft-effekt i verden (isberg, snøball, brann, lyn …). */
export type Effect = {
  kind: string;
  x: number;
  y: number;
  t: number;
  dur: number;
  owner: 0 | 1;
  vx?: number;
  vy?: number;
  spawn?: number;
};

/** Faste effekter man kan stå på / bli stoppet av. */
function effectRect(e: Effect): Rect | null {
  switch (e.kind) {
    case "is":
      return { x: e.x - 52, y: e.y - 58, w: 104, h: 84 };
    case "tre":
      return { x: e.x - 28, y: e.y - 176, w: 56, h: 202 };
    case "bakke":
      return { x: e.x - 62, y: e.y - 118, w: 124, h: 144 };
    case "gress":
      return { x: e.x - 56, y: e.y - 66, w: 112, h: 92 };
    case "blomst":
      return { x: e.x - 46, y: e.y - 54, w: 92, h: 24 };
    default:
      return null;
  }
}

/** Fiende: en brun vinget skygge som går mot dere. Den kan ikke hoppe. */
type Fiende = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  facing: number;
  levende: boolean;
  bob: number;
  dor: number;
};

const FIENDE_SYN = 620;
const FIENDE_FART = 130;

const G = 1500;
const SPEED = 320;
const JUMP = 640;
const ROPE = 360;

export type Mode = "local" | "host" | "guest";

export type Input = { l: boolean; r: boolean; j: boolean; a: boolean; pw?: PowerId | null };

export type Snapshot = {
  pairId: string;
  lvl: number;
  p: [number, number, number, number, number, number]; // x1,y1,f1,x2,y2,f2
  ank: [boolean, boolean];
  tak: boolean[];
  garn: number;
  fer: boolean;
  msg: string | null;
  fx: [string, number, number, number, number, number][];
  natt: number;
  mod: [number, number, number, number];
  fi: [number, number, number, number][];
};


export type GameState = {
  levelIndex: number;
  garn: number;
  totalGarn: number;
  ferdig: boolean;
  melding: string | null;
};

const NONE: Input = { l: false, r: false, j: false, a: false, pw: null };

export class Game {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private pair: Pair;
  private keys = new Set<string>();
  private raf = 0;
  private last = 0;
  private p1!: Player;
  private p2!: Player;
  private level!: Level;
  private taken!: boolean[];
  private cam = { x: 0, y: 0, z: 1 };
  private t = 0;
  private mode: Mode;
  private remote: Input = { ...NONE };
  private lastSent = "";
  private sendAcc = 0;
  private onSnapshot: ((s: Snapshot) => void) | undefined;
  private onInput: ((i: Input) => void) | undefined;
  public state: GameState;
  private onState: (s: GameState) => void;
  private effects: Effect[] = [];
  private cds: [Record<string, number>, Record<string, number>] = [{}, {}];
  private natt = 0;
  private fiender: Fiende[] = [];


  constructor(
    canvas: HTMLCanvasElement,
    pair: Pair,
    levelIndex: number,
    onState: (s: GameState) => void,
    opts?: {
      mode?: Mode;
      onSnapshot?: (s: Snapshot) => void;
      onInput?: (i: Input) => void;
    },
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.pair = pair;
    this.onState = onState;
    this.mode = opts?.mode ?? "local";
    this.onSnapshot = opts?.onSnapshot;
    this.onInput = opts?.onInput;
    this.state = {
      levelIndex,
      garn: 0,
      totalGarn: LEVELS[levelIndex]!.garn.length,
      ferdig: false,
      melding: null,
    };
    this.loadLevel(levelIndex);
  }

  loadLevel(i: number) {
    this.level = LEVELS[i]!;
    const [sx, sy] = this.level.start;
    this.p1 = mk(sx, sy);
    this.p2 = mk(sx + 90, sy);
    this.taken = this.level.garn.map(() => false);
    this.effects = [];
    this.fiender = (this.level.fiender ?? []).map(([fx, fy]) => ({
      x: fx,
      y: fy,
      vx: 0,
      vy: 0,
      r: 30,
      facing: -1,
      levende: true,
      bob: Math.random() * 6,
      dor: 0,
    }));
    this.natt = 0;

    this.state = {
      levelIndex: i,
      garn: 0,
      totalGarn: this.level.garn.length,
      ferdig: false,
      melding: null,
    };
    this.push();
  }

  private push() {
    this.onState({ ...this.state });
  }

  start() {
    window.addEventListener("keydown", this.kd);
    window.addEventListener("keyup", this.ku);
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener("keydown", this.kd);
    window.removeEventListener("keyup", this.ku);
  }

  private kd = (e: KeyboardEvent) => {
    if (
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Space",
        "KeyW",
        "KeyA",
        "KeyS",
        "KeyD",
      ].includes(e.code)
    )
      e.preventDefault();
    this.keys.add(e.code);
    if (e.code === "KeyR" && this.mode !== "guest") this.loadLevel(this.state.levelIndex);
    const p1keys = ["Digit1", "Digit2", "Digit3"];
    const p2keys = ["Digit8", "Digit9", "Digit0"];
    const i1 = p1keys.indexOf(e.code);
    const i2 = p2keys.indexOf(e.code);
    if (i1 >= 0) {
      const id = this.pair.en.powers[i1];
      if (id && (this.mode === "local" || this.mode === "host")) this.usePower(0, id);
    }
    if (i2 >= 0) {
      const id = this.pair.to.powers[i2];
      if (id) this.usePower(1, id);
    }
  };
  private ku = (e: KeyboardEvent) => this.keys.delete(e.code);

  /** Virtual button support for touch controls. */
  setKey(code: string, down: boolean) {
    if (down) this.keys.add(code);
    else this.keys.delete(code);
  }

  /** Called by the network layer with the other device's input. */
  setRemoteInput(i: Input) {
    if (i.pw) this.castPower(1, i.pw);
    this.remote = { ...i, pw: null };
  }

  /** Kraftknapp trykket. Gjesten sender krafta til verten. */
  usePower(idx: 0 | 1, id: PowerId) {
    if (this.mode === "guest") {
      this.onInput?.({ ...this.localInput("any"), pw: id });
      return;
    }
    this.castPower(idx, id);
  }

  /** Gjenstående ventetid (0–1) for en kraft, til knappene. */
  cooldownLeft(idx: 0 | 1, id: PowerId) {
    const until = this.cds[idx][id] ?? 0;
    const cd = POWERS[id].cooldown;
    return Math.max(0, Math.min(1, (until - this.t) / cd));
  }

  private castPower(idx: 0 | 1, id: PowerId) {
    if (this.state.ferdig) return;
    const p = idx === 0 ? this.p1 : this.p2;
    const other = idx === 0 ? this.p2 : this.p1;
    const cd = this.cds[idx];
    if ((cd[id] ?? 0) > this.t) return;
    const info = POWERS[id];
    cd[id] = this.t + info.cooldown;
    const front = p.x + p.facing * 120;
    const push = (kind: string, x: number, y: number, extra?: Partial<Effect>) =>
      this.effects.push({ kind, x, y, t: 0, dur: info.varighet, owner: idx, ...extra });
    const foran = other.x - p.x;
    const iVeien =
      Math.sign(foran || p.facing) === p.facing &&
      Math.abs(foran) < 260 &&
      Math.abs(other.y - p.y) < 160;

    switch (id) {
      case "is":
        push("is", front, p.y + 24);
        break;
      case "sno":
        push("sno", p.x, p.y, { spawn: 0 });
        break;
      case "ild":
        push("ild", front, p.y + 26);
        break;
      case "fly":
        p.fly = this.t + info.varighet;
        push("fly", p.x, p.y);
        break;
      case "blomst":
        push("blomst", front, p.y - 30);
        break;
      case "tre":
        push("tre", front, p.y + 26);
        break;
      case "gift":
        push("gift", front, p.y);
        if (iVeien) other.sleep = Math.max(other.sleep, this.t + 2.5);
        break;
      case "blod":
        push("blod", p.x - p.facing * 100, p.y + 26);
        break;
      case "psykonkinese":
        other.hypno = this.t + info.varighet;
        other.hypnoBy = idx;
        push("psykonkinese", other.x, other.y);
        break;
      case "tid":
        this.rewind(3);
        push("tid", p.x, p.y);
        break;
      case "blattlyn":
        p.glow = this.t + info.varighet;
        push("blattlyn", front, p.y);
        if (iVeien) other.sleep = Math.max(other.sleep, this.t + 1.2);
        break;
      case "rask":
        p.fast = this.t + info.varighet;
        push("rask", p.x, p.y);
        break;
      case "gress":
        push("gress", front, p.y + 26);
        break;
      case "bakke":
        push("bakke", front, p.y + 26);
        break;
      case "mane":
        this.natt = this.t + info.varighet;
        push("mane", p.x, p.y);
        break;
      case "sove":
        p.vx = p.facing * 300;
        p.vy = -320;
        push("sove", front, p.y);
        if (iVeien) other.sleep = Math.max(other.sleep, this.t + info.varighet);
        break;
    }
  }

  /** Spoler tiden tilbake for begge figurene. */
  private rewind(sek: number) {
    for (const p of [this.p1, this.p2]) {
      const mål = this.t - sek;
      const h = p.hist.find((e) => e.t >= mål) ?? p.hist[0];
      if (h) {
        p.x = h.x;
        p.y = h.y;
      }
      p.vx = 0;
      p.vy = 0;
      p.sleep = 0;
    }
  }

  private tickEffects(dt: number) {
    for (const e of this.effects) {
      e.t += dt;
      if (e.kind === "snoball") {
        e.vy = (e.vy ?? 0) + G * 0.35 * dt;
        e.x += (e.vx ?? 0) * dt;
        e.y += (e.vy ?? 0) * dt;
      }
      if (e.kind === "sno") {
        const owner = e.owner === 0 ? this.p1 : this.p2;
        e.spawn = (e.spawn ?? 0) + dt;
        if (e.spawn > 0.11) {
          e.spawn = 0;
          this.effects.push({
            kind: "snoball",
            x: owner.x + owner.facing * 30,
            y: owner.y - 6 + (Math.random() - 0.5) * 16,
            t: 0,
            dur: 2.2,
            owner: e.owner,
            vx: owner.facing * (520 + Math.random() * 120),
            vy: -80 - Math.random() * 60,
          });
        }
      }
    }
    this.effects = this.effects.filter((e) => e.t < e.dur);
  }

  /** Called by the network layer on the guest with the host's snapshot. */
  applySnapshot(s: Snapshot) {
    if (s.lvl !== this.state.levelIndex) this.loadLevel(s.lvl);
    const found = PAIRS.find((p) => p.id === s.pairId);
    if (found) this.pair = found;
    this.p1.x = s.p[0];
    this.p1.y = s.p[1];
    this.p1.facing = s.p[2];
    this.p2.x = s.p[3];
    this.p2.y = s.p[4];
    this.p2.facing = s.p[5];
    this.p1.anchored = s.ank[0];
    this.p2.anchored = s.ank[1];
    this.taken = s.tak;
    this.effects = (s.fx ?? []).map((f) => ({
      kind: f[0],
      x: f[1],
      y: f[2],
      t: f[3],
      dur: f[4],
      owner: f[5] as 0 | 1,
    }));
    this.natt = this.t + (s.natt ?? 0);
    if (s.fi) {
      this.fiender = s.fi.map((f, i) => ({
        x: f[0],
        y: f[1],
        vx: 0,
        vy: 0,
        r: 30,
        facing: f[2] || -1,
        levende: f[3] === 1,
        bob: this.fiender[i]?.bob ?? 0,
        dor: 0,
      }));
    }

    if (s.mod) {
      this.p1.fly = this.t + s.mod[0];
      this.p1.sleep = this.t + s.mod[1];
      this.p2.fly = this.t + s.mod[2];
      this.p2.sleep = this.t + s.mod[3];
    }
    if (
      this.state.garn !== s.garn ||
      this.state.ferdig !== s.fer ||
      this.state.melding !== s.msg
    ) {
      this.state = { ...this.state, garn: s.garn, ferdig: s.fer, melding: s.msg };
      this.push();
    }
  }

  private localInput(set: "wasd" | "arrows" | "any"): Input {
    const k = this.keys;
    const w = {
      l: k.has("KeyA"),
      r: k.has("KeyD"),
      j: k.has("KeyW") || k.has("Space"),
      a: k.has("KeyS"),
    };
    const ar = {
      l: k.has("ArrowLeft"),
      r: k.has("ArrowRight"),
      j: k.has("ArrowUp"),
      a: k.has("ArrowDown"),
    };
    if (set === "wasd") return w;
    if (set === "arrows") return ar;
    return { l: w.l || ar.l, r: w.r || ar.r, j: w.j || ar.j, a: w.a || ar.a };
  }

  private loop = (now: number) => {
    const dt = Math.min(0.032, (now - this.last) / 1000);
    this.last = now;
    this.t += dt;
    if (this.mode === "guest") this.guestTick(dt);
    else this.update(dt);
    this.updateCam(dt);
    this.render();
    this.raf = requestAnimationFrame(this.loop);
  };

  private guestTick(dt: number) {
    const i = this.localInput("any");
    const key = `${+i.l}${+i.r}${+i.j}${+i.a}`;
    this.sendAcc += dt;
    if (key !== this.lastSent || this.sendAcc > 0.5) {
      this.lastSent = key;
      this.sendAcc = 0;
      this.onInput?.(i);
    }
    for (const p of [this.p1, this.p2]) p.bob += dt * 5;
  }

  private control(p: Player, i: Input, dt: number) {
    if (p.sleep > this.t) {
      p.vx *= 0.86;
      p.anchored = false;
      p.bob += dt * 2;
      return;
    }
    p.anchored = i.a && p.onGround;
    if (p.anchored) {
      p.vx = 0;
      return;
    }
    const target = (i.r ? 1 : 0) - (i.l ? 1 : 0);
    const speed = p.fast > this.t ? SPEED * 2 : SPEED;
    p.vx += (target * speed - p.vx) * Math.min(1, dt * 12);
    if (target !== 0) p.facing = target;
    const kanFly = p.fly > this.t && p.jumpCd < this.t;
    if (i.j && (p.onGround || kanFly)) {
      p.vy = p.onGround ? -JUMP : -JUMP * 0.72;
      p.onGround = false;
      p.jumpCd = this.t + 0.26;
    }
    p.bob += dt * (4 + Math.abs(p.vx) * 0.02);
  }

  private update(dt: number) {
    if (!this.state.ferdig) {
      const i1 = this.mode === "local" ? this.localInput("wasd") : this.localInput("any");
      const i2 = this.mode === "local" ? this.localInput("arrows") : this.remote;
      const in1 = this.p1.hypno > this.t && this.p1.hypnoBy === 1 ? i2 : i1;
      const in2 = this.p2.hypno > this.t && this.p2.hypnoBy === 0 ? i1 : i2;
      this.control(this.p1, in1, dt);
      this.control(this.p2, in2, dt);
      this.tickEffects(dt);
      for (const p of [this.p1, this.p2]) {
        p.hist.push({ t: this.t, x: p.x, y: p.y });
        if (p.hist.length > 260) p.hist.shift();
      }

      for (const p of [this.p1, this.p2]) {
        if (p.anchored) {
          p.vy = 0;
          continue;
        }
        p.vy += (p.fly > this.t ? G * 0.3 : G) * dt;
        if (p.fly > this.t) p.vy = Math.min(p.vy, 240);
        this.move(p, dt);
      }

      this.rope(this.p1, this.p2, dt);
      this.rope(this.p2, this.p1, dt);
      this.pickups();
      this.tickFiender(dt);
      this.hazards();

      const m = this.level.mal;
      if (hit(this.p1, m) && hit(this.p2, m)) {
        this.state.ferdig = true;
        this.state.melding = null;
        this.push();
      }
    }
    if (this.mode === "host") {
      this.sendAcc += dt;
      if (this.sendAcc > 1 / 25) {
        this.sendAcc = 0;
        this.onSnapshot?.(this.snapshot());
      }
    }
  }

  snapshot(): Snapshot {
    return {
      pairId: this.pair.id,
      lvl: this.state.levelIndex,
      p: [
        Math.round(this.p1.x),
        Math.round(this.p1.y),
        this.p1.facing,
        Math.round(this.p2.x),
        Math.round(this.p2.y),
        this.p2.facing,
      ],
      ank: [this.p1.anchored, this.p2.anchored],
      tak: this.taken,
      garn: this.state.garn,
      fer: this.state.ferdig,
      msg: this.state.melding,
      fx: this.effects.map((e) => [
        e.kind,
        Math.round(e.x),
        Math.round(e.y),
        +e.t.toFixed(2),
        e.dur,
        e.owner,
      ]),
      natt: Math.max(0, this.natt - this.t),
      mod: [
        Math.max(0, this.p1.fly - this.t) + Math.max(0, this.p1.glow - this.t) * 0,
        Math.max(0, this.p1.sleep - this.t),
        Math.max(0, this.p2.fly - this.t),
        Math.max(0, this.p2.sleep - this.t),
      ],
      fi: this.fiender.map((f) => [
        Math.round(f.x),
        Math.round(f.y),
        f.facing,
        f.levende ? 1 : 0,
      ]),
    };
  }

  private pickups() {
    this.level.garn.forEach(([gx, gy], i) => {
      if (this.taken[i]) return;
      for (const p of [this.p1, this.p2]) {
        if (Math.hypot(p.x - gx!, p.y - gy!) < p.r + 22) {
          this.taken[i] = true;
          this.state.garn++;
          this.push();
        }
      }
    });
  }

  /** Fiendene: går mot dere når de ser dere, kan ikke hoppe, og dør av visse krefter. */
  private tickFiender(dt: number) {
    if (!this.fiender.length) return;
    const solids = this.solids();
    const maoneIdx = this.pair.en.name === "Måone" ? 0 : this.pair.to.name === "Måone" ? 1 : -1;

    for (const f of this.fiender) {
      if (!f.levende) {
        f.dor += dt;
        continue;
      }
      f.bob += dt * 6;

      // Ser den en spiller? Da går den mot den.
      let mål: Player | null = null;
      let best = FIENDE_SYN;
      for (const p of [this.p1, this.p2]) {
        const d = Math.abs(p.x - f.x);
        if (d < best && Math.abs(p.y - f.y) < 220) {
          best = d;
          mål = p;
        }
      }
      if (mål) {
        f.facing = Math.sign(mål.x - f.x) || f.facing;
        f.vx = f.facing * FIENDE_FART;
      } else {
        f.vx *= 0.88;
      }

      // Vannrett: stopper mot vegger og ved kanten (den kan ikke hoppe).
      if (Math.abs(f.vx) > 1) {
        const nx = f.x + f.vx * dt;
        const framme = nx + Math.sign(f.vx) * f.r;
        const blokk = solids.some((r) => boks(nx, f.y, f.r, r));
        const bakke = solids.some(
          (r) => framme > r.x && framme < r.x + r.w && f.y + f.r + 10 > r.y && f.y < r.y + r.h,
        );
        if (blokk || !bakke) f.vx = 0;
        else f.x = nx;
      }

      // Loddrett: tyngdekraft, men aldri hopp.
      f.vy += G * dt;
      f.y += f.vy * dt;
      for (const r of solids) {
        if (!boks(f.x, f.y, f.r, r)) continue;
        if (f.vy > 0) f.y = r.y - f.r;
        else f.y = r.y + r.h + f.r;
        f.vy = 0;
      }
      if (f.y > this.level.hoyde + 300) f.levende = false;

      // Dør av: blått lyn, ild, snøball, gift — eller Måone som hopper på den.
      for (const e of this.effects) {
        if (e.kind === "blattlyn" && Math.abs(e.x - f.x) < 70 && Math.abs(e.y - f.y) < 420) {
          this.drepFiende(f);
        } else if (
          e.kind === "ild" &&
          Math.abs(e.x - f.x) < 100 &&
          f.y > e.y - 90 &&
          f.y < e.y + 40
        ) {
          this.drepFiende(f);
        } else if (e.kind === "snoball" && Math.hypot(e.x - f.x, e.y - f.y) < f.r + 12) {
          this.drepFiende(f);
        } else if (e.kind === "gift" && Math.abs(e.x - f.x) < 110 && Math.abs(e.y - f.y) < 80) {
          this.drepFiende(f);
        }
      }
      if (!f.levende) continue;

      // Kontakt med spillerne.
      const spillere: [Player, number][] = [
        [this.p1, 0],
        [this.p2, 1],
      ];
      for (const [p, i] of spillere) {
        if (Math.hypot(p.x - f.x, p.y - f.y) > p.r + f.r) continue;
        if (i === maoneIdx && p.vy > 60 && p.y < f.y - 8) {
          this.drepFiende(f);
          p.vy = -JUMP * 0.7;
          break;
        }
        return this.respawn("Fienden tok dere! Prøv igjen.");
      }
    }
    this.fiender = this.fiender.filter((f) => f.levende || f.dor < 0.7);
  }

  private drepFiende(f: Fiende) {
    if (!f.levende) return;
    f.levende = false;
    f.dor = 0;
    f.vx = 0;
  }


  private respawn(msg: string) {
    const [sx, sy] = this.level.start;
    this.p1 = mk(sx, sy);
    this.p2 = mk(sx + 90, sy);
    this.fiender = (this.level.fiender ?? []).map(([fx, fy]) => ({
      x: fx,
      y: fy,
      vx: 0,
      vy: 0,
      r: 30,
      facing: -1,
      levende: true,
      bob: Math.random() * 6,
      dor: 0,
    }));
    this.state.melding = msg;
    this.push();
  }


  private hazards() {
    for (const f of this.level.farer) {
      for (const p of [this.p1, this.p2]) {
        if (hit(p, f)) return this.respawn("Uff! Prøv igjen.");
      }
    }
    for (const p of [this.p1, this.p2]) {
      if (p.y > this.level.hoyde + 200) return this.respawn("Falt ned! Prøv igjen.");
    }
  }

  private updateCam(dt: number) {
    const mx = (this.p1.x + this.p2.x) / 2;
    const my = (this.p1.y + this.p2.y) / 2;
    const spread = Math.max(Math.abs(this.p1.x - this.p2.x), Math.abs(this.p1.y - this.p2.y));
    const targetZ = Math.min(1.15, Math.max(0.5, 620 / (spread + 420)));
    this.cam.z += (targetZ - this.cam.z) * Math.min(1, dt * 3);
    this.cam.x += (mx - this.cam.x) * Math.min(1, dt * 6);
    this.cam.y += (my - this.cam.y) * Math.min(1, dt * 6);
  }

  private solids(): Rect[] {
    const extra: Rect[] = [];
    for (const e of this.effects) {
      const r = effectRect(e);
      if (r) extra.push(r);
    }
    return extra.length ? [...this.level.plattformer, ...extra] : this.level.plattformer;
  }

  private move(p: Player, dt: number) {
    const solids = this.solids();
    p.x += p.vx * dt;
    for (const pl of solids) {
      if (!hit(p, pl)) continue;
      if (p.vx > 0) p.x = pl.x - p.r;
      else if (p.vx < 0) p.x = pl.x + pl.w + p.r;
      p.vx = 0;
    }
    p.y += p.vy * dt;
    p.onGround = false;
    for (const pl of solids) {
      if (!hit(p, pl)) continue;
      if (p.vy > 0) {
        p.y = pl.y - p.r;
        p.onGround = true;
      } else {
        p.y = pl.y + pl.h + p.r;
      }
      p.vy = 0;
    }
    if (p.x < p.r) {
      p.x = p.r;
      p.vx = 0;
    }
    if (p.x > this.level.bredde - p.r) {
      p.x = this.level.bredde - p.r;
      p.vx = 0;
    }
  }

  /** Tauet: drar `p` mot `other` når det strekkes. Anker holder den andre i pendel. */
  private rope(p: Player, other: Player, dt: number) {
    const dx = other.x - p.x;
    const dy = other.y - p.y;
    const d = Math.hypot(dx, dy) || 1;
    if (d <= ROPE) return;
    const over = d - ROPE;
    const nx = dx / d;
    const ny = dy / d;
    const share = other.anchored ? 1 : 0.5;
    p.x += nx * over * share;
    p.y += ny * over * share;
    const along = p.vx * nx + p.vy * ny;
    if (along < 0) {
      p.vx -= nx * along;
      p.vy -= ny * along;
    }
    p.vx += nx * over * 4 * dt * 60 * 0.15;
    p.vy += ny * over * 4 * dt * 60 * 0.15;
  }

  private render() {
    const ctx = this.ctx;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = this.canvas.clientWidth;
    const H = this.canvas.clientHeight;
    if (this.canvas.width !== W * dpr || this.canvas.height !== H * dpr) {
      this.canvas.width = W * dpr;
      this.canvas.height = H * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, this.pair.bakgrunn[0]);
    g.addColorStop(1, this.pair.bakgrunn[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(255,255,255,0.25)";
    for (let i = 0; i < 60; i++) {
      const sx = (i * 137.5) % W;
      const sy = ((i * 71.3) % H) * 0.7;
      const s = 1 + ((i * 13) % 3) * 0.5;
      ctx.fillRect(sx, sy + Math.sin(this.t * 0.4 + i) * 3, s, s);
    }

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(this.cam.z, this.cam.z);
    ctx.translate(-this.cam.x, -this.cam.y);

    for (const pl of this.level.plattformer) {
      ctx.fillStyle = "rgba(255,255,255,0.10)";
      roundRect(ctx, pl.x - 6, pl.y - 6, pl.w + 12, pl.h + 12, 14);
      ctx.fill();
      ctx.fillStyle = "rgba(12,14,20,0.92)";
      roundRect(ctx, pl.x, pl.y, pl.w, pl.h, 10);
      ctx.fill();
      ctx.fillStyle = this.pair.garnfarge;
      roundRect(ctx, pl.x, pl.y, pl.w, 8, 4);
      ctx.fill();
    }

    for (const f of this.level.farer) {
      ctx.fillStyle = "rgba(200,40,60,0.55)";
      ctx.fillRect(f.x, f.y, f.w, f.h);
      ctx.strokeStyle = "rgba(255,120,140,0.8)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = f.x; x < f.x + f.w; x += 20) {
        ctx.lineTo(x, f.y + Math.sin(this.t * 3 + x * 0.05) * 5);
      }
      ctx.stroke();
    }

    const m = this.level.mal;
    ctx.save();
    ctx.globalAlpha = 0.55 + Math.sin(this.t * 2) * 0.15;
    ctx.fillStyle = this.pair.garnfarge;
    ctx.beginPath();
    ctx.ellipse(m.x + m.w / 2, m.y + m.h / 2, m.w * 0.55, m.h * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(
        m.x + m.w / 2,
        m.y + m.h / 2,
        m.w * 0.5,
        m.h * (0.2 + i * 0.07),
        (i * Math.PI) / 5,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }

    this.level.garn.forEach(([gx, gy], i) => {
      if (this.taken[i]) return;
      const yy = gy! + Math.sin(this.t * 2 + i) * 6;
      ctx.beginPath();
      ctx.ellipse(gx!, yy, 16, 16, 0, 0, Math.PI * 2);
      ctx.fillStyle = this.pair.garnfarge;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    this.drawFiender();
    this.drawEffects();

    this.drawRope();
    drawCreature(ctx, this.pair.en, this.p1.x, this.p1.y, this.p1.r, this.p1.facing, this.p1.bob);
    drawCreature(ctx, this.pair.to, this.p2.x, this.p2.y, this.p2.r, this.p2.facing, this.p2.bob);

    const mine = this.mode === "guest" ? 2 : this.mode === "host" ? 1 : 0;
    let idx = 1;
    for (const [p, name] of [
      [this.p1, this.pair.en.name],
      [this.p2, this.pair.to.name],
    ] as const) {
      ctx.font = "600 18px 'Patrick Hand', system-ui";
      ctx.textAlign = "center";
      ctx.fillStyle = idx === mine ? "#ffd479" : "rgba(255,255,255,0.9)";
      const tag = idx === mine ? " (du)" : "";
      ctx.fillText(name + tag + (p.anchored ? " ⚓" : ""), p.x, p.y - p.r - 18);
      if (idx === mine) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + 12, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,212,121,0.6)";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      idx++;
    }

    ctx.restore();
    this.drawNight(W, H);
  }

  /** Den brune vingeskyggen fra tegningen. */
  private drawFiender() {
    const ctx = this.ctx;
    for (const f of this.fiender) {
      const dø = !f.levende;
      const liv = dø ? Math.max(0, 1 - f.dor / 0.7) : 1;
      const flakse = Math.sin(f.bob) * 0.18;
      ctx.save();
      ctx.globalAlpha = liv;
      ctx.translate(f.x, f.y + (dø ? f.dor * 60 : 0));
      ctx.scale(f.facing < 0 ? -1 : 1, dø ? -1 : 1);
      ctx.rotate(dø ? f.dor * 1.6 : 0);

      // bein
      ctx.strokeStyle = "#3a2a20";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-12, 6);
      ctx.lineTo(-12, 34);
      ctx.moveTo(12, 6);
      ctx.lineTo(12, 34);
      ctx.stroke();

      // vinger (brede, spisse — som på tegningen)
      ctx.fillStyle = "#7b3a26";
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(-62, -6 + flakse * 40);
      ctx.quadraticCurveTo(-34, 14, -6, 8);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(62, -6 + flakse * 40);
      ctx.quadraticCurveTo(34, 14, 6, 8);
      ctx.closePath();
      ctx.fill();

      // kropp
      ctx.fillStyle = "#5e2c1c";
      ctx.beginPath();
      ctx.ellipse(0, -6, 17, 26, 0, 0, Math.PI * 2);
      ctx.fill();

      // blå topp
      ctx.fillStyle = "#8fc9e8";
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.quadraticCurveTo(9, -22, 0, -18);
      ctx.quadraticCurveTo(-9, -22, 0, -34);
      ctx.fill();

      // gule øyne
      for (const ox of [-9, 9]) {
        ctx.fillStyle = "#f5d02a";
        ctx.beginPath();
        ctx.ellipse(ox, -18, 5, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#e2611a";
        ctx.beginPath();
        ctx.ellipse(ox, -18, 2.4, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // munn
      ctx.strokeStyle = "#2a1a12";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -6, 12, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawEffects() {

    const ctx = this.ctx;
    for (const e of this.effects) {
      const liv = 1 - e.t / e.dur;
      const puls = 0.7 + Math.sin(this.t * 6 + e.x) * 0.15;
      ctx.save();
      switch (e.kind) {
        case "is": {
          const r = effectRect(e)!;
          ctx.fillStyle = "rgba(150,225,255,0.85)";
          roundRect(ctx, r.x, r.y, r.w, r.h, 16);
          ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.6)";
          roundRect(ctx, r.x + 10, r.y + 8, r.w * 0.4, 14, 7);
          ctx.fill();
          break;
        }
        case "snoball":
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.beginPath();
          ctx.arc(e.x, e.y, 9, 0, Math.PI * 2);
          ctx.fill();
          break;
        case "ild": {
          for (let i = 0; i < 14; i++) {
            const fx = e.x + (i - 7) * 12;
            const h = 40 + Math.sin(this.t * 9 + i) * 26;
            ctx.fillStyle = i % 2 ? "rgba(255,140,20,0.85)" : "rgba(255,220,80,0.8)";
            ctx.beginPath();
            ctx.moveTo(fx - 9, e.y);
            ctx.quadraticCurveTo(fx, e.y - h, fx + 9, e.y);
            ctx.fill();
          }
          break;
        }
        case "tre": {
          const r = effectRect(e)!;
          ctx.fillStyle = "#6b4326";
          roundRect(ctx, r.x, r.y + 60, r.w, r.h - 60, 10);
          ctx.fill();
          ctx.fillStyle = "#2f8f3f";
          ctx.beginPath();
          ctx.ellipse(e.x, r.y + 40, 78, 60, 0, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
        case "blomst": {
          const r = effectRect(e)!;
          ctx.strokeStyle = "#2f8f3f";
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(e.x, r.y + 90);
          ctx.lineTo(e.x, r.y);
          ctx.stroke();
          for (let i = 0; i < 6; i++) {
            ctx.fillStyle = "#ff7ab8";
            ctx.beginPath();
            const a = (i / 6) * Math.PI * 2;
            ctx.ellipse(e.x + Math.cos(a) * 32, r.y + Math.sin(a) * 16, 20, 13, a, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = "#ffd36b";
          roundRect(ctx, r.x, r.y - 2, r.w, r.h, 10);
          ctx.fill();
          break;
        }
        case "gress": {
          const r = effectRect(e)!;
          ctx.fillStyle = "rgba(60,180,70,0.9)";
          roundRect(ctx, r.x, r.y, r.w, r.h, 22);
          ctx.fill();
          ctx.strokeStyle = "rgba(180,255,180,0.8)";
          ctx.lineWidth = 4;
          for (let i = 0; i < 8; i++) {
            const gx = r.x + 10 + i * 13;
            ctx.beginPath();
            ctx.moveTo(gx, r.y + r.h);
            ctx.quadraticCurveTo(gx + 8, r.y + 20, gx + Math.sin(this.t * 3 + i) * 10, r.y - 12);
            ctx.stroke();
          }
          break;
        }
        case "bakke": {
          const r = effectRect(e)!;
          ctx.fillStyle = "#6b4a2a";
          roundRect(ctx, r.x, r.y, r.w, r.h, 18);
          ctx.fill();
          ctx.fillStyle = "#8a6238";
          roundRect(ctx, r.x + 8, r.y + 8, r.w - 16, 18, 9);
          ctx.fill();
          break;
        }
        case "gift": {
          ctx.globalAlpha = 0.55 * liv + 0.2;
          ctx.fillStyle = "#63d16b";
          for (let i = 0; i < 7; i++) {
            ctx.beginPath();
            ctx.arc(
              e.x + (i - 3) * 26,
              e.y + Math.sin(this.t * 3 + i) * 14,
              26 + (i % 3) * 6,
              0,
              Math.PI * 2,
            );
            ctx.fill();
          }
          break;
        }
        case "blod":
          ctx.fillStyle = "rgba(160,20,35,0.85)";
          ctx.beginPath();
          ctx.ellipse(e.x, e.y + 10, 60, 16, 0, 0, Math.PI * 2);
          ctx.fill();
          break;
        case "blattlyn": {
          ctx.globalAlpha = Math.max(0, liv);
          ctx.strokeStyle = "#7fd8ff";
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(e.x, e.y - 400);
          for (let i = 1; i <= 8; i++) {
            ctx.lineTo(e.x + (i % 2 ? 22 : -22), e.y - 400 + i * 50);
          }
          ctx.stroke();
          break;
        }
        case "psykonkinese": {
          ctx.globalAlpha = 0.5;
          ctx.strokeStyle = "#d64ecf";
          ctx.lineWidth = 5;
          const target = e.owner === 0 ? this.p2 : this.p1;
          for (let i = 1; i < 4; i++) {
            ctx.beginPath();
            ctx.arc(target.x, target.y, 20 * i + ((this.t * 40) % 20), 0, Math.PI * 2);
            ctx.stroke();
          }
          break;
        }
        case "tid": {
          ctx.globalAlpha = Math.max(0, liv);
          ctx.strokeStyle = "#ffd36b";
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(e.x, e.y, 60, 0, Math.PI * 1.6);
          ctx.stroke();
          break;
        }
        case "sove": {
          ctx.globalAlpha = Math.max(0, liv);
          ctx.fillStyle = "rgba(255,255,255,0.9)";
          ctx.font = "700 28px 'Patrick Hand', system-ui";
          ctx.fillText("Z z z", e.x - 20, e.y - 50 - e.t * 20);
          break;
        }
        case "fly":
        case "rask":
        case "mane": {
          const owner = e.owner === 0 ? this.p1 : this.p2;
          ctx.globalAlpha = 0.35 * liv;
          ctx.strokeStyle = e.kind === "rask" ? "#ffd36b" : "#9fd8ff";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(owner.x, owner.y, 40 * puls, 0, Math.PI * 2);
          ctx.stroke();
          break;
        }
      }
      ctx.restore();
    }
  }

  /** Natt: mørk skjerm der bare figurene lyser. */
  private drawNight(W: number, H: number) {
    if (this.natt <= this.t) return;
    const ctx = this.ctx;
    const igjen = this.natt - this.t;
    const alpha = 0.82 * Math.min(1, igjen);
    ctx.save();
    ctx.fillStyle = `rgba(3,5,14,${alpha})`;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "destination-out";
    for (const p of [this.p1, this.p2]) {
      const sx = (p.x - this.cam.x) * this.cam.z + W / 2;
      const sy = (p.y - this.cam.y) * this.cam.z + H / 2;
      const r = 150 * this.cam.z;
      const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawRope() {
    const ctx = this.ctx;
    const a = this.p1;
    const b = this.p2;
    const mx = (a.x + b.x) / 2;
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    const sag = Math.max(0, ROPE - d) * 0.45;
    const my = (a.y + b.y) / 2 + sag;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(0,0,0,0.4)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(mx, my, b.x, b.y);
    ctx.stroke();
    ctx.strokeStyle = this.pair.garnfarge;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(mx, my, b.x, b.y);
    ctx.stroke();
  }
}

function mk(x: number, y: number): Player {
  return {
    x,
    y,
    vx: 0,
    vy: 0,
    r: 26,
    onGround: false,
    facing: 1,
    anchored: false,
    bob: 0,
    fly: 0,
    fast: 0,
    sleep: 0,
    hypno: 0,
    hypnoBy: 0,
    glow: 0,
    jumpCd: 0,
    hist: [],
  };
}

/** Sirkel/boks-treff for fiender. */
function boks(x: number, y: number, r: number, b: Rect) {
  return x + r > b.x && x - r < b.x + b.w && y + r > b.y && y - r < b.y + b.h;
}

function hit(p: Player, r: Rect) {

  return p.x + p.r > r.x && p.x - p.r < r.x + r.w && p.y + p.r > r.y && p.y - p.r < r.y + r.h;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
