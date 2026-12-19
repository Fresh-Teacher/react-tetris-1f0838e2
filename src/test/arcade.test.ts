import { describe, expect, it } from "vitest";
import { filterGames, games } from "../lib/arcade";

describe("Tetris-only arcade library", () => {
  it("offers only the existing Tetris game", () => { expect(games.map(g => g.id)).toEqual(["tetris"]); });
  it("searches titles without case or surrounding-space sensitivity", () => { expect(filterGames(" TETRIS ").map(g => g.id)).toEqual(["tetris"]); });
  it("excludes games outside the selected category", () => { expect(filterGames("", "Adventure")).toEqual([]); });
  it("includes Tetris under Puzzle and Classic", () => { expect(filterGames("", "Puzzle")).toHaveLength(1); expect(filterGames("", "Classic")).toHaveLength(1); });
  it("returns no results for an unavailable game", () => { expect(filterGames("temple run")).toEqual([]); });
});