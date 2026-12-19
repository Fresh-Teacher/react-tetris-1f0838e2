import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import type { Game } from "./tetris";
const shape = z
  .array(z.array(z.number().int().min(0).max(1)).min(1).max(4))
  .min(1)
  .max(4);
export const gameSchema = z.object({
  board: z.array(z.array(z.number().int().min(0).max(1)).length(10)).length(20),
  piece: z
    .object({
      shape,
      type: z.number().int().min(0).max(6).optional(),
      rotation: z.number().int().min(0).max(3).optional(),
      x: z.number().int().min(0).max(9),
      y: z.number().int().min(-4).max(19),
    })
    .nullable(),
  next: z.number().int().min(0).max(6),
  score: z.number().int().min(0).max(999999),
  max: z.number().int().min(0).max(999999),
  lines: z.number().int().min(0),
  level: z.number().int().min(1).max(6),
  startLevel: z.number().int().min(1).max(6),
  startLines: z.number().int().min(0).max(10),
  paused: z.boolean(),
  sound: z.boolean(),
  over: z.boolean(),
});
function sessionId(create: boolean) {
  const existing = getCookie("tetris-session");
  if (existing && z.string().uuid().safeParse(existing).success) return existing;
  if (!create) throw new Error("Start a game before saving.");
  const id = crypto.randomUUID();
  setCookie("tetris-session", id, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return id;
}
export const loadGame = createServerFn({ method: "GET" }).handler(
  async (): Promise<Game | null> => {
    setResponseHeader("Cache-Control", "private, no-store");
    const id = sessionId(true);
    const { supabaseAdmin } = await import("../integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("tetris_saved_games")
      .select("state")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error("Saved game could not be loaded.");
    const result = gameSchema.safeParse(data?.state);
    return result.success ? result.data : null;
  },
);
export const saveGame = createServerFn({ method: "POST" })
  .inputValidator(gameSchema)
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const id = sessionId(false);
    const { supabaseAdmin } = await import("../integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("tetris_saved_games")
      .upsert({ id, state: data, updated_at: new Date().toISOString() });
    if (error) throw new Error("Game could not be saved.");
    return { saved: true };
  });
