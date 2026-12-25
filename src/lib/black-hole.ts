const CORE = 26.9;
const BRINK = 34;
const REACH = 128;
const DEPTH = 54;
const TILT = 7.2;
const LEAN = 0.12;
const LENS = 17;
const RAMP = [0, 0.1, 0.24, 0.45, 0.72, 1];

export const LINES = DEPTH * 2 + 4;

export interface Cell {
  x: number;
  y: number;
  strength: number;
  phase: number;
  grain: number;
  inside: boolean;
}

export interface BlackHole {
  hole: { x: number; y: number }[];
  cells: Cell[];
}

const bayer = (x: number, y: number) =>
  ((((x % 2) * 2 + (y % 2) * 3) % 4) * 4 + ((((x >> 1) & 1) * 2 + ((y >> 1) & 1) * 3) % 4)) / 16;

function lightAt(px: number, py: number): Pick<Cell, "strength" | "phase" | "inside"> | null {
  if (Math.abs(px) > REACH || Math.abs(py) > DEPTH) return null;

  const along = px * Math.cos(LEAN) - py * Math.sin(LEAN);
  const across = px * Math.sin(LEAN) + py * Math.cos(LEAN);
  const round = Math.hypot(along, across);
  const tilted = Math.hypot(along, across * TILT);
  const inside = round <= CORE;
  const disk = tilted > BRINK && tilted < REACH && (across >= 0 || round > CORE + 1);
  if (inside && !(disk && across > 0)) return null;

  const lens =
    !inside && round < CORE + LENS
      ? (1 - (round - CORE) / LENS) ** 1.3 * (across < 0 ? 0.92 : 0.5)
      : 0;
  const ring = !inside && round < CORE + 2 ? 1.2 : 0;
  const glow = disk ? 1.3 * (1 - (tilted - BRINK) / (REACH - BRINK)) ** 1.15 : 0;
  const strength = Math.max(glow, lens, ring) * (1 - (along / REACH) * 0.42);
  if (strength <= 0.05) return null;

  const phase = disk
    ? Math.atan2(across * TILT, along) * 2 + tilted * 0.24
    : Math.atan2(across, along) * 3 + round * 0.5;
  return { strength, phase, inside };
}

export function drawBlackHole(columns: number, centre: number): BlackHole {
  const centreX = Math.round(columns * centre);
  const centreY = DEPTH + 2;
  const rim = CORE + 1;
  const shape: BlackHole = { hole: [], cells: [] };

  for (let y = 0; y < LINES; y++) {
    for (let x = 0; x < columns; x++) {
      const px = x - centreX;
      const py = y - centreY;
      if (px * px + py * py <= rim * rim + rim * 0.6) shape.hole.push({ x, y });
      const light = lightAt(px, py);
      if (light) shape.cells.push({ ...light, x, y, grain: bayer(x, y) - 0.3 });
    }
  }
  return shape;
}

export function levelOf({ strength, phase, grain }: Cell, swirl: number): number {
  const level = Math.floor(strength * (0.7 + 0.3 * Math.sin(phase - swirl)) * 5 + grain);
  return Math.min(RAMP.length - 1, level);
}

export function rampBetween(from: number[], to: number[]): number[][] {
  return RAMP.map((step) => from.map((value, k) => Math.round(value + (to[k] - value) * step)));
}
