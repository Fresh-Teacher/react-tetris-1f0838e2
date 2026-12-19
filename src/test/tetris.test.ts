import { describe, expect, it } from "vitest";
import { act, blank, clearRows, fits, initialGame, lock, rotate, spawn } from "../lib/tetris";
describe("Imported Tetris rules", () => {
  it("starts with Drop or Pause", () => {
    expect(act(initialGame(), "drop").piece).not.toBeNull();
    expect(act(initialGame(), "pause").piece).not.toBeNull();
  });
  it("rejects movement through walls and occupied cells", () => {
    const board = blank();
    expect(fits(board, { ...spawn(5), x: -1, y: 0 })).toBe(false);
    board[1]![4] = 1;
    expect(fits(board, { ...spawn(5), y: 0 })).toBe(false);
  });
  it("drops and scores 10 points at level 1", () => {
    const g = act(act(initialGame(), "drop"), "drop");
    expect(g.score).toBe(10);
    expect(g.board.flat().filter(Boolean)).toHaveLength(4);
  });
  it("clears complete rows and replaces them with blank rows", () => {
    const board = blank();
    board[19] = Array(10).fill(1);
    const g = clearRows(board);
    expect(g.count).toBe(1);
    expect(g.board).toHaveLength(20);
    expect(g.board.flat().filter(Boolean)).toHaveLength(0);
  });
  it.each([
    [1, 100],
    [2, 300],
    [3, 700],
    [4, 1500],
  ])("awards source points for %i cleared rows", (count, points) => {
    const board = blank();
    for (let y = 20 - count; y < 20; y++) board[y] = Array(10).fill(1);
    const g = lock({ ...initialGame(), board, piece: { shape: [[1]], x: 0, y: 0 } });
    expect(g.score).toBe(points + 10);
  });
  it("raises speed each 20 cleared lines and caps at 6", () => {
    const board = blank();
    board[19] = Array(10).fill(1);
    const g = lock({
      ...initialGame(),
      board,
      lines: 19,
      startLevel: 6,
      piece: { shape: [[1]], x: 1, y: 5 },
    });
    expect(g.lines).toBe(20);
    expect(g.level).toBe(6);
  });
  it("pauses falling and resumes", () => {
    const g = act(act(initialGame(), "drop"), "pause");
    expect(act(g, "tick")).toEqual(g);
    expect(act(g, "pause").paused).toBe(false);
  });
  it("reset retains high score and selected settings", () => {
    const g = act({ ...initialGame(), score: 80, max: 80, startLevel: 3, sound: false }, "reset");
    expect(g.max).toBe(80);
    expect(g.score).toBe(0);
    expect(g.sound).toBe(false);
    expect(g.startLevel).toBe(3);
  });
  it("cycles pre-game level and starting lines", () => {
    expect(act(initialGame(), "left").level).toBe(6);
    expect(act({ ...initialGame(), startLevel: 6 }, "right").level).toBe(1);
    expect(act(initialGame(), "down").startLines).toBe(10);
  });
  it("ends when locked blocks reach the top row", () => {
    expect(lock({ ...initialGame(), piece: { shape: [[1]], x: 0, y: 0 } }).over).toBe(true);
  });
  it("rotation returns to its original shape after four turns", () => {
    const shape = [
      [0, 1, 0],
      [1, 1, 1],
    ];
    expect(rotate(rotate(rotate(rotate(shape))))).toEqual(shape);
  });
});

describe("Source piece geometry", () => {
  it("spawns the I piece at row 0 and column 3", () => {
    expect(spawn(0)).toMatchObject({ x: 3, y: 0 });
  });
  it("rotates counter-clockwise with the source T-piece origin offsets", () => {
    const first = act({ ...initialGame(), piece: { ...spawn(6), y: 5 } }, "rotate");
    expect(first.piece?.shape).toEqual([
      [0, 1],
      [1, 1],
      [0, 1],
    ]);
    const second = act(first, "rotate");
    expect(second.piece).toMatchObject({ y: 6, x: 4 });
  });
});

describe("Starting rows", () => {
  it("fills exactly the selected number of bottom rows without complete rows", () => {
    const g = act({ ...initialGame(), startLines: 10 }, "drop");
    expect(g.board.slice(0, 10).flat().some(Boolean)).toBe(false);
    expect(g.board.slice(10).every((row) => row.some(Boolean) && !row.every(Boolean))).toBe(true);
  });
});
