export const SHAPES: number[][][] = [
  [[1, 1, 1, 1]],
  [
    [0, 0, 1],
    [1, 1, 1],
  ],
  [
    [1, 0, 0],
    [1, 1, 1],
  ],
  [
    [1, 1, 0],
    [0, 1, 1],
  ],
  [
    [0, 1, 1],
    [1, 1, 0],
  ],
  [
    [1, 1],
    [1, 1],
  ],
  [
    [0, 1, 0],
    [1, 1, 1],
  ],
];
export const SPEEDS = [800, 650, 500, 370, 250, 160];
export type Piece = {
  shape: number[][];
  x: number;
  y: number;
  type?: number | undefined;
  rotation?: number | undefined;
};
export type Game = {
  board: number[][];
  piece: Piece | null;
  next: number;
  score: number;
  max: number;
  lines: number;
  level: number;
  startLevel: number;
  startLines: number;
  paused: boolean;
  sound: boolean;
  over: boolean;
};
export const blank = () => Array.from({ length: 20 }, () => Array<number>(10).fill(0));
export const initialGame = (): Game => ({
  board: blank(),
  piece: null,
  next: 6,
  score: 0,
  max: 0,
  lines: 0,
  level: 1,
  startLevel: 1,
  startLines: 0,
  paused: false,
  sound: true,
  over: false,
});
export const randomType = () => Math.floor(Math.random() * SHAPES.length);
export const spawn = (type: number): Piece => ({
  shape: SHAPES[type] ?? SHAPES[0]!,
  x: type === 0 ? 3 : 4,
  y: type === 0 ? 0 : -1,
  type,
  rotation: 0,
});
export function fits(board: number[][], p: Piece) {
  return p.shape.every((row, dy) =>
    row.every(
      (cell, dx) =>
        !cell ||
        (p.x + dx >= 0 &&
          p.x + dx < 10 &&
          p.y + dy < 20 &&
          (p.y + dy < 0 || !board[p.y + dy]?.[p.x + dx])),
    ),
  );
}
export function rotate(shape: number[][]) {
  return (shape[0] ?? []).map((_, x) =>
    shape.map((row) => row[(shape[0]?.length ?? 1) - 1 - x] ?? 0),
  );
}
export function clearRows(board: number[][]) {
  const remaining = board.filter((row) => !row.every(Boolean));
  const count = 20 - remaining.length;
  return {
    board: [...Array.from({ length: count }, () => Array<number>(10).fill(0)), ...remaining],
    count,
  };
}
export function lock(g: Game): Game {
  if (!g.piece) return g;
  const board = g.board.map((row) => [...row]);
  g.piece.shape.forEach((row, dy) =>
    row.forEach((cell, dx) => {
      if (cell && g.piece && g.piece.y + dy >= 0) {
        const line = board[g.piece.y + dy];
        if (line) line[g.piece.x + dx] = 1;
      }
    }),
  );
  const cleared = clearRows(board),
    lines = g.lines + cleared.count;
  const score = Math.min(
    999999,
    g.score + 10 + (g.level - 1) * 2 + ([0, 100, 300, 700, 1500][cleared.count] ?? 0),
  );
  const over = !!cleared.board[0]?.some(Boolean);
  return {
    ...g,
    board: cleared.board,
    piece: over ? null : spawn(g.next),
    next: randomType(),
    score,
    max: Math.max(g.max, score),
    lines,
    level: Math.min(6, g.startLevel + Math.floor(lines / 20)),
    over,
    paused: false,
  };
}
export function start(g: Game): Game {
  const board = blank();
  for (let i = 0; i < g.startLines; i++) {
    const min = i <= 2 ? 5 : i <= 6 ? 4 : 3,
      max = i <= 2 ? 8 : 9,
      count = Math.floor(Math.random() * (max - min + 1)) + min;
    const row = Array<number>(count).fill(1);
    for (let j = 0; j < 10 - count; j++)
      row.splice(Math.floor(Math.random() * (row.length + 1)), 0, 0);
    board[20 - g.startLines + i] = row;
  }
  return {
    ...g,
    board,
    piece: spawn(g.next),
    next: randomType(),
    score: 0,
    lines: 0,
    level: g.startLevel,
    paused: false,
    over: false,
  };
}
export type Action =
  "left" | "right" | "rotate" | "down" | "drop" | "pause" | "reset" | "sound" | "tick";
export function act(g: Game, a: Action): Game {
  if (a === "sound") return { ...g, sound: !g.sound };
  if (a === "reset")
    return {
      ...initialGame(),
      max: g.max,
      sound: g.sound,
      startLevel: g.startLevel,
      startLines: g.startLines,
      level: g.startLevel,
    };
  if (!g.piece) {
    if (a === "drop" || a === "pause") return start(g);
    if (a === "left" || a === "right") {
      const level = ((g.startLevel + (a === "left" ? 4 : 6)) % 6) + 1;
      return { ...g, startLevel: level, level };
    }
    if (a === "rotate" || a === "down")
      return { ...g, startLines: (g.startLines + (a === "rotate" ? 1 : 10)) % 11 };
    return g;
  }
  if (a === "pause") return { ...g, paused: !g.paused };
  if (g.paused) return a === "tick" ? g : { ...g, paused: false };
  const p = g.piece;
  if (a === "drop") {
    let bottom = p;
    while (fits(g.board, { ...bottom, y: bottom.y + 1 })) bottom = { ...bottom, y: bottom.y + 1 };
    return lock({ ...g, piece: bottom });
  }
  const origins: Record<number, number[][]> = {
    0: [
      [-1, 1],
      [1, -1],
    ],
    6: [
      [0, 0],
      [1, 0],
      [-1, 1],
      [0, -1],
    ],
  };
  const offsets = origins[p.type ?? -1] ?? [[0, 0]],
    origin = offsets[p.rotation ?? 0] ?? [0, 0];
  const candidate =
    a === "rotate"
      ? {
          ...p,
          shape: rotate(p.shape),
          y: p.y + (origin[0] ?? 0),
          x: p.x + (origin[1] ?? 0),
          rotation: ((p.rotation ?? 0) + 1) % offsets.length,
        }
      : a === "left" || a === "right"
        ? { ...p, x: p.x + (a === "left" ? -1 : 1) }
        : { ...p, y: p.y + 1 };
  return fits(g.board, candidate)
    ? { ...g, piece: candidate }
    : a === "down" || a === "tick"
      ? lock(g)
      : g;
}
export function visibleBoard(g: Game) {
  const board = g.board.map((row) => [...row]);
  g.piece?.shape.forEach((row, dy) =>
    row.forEach((cell, dx) => {
      if (cell && g.piece) {
        const line = board[g.piece.y + dy];
        if (line) line[g.piece.x + dx] = 1;
      }
    }),
  );
  return board;
}
