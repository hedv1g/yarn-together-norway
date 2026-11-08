import { useCallback, useEffect, useRef, useState } from "react";
import { Game, LEVELS, type GameState, type Mode } from "@/lib/game-engine";
import { Nett, lagRomkode } from "@/lib/net";
import { PAIRS, type Creature, type Pair } from "@/lib/pairs";
import { POWERS, type PowerId } from "@/lib/powers";

type Skjerm = "meny" | "lobby" | "spill";

export default function GarnSpill() {
  const [skjerm, setSkjerm] = useState<Skjerm>("meny");
  const [mode, setMode] = useState<Mode>("local");
  const [kode, setKode] = useState("");
  const [pair, setPair] = useState<Pair>(PAIRS[0]!);
  const [nivaa, setNivaa] = useState(0);
  const [tilkoblet, setTilkoblet] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameRef = useRef<Game | null>(null);
  const nettRef = useRef<Nett | null>(null);
  const [state, setState] = useState<GameState | null>(null);

  // Sanntidskanal for spill på to enheter
  useEffect(() => {
    if (mode === "local" || !kode || skjerm === "meny") return;
    const rolle = mode === "host" ? "vert" : "gjest";
    const nett = new Nett(kode, rolle, {
      onStatus: setTilkoblet,
      onInput: (i) => gameRef.current?.setRemoteInput(i),
      onSnapshot: (s) => gameRef.current?.applySnapshot(s),
      onHello: () => {
        const g = gameRef.current;
        if (g) nett.sendSnapshot(g.snapshot());
      },
    });
    nettRef.current = nett;
    return () => {
      nett.lukk();
      nettRef.current = null;
      setTilkoblet(false);
    };
  }, [mode, kode, skjerm]);

  useEffect(() => {
    if (skjerm !== "spill" || !canvasRef.current) return;
    const g = new Game(canvasRef.current, pair, nivaa, setState, {
      mode,
      onSnapshot: (s) => nettRef.current?.sendSnapshot(s),
      onInput: (i) => nettRef.current?.sendInput(i),
    });
    gameRef.current = g;
    g.start();
    return () => {
      g.stop();
      gameRef.current = null;
    };
  }, [skjerm, pair, nivaa, mode]);

  const touch = useCallback((code: string) => {
    return {
      onPointerDown: (e: React.PointerEvent) => {
        e.preventDefault();
        gameRef.current?.setKey(code, true);
      },
      onPointerUp: () => gameRef.current?.setKey(code, false),
      onPointerLeave: () => gameRef.current?.setKey(code, false),
      onPointerCancel: () => gameRef.current?.setKey(code, false),
    };
  }, []);

  const tilMeny = () => {
    setSkjerm("meny");
    setMode("local");
    setKode("");
    setNivaa(0);
  };

  if (skjerm === "meny") {
    return (
      <Meny
        pair={pair}
        setPair={setPair}
        startLokalt={(i = 0) => {
          setMode("local");
          setKode("");
          setNivaa(i);
          setSkjerm("spill");
        }}
        lagRom={() => {
          setMode("host");
          setKode(lagRomkode());
          setSkjerm("lobby");
        }}
        blimed={(k) => {
          setMode("guest");
          setKode(k.toUpperCase());
          setSkjerm("lobby");
        }}
      />
    );
  }

  if (skjerm === "lobby") {
    return (
      <Lobby
        mode={mode}
        kode={kode}
        pair={pair}
        tilkoblet={tilkoblet}
        start={() => setSkjerm("spill")}
        tilbake={tilMeny}
      />
    );
  }

  const level = LEVELS[nivaa]!;
  const enPad = mode !== "local";

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
        <div className="rounded-2xl bg-card/80 px-4 py-2 backdrop-blur">
          <p className="font-display text-lg leading-none text-foreground">{level.navn}</p>
          <p className="mt-1 text-xs text-muted-foreground">{level.hint}</p>
        </div>
        <div className="rounded-2xl bg-card/80 px-4 py-2 text-right backdrop-blur">
          <p className="font-display text-lg leading-none text-foreground">
            Garn {state?.garn ?? 0}/{state?.totalGarn ?? level.garn.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {enPad ? `Rom ${kode} · ${tilkoblet ? "tilkoblet" : "venter…"}` : "R = start på nytt"}
          </p>
        </div>
      </div>

      {state?.melding && !state.ferdig && (
        <p className="pointer-events-none absolute inset-x-0 top-28 text-center font-display text-2xl text-accent">
          {state.melding}
        </p>
      )}

      {state?.ferdig && (
        <div className="absolute inset-0 grid place-items-center bg-background/80 p-6 backdrop-blur">
          <div className="w-full max-w-sm rounded-3xl bg-card p-6 text-center">
            <h2 className="font-display text-3xl text-foreground">Nivå fullført!</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {pair.en.name} og {pair.to.name} samlet {state.garn} av {state.totalGarn} garnnøster.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              {mode === "guest" ? (
                <p className="text-sm text-muted-foreground">
                  Venter på at verten velger neste nivå…
                </p>
              ) : nivaa < LEVELS.length - 1 ? (
                <button className="btn-garn" onClick={() => setNivaa(nivaa + 1)}>
                  Neste nivå
                </button>
              ) : (
                <p className="font-display text-xl text-accent">Dere klarte hele reisen!</p>
              )}
              <button className="btn-lin" onClick={tilMeny}>
                Til menyen
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 select-none">
        {enPad ? (
          <div className="flex flex-col items-center gap-2">
            <Krefter
              figur={mode === "host" ? pair.en : pair.to}
              idx={mode === "host" ? 0 : 1}
              game={gameRef}
            />
            <Pad
              navn={mode === "host" ? pair.en.name : pair.to.name}
              keys={["KeyA", "KeyD", "KeyW", "KeyS"]}
              touch={touch}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Krefter figur={pair.en} idx={0} game={gameRef} />
            <Pad navn={pair.en.name} keys={["KeyA", "KeyD", "KeyW", "KeyS"]} touch={touch} />
          </div>
        )}
        <button className="btn-lin pointer-events-auto" onClick={tilMeny}>
          Meny
        </button>
        {!enPad && (
          <div className="flex flex-col items-center gap-2">
            <Krefter figur={pair.to} idx={1} game={gameRef} />
            <Pad
              navn={pair.to.name}
              keys={["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]}
              touch={touch}
            />
          </div>
        )}
      </div>
    </div>
  );
}

/** Kraftknapper for én figur, med ventetid-visning. */
function Krefter({
  figur,
  idx,
  game,
}: {
  figur: Creature;
  idx: 0 | 1;
  game: React.RefObject<Game | null>;
}) {
  const [, tikk] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => tikk((n) => n + 1), 120);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="pointer-events-auto flex gap-2">
      {figur.powers.map((id: PowerId) => {
        const info = POWERS[id];
        const igjen = game.current?.cooldownLeft(idx, id) ?? 0;
        return (
          <button
            key={id}
            title={info.beskrivelse}
            onPointerDown={(e) => {
              e.preventDefault();
              game.current?.usePower(idx, id);
            }}
            className="relative flex h-14 w-14 flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-card/85 backdrop-blur active:scale-95"
          >
            <span className="text-xl leading-none">{info.ikon}</span>
            <span className="mt-0.5 max-w-[52px] truncate text-[9px] text-muted-foreground">
              {info.navn}
            </span>
            {igjen > 0 && (
              <span
                className="absolute inset-x-0 bottom-0 bg-foreground/25"
                style={{ height: `${igjen * 100}%` }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

function Pad({
  navn,
  keys,
  touch,
}: {
  navn: string;
  keys: string[];
  touch: (code: string) => Record<string, unknown>;
}) {
  const [left, right, jump, anchor] = keys as [string, string, string, string];
  return (
    <div className="pointer-events-auto flex flex-col items-center gap-2">
      <span className="font-display text-sm text-muted-foreground">{navn}</span>
      <div className="flex gap-2">
        <button className="pad" {...touch(left)}>
          ←
        </button>
        <button className="pad" {...touch(right)}>
          →
        </button>
        <button className="pad" {...touch(jump)}>
          ↑
        </button>
        <button className="pad" {...touch(anchor)}>
          ⚓
        </button>
      </div>
    </div>
  );
}

function Lobby({
  mode,
  kode,
  pair,
  tilkoblet,
  start,
  tilbake,
}: {
  mode: Mode;
  kode: string;
  pair: Pair;
  tilkoblet: boolean;
  start: () => void;
  tilbake: () => void;
}) {
  const vert = mode === "host";
  useEffect(() => {
    if (!vert && tilkoblet) start();
  }, [vert, tilkoblet, start]);

  return (
    <main className="grid min-h-[100dvh] place-items-center bg-background px-5">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-7 text-center">
        <p className="font-display text-sm tracking-[0.3em] text-accent uppercase">
          {vert ? "Ditt rom" : "Blir med"}
        </p>
        <p className="mt-3 font-display text-6xl tracking-[0.2em] text-foreground">{kode}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          {vert
            ? "Skriv koden inn på den andre iPaden under «Bli med i rom». Du styrer " +
              pair.en.name +
              "."
            : "Venter på verten. Du styrer " + pair.to.name + "."}
        </p>
        <p className="mt-4 font-display text-lg text-foreground">
          {tilkoblet ? "Begge er inne ✓" : "Venter på den andre spilleren…"}
        </p>
        <div className="mt-6 flex flex-col gap-2">
          {vert && (
            <button className="btn-garn" onClick={start} disabled={!tilkoblet}>
              {tilkoblet ? "Start spillet" : "Venter…"}
            </button>
          )}
          <button className="btn-lin" onClick={tilbake}>
            Avbryt
          </button>
        </div>
      </div>
    </main>
  );
}

function Meny({
  pair,
  setPair,
  startLokalt,
  lagRom,
  blimed,
}: {
  pair: Pair;
  setPair: (p: Pair) => void;
  startLokalt: (nivaa?: number) => void;
  lagRom: () => void;
  blimed: (kode: string) => void;
}) {
  const [kode, setKode] = useState("");
  return (
    <main className="min-h-[100dvh] bg-background px-5 py-10">
      <div className="mx-auto max-w-3xl">
        <p className="font-display text-sm tracking-[0.3em] text-accent uppercase">
          Samarbeidsspill
        </p>
        <h1 className="mt-2 font-display text-5xl leading-[0.95] text-foreground">Garnbånd</h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          To venner bundet sammen med ett garn. Spill på samme skjerm, eller på to iPader med
          romkode. Inspirert av Unravel 2.
        </p>

        <h2 className="mt-9 font-display text-2xl text-foreground">Velg par</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {PAIRS.map((p) => {
            const valgt = p.id === pair.id;
            return (
              <button
                key={p.id}
                onClick={() => setPair(p)}
                className={`rounded-3xl border p-4 text-left transition-colors ${
                  valgt ? "border-accent bg-card" : "border-border bg-card/50 hover:border-accent/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-8 w-8 shrink-0 rounded-full"
                    style={{ background: p.garnfarge }}
                  />
                  <p className="font-display text-xl text-foreground">{p.tittel}</p>
                </div>
                <div className="mt-3 grid gap-2 text-xs text-muted-foreground">
                  {[p.en, p.to].map((c) => (
                    <p key={c.name}>
                      <span className="text-foreground">{c.name}</span> · {c.species} ·{" "}
                      {c.powers.map((id) => `${POWERS[id].ikon} ${POWERS[id].navn}`).join(", ")}
                    </p>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <h2 className="mt-9 font-display text-2xl text-foreground">Spill på to iPader</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card/50 p-5">
            <p className="font-display text-lg text-foreground">Lag rom (vert)</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Du styrer {pair.en.name}. Del koden med den andre iPaden.
            </p>
            <button className="btn-garn mt-4 w-full" onClick={lagRom}>
              Lag rom
            </button>
          </div>
          <div className="rounded-3xl border border-border bg-card/50 p-5">
            <p className="font-display text-lg text-foreground">Bli med i rom</p>
            <p className="mt-1 text-xs text-muted-foreground">Skriv inn koden fra den andre.</p>
            <input
              value={kode}
              onChange={(e) => setKode(e.target.value.toUpperCase().slice(0, 4))}
              placeholder="ABCD"
              inputMode="text"
              autoCapitalize="characters"
              className="mt-4 w-full rounded-2xl border border-border bg-background px-4 py-3 text-center font-display text-2xl tracking-[0.3em] text-foreground outline-none focus:border-accent"
            />
            <button
              className="btn-garn mt-3 w-full"
              disabled={kode.length < 4}
              onClick={() => blimed(kode)}
            >
              Bli med
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card/50 p-5">
          <h2 className="font-display text-xl text-foreground">Kontroller</h2>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <p>Samme skjerm: A/D + W/S og ← → + ↑ ↓</p>
            <p>To iPader: hver spiller bruker knappene nederst.</p>
            <p>Ankre (⚓) = stå fast så partneren kan svinge i garnet.</p>
            <p>Begge må stå i målet for å fullføre nivået.</p>
            <p>Kraftknapper: trykk ikonene nederst (eller 1–3 og 8–0 på tastatur).</p>
            <p>
              Fiender går mot dere. De forsvinner av Bearys blå lyn, Fozyls ild, Pingus snø, Gifts
              gift — eller når Måone hopper på dem.
            </p>

          </div>
        </div>

        <h2 className="mt-9 font-display text-2xl text-foreground">Velg bane</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {LEVELS.map((l, i) => (
            <button
              key={l.navn}
              onClick={() => startLokalt(i)}
              className="rounded-3xl border border-border bg-card/50 p-4 text-left transition-colors hover:border-accent/60"
            >
              <p className="font-display text-lg text-foreground">{l.navn}</p>
              <p className="mt-1 text-xs text-muted-foreground">{l.hint}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">
                {l.garn.length} garnnøster
                {l.fiender?.length ? ` · ${l.fiender.length} fiender` : ""}
                {l.farer.length ? " · farer" : ""}
              </p>
            </button>
          ))}
        </div>

        <button className="btn-garn mt-8 w-full sm:w-auto" onClick={() => startLokalt(0)}>
          Spill på samme skjerm
        </button>
      </div>
    </main>
  );
}
