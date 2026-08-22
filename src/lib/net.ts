import { supabase } from "@/integrations/supabase/client";
import type { RealtimeChannel } from "@supabase/supabase-js";
import type { Input, Snapshot } from "./game-engine";

export type NetRolle = "vert" | "gjest";

export function lagRomkode() {
  const bokstaver = "ABCDEFGHJKLMNPQRSTUVXYZ";
  let s = "";
  for (let i = 0; i < 4; i++) s += bokstaver[Math.floor(Math.random() * bokstaver.length)];
  return s;
}

type Handlers = {
  onInput?: (i: Input) => void;
  onSnapshot?: (s: Snapshot) => void;
  onHello?: () => void;
  onStatus?: (tilkoblet: boolean) => void;
};

/** Tynt lag over sanntidskanalen: vert sender tilstand, gjest sender styring. */
export class Nett {
  private ch: RealtimeChannel;
  private rolle: NetRolle;

  constructor(kode: string, rolle: NetRolle, h: Handlers) {
    this.rolle = rolle;
    this.ch = supabase.channel(`garnband-${kode.toUpperCase()}`, {
      config: { broadcast: { self: false } },
    });

    this.ch
      .on("broadcast", { event: "input" }, ({ payload }) => h.onInput?.(payload as Input))
      .on("broadcast", { event: "state" }, ({ payload }) => h.onSnapshot?.(payload as Snapshot))
      .on("broadcast", { event: "hello" }, () => h.onHello?.())
      .on("presence", { event: "sync" }, () => {
        const antall = Object.keys(this.ch.presenceState()).length;
        h.onStatus?.(antall > 1);
      })
      .subscribe(async (status) => {
        if (status !== "SUBSCRIBED") return;
        await this.ch.track({ rolle });
        if (rolle === "gjest") this.send("hello", {});
      });
  }

  send(event: string, payload: unknown) {
    void this.ch.send({ type: "broadcast", event, payload });
  }

  sendInput(i: Input) {
    if (this.rolle === "gjest") this.send("input", i);
  }

  sendSnapshot(s: Snapshot) {
    if (this.rolle === "vert") this.send("state", s);
  }

  lukk() {
    void supabase.removeChannel(this.ch);
  }
}
