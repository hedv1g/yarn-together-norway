import type { Creature } from "./pairs";

/** Hand-drawn-ish canvas rendering for each creature, drawn around a centre point. */
export function drawCreature(
  ctx: CanvasRenderingContext2D,
  c: Creature,
  x: number,
  y: number,
  r: number,
  facing: number,
  bob: number,
) {
  ctx.save();
  ctx.translate(x, y + Math.sin(bob) * r * 0.08);
  ctx.scale(facing >= 0 ? 1 : -1, 1);
  ctx.lineWidth = Math.max(1.5, r * 0.11);
  ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(20,18,24,0.85)";

  const blob = (bx: number, by: number, bw: number, bh: number, fill: string) => {
    ctx.beginPath();
    ctx.ellipse(bx, by, bw, bh, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.stroke();
  };

  const leg = (lx: number, ly: number, len: number) => {
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx, ly + len);
    ctx.stroke();
  };

  const eye = (ex: number, ey: number, s: number) => {
    ctx.beginPath();
    ctx.ellipse(ex, ey, s, s, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fbfbfd";
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(ex + s * 0.25, ey, s * 0.42, s * 0.42, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#141218";
    ctx.fill();
  };

  switch (c.shape) {
    case "penguin": {
      blob(0, 0, r * 0.62, r * 0.9, c.body);
      blob(r * 0.1, r * 0.1, r * 0.34, r * 0.6, "#f4f4f6");
      blob(r * 0.05, -r * 0.75, r * 0.42, r * 0.4, "#f4f4f6");
      eye(r * 0.16, -r * 0.82, r * 0.13);
      ctx.beginPath();
      ctx.moveTo(r * 0.36, -r * 0.74);
      ctx.lineTo(r * 0.72, -r * 0.62);
      ctx.lineTo(r * 0.36, -r * 0.52);
      ctx.closePath();
      ctx.fillStyle = c.accent;
      ctx.fill();
      ctx.stroke();
      leg(-r * 0.18, r * 0.85, r * 0.2);
      leg(r * 0.18, r * 0.85, r * 0.2);
      break;
    }
    case "bear":
    case "cub": {
      blob(0, r * 0.12, r * 0.85, r * 0.62, c.body);
      blob(r * 0.6, -r * 0.4, r * 0.42, r * 0.4, c.body);
      blob(r * 0.42, -r * 0.74, r * 0.13, r * 0.15, c.accent);
      blob(r * 0.8, -r * 0.72, r * 0.13, r * 0.15, c.accent);
      eye(r * 0.68, -r * 0.44, r * 0.11);
      blob(-r * 0.2, r * 0.28, r * 0.3, r * 0.22, c.accent);
      leg(-r * 0.5, r * 0.7, r * 0.28);
      leg(r * 0.42, r * 0.66, r * 0.3);
      break;
    }
    case "bird":
    case "parrot": {
      blob(0, 0, r * 0.6, r * 0.78, c.body);
      blob(r * 0.35, -r * 0.6, r * 0.36, r * 0.34, c.body);
      eye(r * 0.45, -r * 0.64, r * 0.1);
      ctx.beginPath();
      ctx.moveTo(r * 0.62, -r * 0.66);
      ctx.lineTo(r * 1.15, -r * 0.48);
      ctx.lineTo(r * 0.6, -r * 0.32);
      ctx.closePath();
      ctx.fillStyle = c.accent;
      ctx.fill();
      ctx.stroke();
      // tail feathers
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.5, r * 0.1 + i * r * 0.12);
        ctx.lineTo(-r * 1.25, r * 0.4 + i * r * 0.2);
        ctx.lineWidth = Math.max(2, r * 0.16);
        ctx.strokeStyle = i % 2 ? c.accent : "#4a34b8";
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(20,18,24,0.85)";
      ctx.lineWidth = Math.max(1.5, r * 0.11);
      leg(-r * 0.05, r * 0.72, r * 0.3);
      leg(r * 0.2, r * 0.7, r * 0.32);
      break;
    }
    case "spider": {
      for (let i = 0; i < 4; i++) {
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(
            s * r * (0.6 + i * 0.18),
            -r * (0.7 - i * 0.25),
            s * r * (0.9 + i * 0.16),
            r * 0.75,
          );
          ctx.strokeStyle = c.body;
          ctx.lineWidth = Math.max(2, r * 0.15);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = "rgba(20,18,24,0.85)";
      ctx.lineWidth = Math.max(1.5, r * 0.11);
      blob(-r * 0.45, -r * 0.1, r * 0.45, r * 0.42, c.body);
      blob(r * 0.28, 0, r * 0.42, r * 0.38, c.body);
      eye(r * 0.4, -r * 0.1, r * 0.09);
      eye(r * 0.6, r * 0.02, r * 0.07);
      break;
    }
    case "fox":
    case "wolf": {
      blob(0, r * 0.05, r * 0.8, r * 0.45, c.body);
      blob(r * 0.62, -r * 0.42, r * 0.36, r * 0.3, c.body);
      ctx.beginPath();
      ctx.moveTo(r * 0.42, -r * 0.62);
      ctx.lineTo(r * 0.52, -r * 1.0);
      ctx.lineTo(r * 0.68, -r * 0.6);
      ctx.closePath();
      ctx.fillStyle = c.accent;
      ctx.fill();
      ctx.stroke();
      eye(r * 0.7, -r * 0.44, r * 0.1);
      ctx.beginPath();
      ctx.moveTo(-r * 0.7, 0);
      ctx.quadraticCurveTo(-r * 1.35, -r * 0.35, -r * 1.15, r * 0.4);
      ctx.lineWidth = Math.max(3, r * 0.28);
      ctx.strokeStyle = c.body;
      ctx.stroke();
      ctx.strokeStyle = "rgba(20,18,24,0.85)";
      ctx.lineWidth = Math.max(1.5, r * 0.11);
      leg(-r * 0.4, r * 0.45, r * 0.42);
      leg(r * 0.45, r * 0.42, r * 0.45);
      break;
    }
  }
  ctx.restore();
}
