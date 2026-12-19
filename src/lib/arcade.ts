export const games = [{ id: "tetris", title: "Tetris", category: "Puzzle", tags: ["Classic", "Puzzle"], description: "A timeless block-stacking classic. Find your rhythm, clear the lines, and chase your next high score." }];

export function filterGames(query = "", category = "All games") {
  const term = query.trim().toLowerCase();
  return games.filter((game) => (category === "All games" || game.tags.includes(category)) && `${game.title} ${game.description} ${game.tags.join(" ")}`.toLowerCase().includes(term));
}