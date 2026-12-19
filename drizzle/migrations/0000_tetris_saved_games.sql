CREATE TABLE public.tetris_saved_games (id uuid PRIMARY KEY, state jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.tetris_saved_games TO service_role;
ALTER TABLE public.tetris_saved_games ENABLE ROW LEVEL SECURITY;