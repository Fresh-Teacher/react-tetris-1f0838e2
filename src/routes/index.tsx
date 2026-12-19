import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { loadGame, saveGame } from "../lib/tetris-save.functions";
import { useCallback, useEffect, useRef, useState } from "react";
import { act, blank, initialGame, visibleBoard, SHAPES, SPEEDS, type Action } from "../lib/tetris";
import audioAsset from "../lib/tetris-audio.asset.json";
import capturedCSS from "../styles/site.css?raw";
import { ArcadePortal } from "../components/arcade-portal";
import { z } from "zod";

const savedGameOptions = () =>
  queryOptions({ queryKey: ["tetris-game"], queryFn: () => loadGame(), staleTime: Infinity });

export const Route = createFileRoute("/")({
  validateSearch: z.object({ game: z.string().optional(), play: z.string().optional(), q: z.string().optional(), category: z.string().optional() }),
  loaderDeps: ({ search }) => ({ game: search.game }),
  head: ({ match }) => ({
    meta: [
      { title: match.search.game === "tetris" ? "T E T R I S" : "Sidequest — Your next play starts here" },
      {
        name: "description",
        content: "Your little escape. Play classic Tetris in the Sidequest arcade, right in your browser.",
      },
      { property: "og:title", content: "Sidequest Arcade" },
      { property: "og:description", content: "Take a little break. Play classic Tetris right in your browser." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context, deps }) => deps.game === "tetris" ? context.queryClient.ensureQueryData(savedGameOptions()) : null,
  component: Index,
  errorComponent: ({ reset }) => (
    <main style={{ padding: 24 }}>
      <p>Saved game could not be loaded.</p>
      <button onClick={reset}>Try again</button>
    </main>
  ),
  notFoundComponent: () => <p>Game not found.</p>,
});

function Index() {
  const search = Route.useSearch();
  return search.game === "tetris" ? <TetrisGame /> : <ArcadePortal />;
}

function TetrisGame() {
  const { data: saved } = useSuspenseQuery(savedGameOptions());
  const [game, setGame] = useState(() => saved ?? initialGame());
  const save = useServerFn(saveGame);
  const { mutate, isError: saveError } = useMutation({ mutationFn: save });
  const latestGame = useRef(game);
  latestGame.current = game;
  useEffect(() => {
    const timer = setTimeout(() => mutate({ data: latestGame.current }), 300);
    return () => clearTimeout(timer);
  }, [game.score, game.paused, game.sound, game.startLevel, game.startLines, !!game.piece, mutate]);
  const [size, setSize] = useState({ width: 1280, height: 1800 });
  const [ready, setReady] = useState(false);
  const [clock, setClock] = useState("00:00");
  const [wipe, setWipe] = useState<number | null>(saved?.piece ? null : 0);
  const [resetSequence, setResetSequence] = useState(0);
  const [dropping, setDropping] = useState(false);
  useEffect(() => {
    if (!dropping) return;
    const timer = setTimeout(() => setDropping(false), 100);
    return () => clearTimeout(timer);
  }, [dropping]);
  useEffect(() => {
    if (game.piece) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setWipe(null);
      return;
    }
    setWipe(0);
    let step = 0;
    const timer = setInterval(() => {
      step++;
      if (step > 39) {
        clearInterval(timer);
        setWipe(null);
        setGame((g) => (g.over ? { ...g, board: blank(), lines: 0 } : g));
      } else setWipe(step);
    }, 40);
    return () => clearInterval(timer);
  }, [game.over, resetSequence]);
  const context = useRef<AudioContext | null>(null);
  const buffer = useRef<AudioBuffer | null>(null);
  const held = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopHeld = useCallback(() => {
    if (held.current) clearInterval(held.current);
    held.current = null;
  }, []);
  const startPlayed = useRef(false);
  const previousEffectGame = useRef(game);
  const play = useCallback(
    (action: Action | "clear" | "gameover" | "start") => {
      if (
        !game.sound ||
        action === "tick" ||
        action === "sound" ||
        action === "pause" ||
        action === "reset"
      )
        return;
      if (!context.current) context.current = new AudioContext();
      const ctx = context.current;
      void ctx.resume();
      const emit = (buf: AudioBuffer) => {
        const source = ctx.createBufferSource();
        source.buffer = buf;
        source.connect(ctx.destination);
        const offset =
          action === "clear"
            ? 0
            : action === "gameover"
              ? 8.1276
              : action === "start"
                ? 3.7202
                : action === "drop"
                  ? 1.2558
                  : action === "rotate"
                    ? 2.2471
                    : 2.9088;
        const duration =
          action === "clear"
            ? 0.7675
            : action === "gameover"
              ? 1.1437
              : action === "start"
                ? 3.6224
                : action === "drop"
                  ? 0.3546
                  : 0.1;
        source.start(0, offset, duration);
      };
      if (buffer.current) emit(buffer.current);
      else
        void fetch(audioAsset.url)
          .then((r) => r.arrayBuffer())
          .then((bytes) => ctx.decodeAudioData(bytes))
          .then((buf) => {
            buffer.current = buf;
            emit(buf);
          })
          .catch(() => {});
    },
    [game.sound],
  );
  useEffect(() => {
    const previous = previousEffectGame.current;
    previousEffectGame.current = game;
    if (game.lines > previous.lines) play("clear");
    if (game.over && !previous.over) play("gameover");
    if (game.piece && !previous.piece && !startPlayed.current) {
      startPlayed.current = true;
      play("start");
    }
  }, [game, play]);
  const send = useCallback(
    (action: Action) => {
      if (wipe !== null) return;
      play(action);
      if (action === "drop" && game.piece) setDropping(true);
      if (action === "reset") setResetSequence((n) => n + 1);
      setGame((g) => act(g, action));
    },
    [play, wipe, !!game.piece],
  );
  useEffect(() => {
    const resize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    resize();
    setReady(true);
    window.addEventListener("resize", resize);
    const clockTimer = setInterval(
      () =>
        setClock(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })),
      1000,
    );
    return () => {
      window.removeEventListener("resize", resize);
      clearInterval(clockTimer);
      stopHeld();
    };
  }, [stopHeld]);
  useEffect(() => {
    const keys: Record<string, Action> = {
      ArrowLeft: "left",
      ArrowRight: "right",
      ArrowUp: "rotate",
      ArrowDown: "down",
      " ": "drop",
      p: "pause",
      r: "reset",
      s: "sound",
    };
    const down = (e: KeyboardEvent) => {
      const a = keys[e.key.toLowerCase()] ?? keys[e.key];
      if (a && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        if (!e.repeat || ["left", "right", "down"].includes(a)) send(a);
      }
    };
    const visibility = () => {
      if (document.hidden) {
        stopHeld();
        setGame((g) => (g.piece ? { ...g, paused: true } : g));
      }
    };
    window.addEventListener("keydown", down);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("keydown", down);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [send, stopHeld]);
  useEffect(() => {
    if (!game.piece || game.paused) return;
    const timer = setInterval(() => setGame((g) => act(g, "tick")), SPEEDS[game.level - 1] ?? 800);
    return () => clearInterval(timer);
  }, [!!game.piece, game.paused, game.level]);
  const controls = (action: Action) => ({
    disabled: wipe !== null,
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      stopHeld();
      send(action);
      if (["left", "right", "down"].includes(action))
        held.current = setInterval(() => send(action), action === "down" ? 60 : 140);
    },
    onPointerUp: stopHeld,
    onPointerCancel: stopHeld,
    onLostPointerCapture: stopHeld,
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
      if (e.detail === 0) send(action);
    },
  });
  const scale = size.height / size.width < 1.5 ? size.height / 960 : size.width / 640;
  const filling = size.height / size.width < 1.5 ? 0 : (size.height - 960 * scale) / scale / 3;
  const appStyle = {
    transform: `scale(${scale})`,
    ...(filling
      ? {
          paddingTop: Math.floor(filling) + 42,
          paddingBottom: Math.floor(filling),
          marginTop: Math.floor(-480 - filling * 1.5),
        }
      : {}),
  };
  const numbers = (value: number, length = 6) => (
    <div className="iHKP" aria-label={String(value)}>
      {String(value)
        .padStart(length, " ")
        .split("")
        .map((char, i) => (
          <span
            className="bg"
            key={i}
            style={{
              backgroundPosition: `${char === " " ? -215 : -75 - Number(char) * 14}px -25px`,
            }}
          />
        ))}
    </div>
  );
  return (
    <>
      <style>{capturedCSS}</style>
      <style>{`body { overflow:hidden; font:20px/1 "Helvetica Neue",Helvetica,Arial,sans-serif; } ._1pg0 { border:0; background:none; padding:0; font:inherit; cursor:pointer; touch-action:none; color:inherit; } ._1pg0:disabled {opacity:1;} ._1pg0:active i { transform:translateY(2px); } ._1pg0:focus-visible { outline:3px solid black; outline-offset:4px; } ._20Jp .AFTs { animation:tetris-dragon 12s steps(1) infinite; } @keyframes tetris-dragon { 0%,100% {background-position:0 -100px;} 10%,22% {background-position:-100px -100px;} 24%,28%,32%,36%,40%,44%,48%,52% {background-position:-300px -100px;} 26%,30%,34%,38%,42%,46%,50%,54% {background-position:-200px -100px;} 56% {background-position:0 -100px;transform:scaleX(-1);} 90% {transform:scaleX(1);} } @media (prefers-reduced-motion:reduce) { ._20Jp .AFTs {animation:none;} } @media (max-aspect-ratio:3/2) { ._2iIk { display:none; } }`}</style>
      {saveError && (
        <p role="status" className="save-warning">
          Your game could not be saved. Keep playing and try again.
        </p>
      )}
      <div
        id="root"
        data-testid="tetris-ready"
        data-ready={ready && wipe === null}
        data-status={game.paused ? "paused" : game.piece ? "playing" : game.over ? "over" : "ready"}
        data-score={game.score}
        data-piece-y={game.piece?.y ?? "none"}
        data-sound={game.sound}
      >
        <div
          className="_3Lk6 bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#efcc19] "
          style={appStyle}
        >
          <div className="_1fjB" style={{ transform: dropping ? "translateY(5px)" : "none" }}>
            <div className="_2OLA">
              <div className="DOXx overflow-hidden">
                <span
                  className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden"
                  style={{ width: "40px" }}
                />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span
                  className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden"
                  style={{ width: "40px" }}
                />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
              </div>
              <h1 className="text-[30px] font-normal text-center top-[-12px]">T E T R I S</h1>
              <div className="nVeA right-[-70px]">
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
              </div>
              <div className="nVeA _395z right-auto">
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
              </div>
            </div>
            <div className="_2iZA">
              <div className="_2lJh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9ead86]">
                <div className="_6pVK" data-testid="game-board" aria-label="Tetris board">
                  {(wipe === null
                    ? visibleBoard(game)
                    : Array.from({ length: 20 }, (_, y) =>
                        Array<number>(10).fill(wipe < 20 ? +(y >= 19 - wipe) : +(y > wipe - 20)),
                      )
                  ).map((row, y) => (
                    <p className="w-[220px]" key={y}>
                      {row.map((cell, x) => (
                        <b key={x} className={cell ? "c" : ""} data-filled={cell} />
                      ))}
                    </p>
                  ))}
                </div>
                <div
                  className="_20Jp overflow-hidden text-center"
                  style={{ display: game.piece || wipe !== null ? "none" : "block" }}
                >
                  <div className="bg AFTs _3j_b overflow-hidden" />
                  <p className="left-0 tracking-[6px] leading-[1.4] w-full [font-family:initial] [text-shadow:rgba(255,255,255,0.35)_1px_1px_1px]">
                    {game.over ? "GAME OVER" : "TETRIS"}
                  </p>
                </div>
                <div className="_1deS right-[15px]">
                  <div>
                    <p>{game.piece && game.score < game.max ? "Score" : "Max"}</p>
                    {numbers(game.piece ? game.score : game.max)}
                  </div>
                  <p>{game.piece ? "Cleans" : "Start Line"}</p>
                  {numbers(game.piece ? game.lines : game.startLines)}
                  <p>Level</p>
                  {numbers(game.level, 1)}
                  <p>Next</p>
                  <div className="_3Wmt">
                    {Array.from({ length: 2 }, (_, y) => (
                      <div className="float-right" key={y}>
                        {Array.from({ length: 4 }, (_, x) => (
                          <b key={x} className={SHAPES[game.next]?.[y]?.[x] ? "c" : ""} />
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="_8hag">
                    <div
                      className="bg EHci"
                      style={{ backgroundPosition: game.sound ? "-150px -75px" : "-175px -75px" }}
                    />
                    <div
                      className="bg _37mu"
                      style={{ backgroundPosition: game.paused ? "-75px -75px" : "-100px -75px" }}
                    />
                    <div className="iHKP" aria-label={clock}>
                      {clock.split("").map((char, i) => (
                        <span
                          className="bg"
                          key={i}
                          style={{
                            backgroundPosition:
                              char === ":" ? "-243px -25px" : `${-75 - Number(char) * 14}px -25px`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="J9SA" style={{ marginTop: 20 + filling }}>
            <button
              type="button"
              aria-label="Rotation"
              {...controls("rotate")}
              className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap [top:0px]"
              style={{ left: "374px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(0px,_63px)_scale(1,_2)]" />
              <span className="left-[102px] absolute top-[5px]">Rotation</span>
            </button>
            <button
              type="button"
              aria-label="Down"
              {...controls("down")}
              className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap"
              style={{ top: "180px", left: "374px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(0px,_-71px)_rotate(180deg)_scale(1,_2)]" />
              <span>Down</span>
            </button>
            <button
              type="button"
              aria-label="Left"
              {...controls("left")}
              className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap"
              style={{ top: "90px", left: "284px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(60px,_-12px)_rotate(270deg)_scale(1,_2)]" />
              <span>Left</span>
            </button>
            <button
              type="button"
              aria-label="Right"
              {...controls("right")}
              className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap"
              style={{ top: "90px", left: "464px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(-60px,_-12px)_rotate(90deg)_scale(1,_2)]" />
              <span>Right</span>
            </button>
            <button
              type="button"
              aria-label="Drop (SPACE)"
              {...controls("drop")}
              className="_1pg0 p4fG text-[#111111] leading-[1.6] text-center whitespace-nowrap"
              style={{ top: "100px", left: "52px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <span>Drop (SPACE)</span>
            </button>
            <button
              type="button"
              aria-label="Reset(R)"
              {...controls("reset")}
              className="_1pg0 oW6K text-[#111111] text-[16px] leading-[1.6] text-center whitespace-nowrap [top:0px]"
              style={{ left: "196px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#dd1a1a]" />
              <span>Reset(R)</span>
            </button>
            <button
              type="button"
              aria-pressed={game.sound}
              aria-label="Sound(S)"
              {...controls("sound")}
              className="_1pg0 oW6K text-[#111111] text-[16px] leading-[1.6] text-center whitespace-nowrap [top:0px]"
              style={{ left: "106px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#2dc421]" />
              <span>Sound(S)</span>
            </button>
            <button
              type="button"
              aria-pressed={game.paused}
              aria-label="Pause(P)"
              {...controls("pause")}
              className="_1pg0 oW6K text-[#111111] text-[16px] leading-[1.6] text-center whitespace-nowrap [top:0px]"
              style={{ left: "16px" }}
            >
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#2dc421]" />
              <span>Pause(P)</span>
            </button>
          </div>
          <div className="block">
            <div className="_2iIk bottom-[5%] leading-none right-auto text-center whitespace-nowrap">
              <div className="_2fH- bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(0px,_-3px)_scale(1,_2)]" />
              </div>
              <div className="_I0Q bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(-7px,_3px)_rotate(-90deg)_scale(1,_2)]" />
              </div>
              <div className="_1Pbk bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(0px,_9px)_rotate(180deg)_scale(1,_2)]" />
              </div>
              <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(7px,_3px)_rotate(90deg)_scale(1,_2)]" />
              </div>
            </div>
            <div className="_2iIk _I0Q bottom-[5%] leading-none right-[115%] text-center whitespace-nowrap">
              <p className="text-left">
                <a
                  className="text-site-import-accent cursor-alias text-[30px] relative no-underline z-1"
                  href="https://github.com/chvin/react-tetris"
                  rel="noopener noreferrer"
                  target="_blank"
                  title="View data source"
                >
                  GitHub:
                </a>
                <br />
                <br />
              </p>
              <div className="_3qj_ bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] bottom-[5%] text-[#acc3c1] text-[16px] tracking-[2px] leading-[80px]">
                SPACE
              </div>
            </div>
            <div className="_2iIk _111n cursor-none leading-none right-[115%] text-right whitespace-nowrap">
              <img
                src="data:image/png;base64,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"
                alt="QR code"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
