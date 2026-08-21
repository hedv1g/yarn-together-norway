import { useCallback, useEffect, useRef, useState } from "react";
import { Game, LEVELS, type GameState } from "@/lib/game-engine";
import { PAIRS, type Pair } from "@/lib/pairs";

type Skjerm = "meny" | "spill";

export default function GarnSpill() {
  const [skjerm, setSkjerm] = useState<Skjerm>("meny");
  const [pair, setPair] = useState<Pair>(PAIRS[0]!);
  const [nivaa, setNivaa] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameRef = useRef<Game | null>(null);
  const [state, setState] = useState<GameState | null>(null);

  useEffect(() => {
    if (skjerm !== "spill" || !canvasRef.current) return;
    const g = new Game(canvasRef.current, pair, nivaa, setState);
    gameRef.current = g;
    g.start();
    return () => {
      g.stop();
      gameRef.current = null;
    };
  }, [skjerm, pair, nivaa]);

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

  if (skjerm === "meny") {
    return <Meny pair={pair} setPair={setPair} start={() => setSkjerm("spill")} />;
  }

  const level = LEVELS[nivaa]!;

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
          <p className="mt-1 text-xs text-muted-foreground">R = start nivået på nytt</p>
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
              {nivaa < LEVELS.length - 1 ? (
                <button className="btn-garn" onClick={() => setNivaa(nivaa + 1)}>
                  Neste nivå
                </button>
              ) : (
                <p className="font-display text-xl text-accent">Dere klarte hele reisen!</p>
              )}
              <button className="btn-lin" onClick={() => setSkjerm("meny")}>
                Bytt par
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 select-none">
        <Pad navn={pair.en.name} keys={["KeyA", "KeyD", "KeyW", "KeyS"]} touch={touch} />
        <button className="btn-lin pointer-events-auto" onClick={() => setSkjerm("meny")}>
          Meny
        </button>
        <Pad
          navn={pair.to.name}
          keys={["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]}
          touch={touch}
        />
      </div>
    </div>
  );
}

function Pad({
  navn,
  keys,
  touch,
}: {
  navn: string;
  keys: [string, string, string, string] | string[];
  touch: (code: string) => Record<string, unknown>;
}) {
  const [left, right, jump, anchor] = keys;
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

function Meny({
  pair,
  setPair,
  start,
}: {
  pair: Pair;
  setPair: (p: Pair) => void;
  start: () => void;
}) {
  return (
    <main className="min-h-[100dvh] bg-background px-5 py-10">
      <div className="mx-auto max-w-3xl">
        <p className="font-display text-sm tracking-[0.3em] text-accent uppercase">
          Samarbeidsspill
        </p>
        <h1 className="mt-2 font-display text-5xl leading-[0.95] text-foreground">
          Garnbånd
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          To venner bundet sammen med ett garn. Hjelp hverandre gjennom natten, samle garnnøster og
          nå målet — sammen. Inspirert av Unravel 2.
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
                  valgt
                    ? "border-accent bg-card"
                    : "border-border bg-card/50 hover:border-accent/60"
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
                      {c.krefter.join(", ")}
                    </p>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card/50 p-5">
          <h2 className="font-display text-xl text-foreground">Kontroller</h2>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <p>Spiller 1: A / D gå, W hopp, S ankre</p>
            <p>Spiller 2: ← / → gå, ↑ hopp, ↓ ankre</p>
            <p>Ankre = stå fast så partneren kan svinge i garnet.</p>
            <p>R starter nivået på nytt. Begge må stå i målet.</p>
          </div>
        </div>

        <button className="btn-garn mt-8 w-full sm:w-auto" onClick={start}>
          Spill med {pair.tittel}
        </button>
      </div>
    </main>
  );
}
