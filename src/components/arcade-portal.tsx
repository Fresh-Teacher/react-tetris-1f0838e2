import { getRouteApi, Link, useHydrated } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Blocks, Check, Compass, Gamepad2, Grid2X2, Maximize2, Play, Search, Sparkles, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { filterGames } from "../lib/arcade";

const route = getRouteApi("/");
const categories = ["All games", "Puzzle", "Classic", "Adventure", "Racing", "Action"];

function BlockArt({ small = false }: { small?: boolean }) {
  return <div className={`block-art ${small ? "block-art-small" : ""}`} aria-hidden="true">
    <div className="block-orbit orbit-one" /><div className="block-orbit orbit-two" />
    <div className="tetromino tetromino-purple"><i/><i/><i/><i/></div>
    <div className="tetromino tetromino-lime"><i/><i/><i/><i/></div>
    <div className="tetromino tetromino-peach"><i/><i/><i/><i/></div>
    <span className="art-spark spark-one">✦</span><span className="art-spark spark-two">✦</span>
  </div>;
}

export function ArcadePortal() {
  const { q = "", category = "All games", play } = route.useSearch();
  const navigate = route.useNavigate();
  const hydrated = useHydrated();
  const player = useRef<HTMLDivElement>(null);
  const [fullscreenError, setFullscreenError] = useState("");
  const library = filterGames(q, category);
  const updateCategory = (value: string) => void navigate({ search: prev => ({ ...prev, category: value === "All games" ? undefined : value }) });
  const openGame = () => void navigate({ search: prev => ({ ...prev, play: "tetris" }) });
  const scrollLibrary = () => document.getElementById("game-library")?.scrollIntoView({ behavior: "smooth" });
  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (player.current?.requestFullscreen) await player.current.requestFullscreen();
      else setFullscreenError("Fullscreen is not available in this browser. You can open the game on its own instead.");
    } catch { setFullscreenError("Your browser could not open fullscreen. Try opening the game on its own."); }
  };

  return <div className="arcade-shell" data-testid={hydrated ? "arcade-ready" : undefined}>
    <aside className="arcade-sidebar">
      <Link to="/" search={{}} className="arcade-brand"><span className="brand-mark"><Blocks size={23}/></span>sidequest<span className="brand-period">.</span></Link>
      <p className="nav-caption">YOUR DAILY ESCAPE</p>
      <nav aria-label="Main navigation">
        <button className="side-nav active" onClick={() => { updateCategory("All games"); window.scrollTo({ top: 0, behavior: "smooth" }); }}><Compass size={19}/>Discover<span className="nav-dot"/></button>
        <button className="side-nav" onClick={scrollLibrary}><Grid2X2 size={19}/>All games<small>01</small></button>
      </nav>
      <div className="sidebar-divider"/>
      <p className="nav-caption">EXPLORE BY CATEGORY</p>
      <nav aria-label="Game categories">{categories.slice(1).map((item, i) => <button key={item} onClick={() => { updateCategory(item); scrollLibrary(); }} className={`side-nav ${category === item ? "selected" : ""}`}><span className={`category-icon category-icon-${i}`}>{["◈", "✦", "⌁", "⚑", "ϟ"][i]}</span>{item}</button>)}</nav>
      <div className="sidebar-note"><span className="note-icon"><Gamepad2 size={26}/></span><h3>A little play goes a long way.</h3><p>Take a breath. Take a break.<br/>Make it a sidequest.</p><span className="note-spark">✦</span></div>
      <span className="sidebar-bottom"><span className="status-dot"/>Good games. Good times.</span>
    </aside>
    <div className="arcade-main">
      <header className="arcade-topbar"><span className="topbar-label">A little break from the everyday.</span><label className="arcade-search"><Search size={18}/><input aria-label="Search games" placeholder="Find your next game…" value={q} onChange={e => void navigate({ search: prev => ({ ...prev, q: e.target.value || undefined }), replace: true })}/></label></header>
      <main className="arcade-content">
        <div className="page-intro"><div><div className="eyebrow"><span className="status-dot"/>THE ARCADE IS OPEN</div><h1>Your next play<br/>starts here<span>.</span></h1><p>No downloads. No sign-ups. Just one more round.</p></div><span className="intro-doodle" aria-hidden="true">✳</span></div>
        <section className="featured-game" aria-labelledby="featured-title"><div className="feature-copy"><span className="feature-badge"><Sparkles size={13}/>THE CLASSIC THAT NEVER GETS OLD</span><h2 id="featured-title">Small blocks.<br/>Big obsession.</h2><p>Meet Tetris. The original “just one more<br className="desktop-break"/> game” game. Ready to find your flow?</p><button className="primary-play" onClick={openGame}><Play size={17} fill="currentColor"/>Let’s play<ArrowUpRight size={18}/></button><div className="feature-meta"><span>PUZZLE</span><span>CLASSIC</span><span>KEYBOARD + TOUCH</span></div></div><BlockArt/><span className="feature-number">01 / THE ORIGINALS</span></section>
        <div className="quick-benefits"><span><Zap size={16}/>Instant play</span><span><Check size={16}/>No account needed</span><span><Gamepad2 size={17}/>Desktop & mobile</span></div>
        <section id="game-library" className="game-library" aria-labelledby="library-title"><div className="section-heading"><div><div className="eyebrow">PICK YOUR NEXT SIDEQUEST</div><h2 id="library-title">The game room<span>01</span></h2></div><span className="library-note">A small library. A great place to start.</span></div>
          <div className="category-tabs" role="group" aria-label="Filter games">{categories.map(item => <button key={item} aria-pressed={category === item} className={category === item ? "active" : ""} onClick={() => updateCategory(item)}>{item === "All games" && <Grid2X2 size={14}/>} {item}</button>)}</div>
          <div className="library-layout"><div>{library.length > 0 ? library.map(game => <article className="game-card" key={game.id}><button className="game-card-cover" onClick={openGame} aria-label="Play Tetris"><BlockArt small/><span className="card-badge">THE ORIGINAL</span><span className="cover-word">TETRIS</span><span className="cover-play"><Play size={22} fill="currentColor"/></span></button><div className="game-card-details"><div><h3>{game.title}</h3><p>Puzzle <span>·</span> Classic <span>·</span> Single player</p></div><button onClick={openGame} className="round-arrow" aria-label="Open Tetris player"><ArrowUpRight size={21}/></button></div></article>) : <div className="empty-library"><Search size={28}/><h3>No games found</h3><p>{q ? `No matches for “${q}”.` : `No ${category.toLowerCase()} games yet.`} Tetris is our first sidequest.</p><button onClick={() => void navigate({ search: {} })}>Show all games <ArrowRight size={16}/></button></div>}</div>
          <aside className="how-to"><span className="eyebrow">A QUICK HOW-TO</span><h3>Easy to pick up.<br/>Hard to put down.</h3><p>Stack the blocks. Complete a line.<br/>Make room for one more.</p><div className="control-line"><span><kbd><ArrowLeft size={13}/></kbd><kbd><ArrowRight size={13}/></kbd></span><span>Move your blocks</span></div><div className="control-line"><span><kbd><ArrowUp size={13}/></kbd><kbd><ArrowDown size={13}/></kbd></span><span>Rotate / soft drop</span></div><div className="control-line"><kbd className="space-key">space</kbd><span>Start / hard drop</span></div><div className="touch-tip"><Gamepad2 size={16}/><span>On your phone? Use the game’s<br/>on-screen buttons.</span></div></aside>
          </div>
        </section>
        <section className="closing-note"><div><span className="closing-spark">✦</span><h3>Your high score can wait.<br/><span>The fun starts now.</span></h3></div><button onClick={openGame}>One more round <ArrowRight size={18}/></button></section>
        <footer className="arcade-footer"><span>sidequest<span className="brand-period">.</span> <small>Less scrolling. More playing.</small></span><span>Made for your downtime <Sparkles size={13}/></span></footer>
      </main>
    </div>
    <Dialog open={play === "tetris"} onOpenChange={open => { if (!open) { setFullscreenError(""); void navigate({ search: prev => ({ ...prev, play: undefined }) }); } }}><DialogContent className="arcade-dialog"><DialogTitle className="player-title">Tetris</DialogTitle><DialogDescription className="player-description">Click the game to focus. Press Space or tap Drop to start.</DialogDescription><div className="embedded-player" ref={player}><iframe src="/?game=tetris" title="Tetris game" allow="autoplay; fullscreen" allowFullScreen/><button className="fullscreen-button" onClick={() => void fullscreen()}><Maximize2 size={16}/>Fullscreen</button></div>{fullscreenError && <p role="status">{fullscreenError}</p>}<Link to="/" search={{ game: "tetris" }} target="_blank" className="standalone-link">Open game on its own <ArrowUpRight size={15}/></Link></DialogContent></Dialog>
  </div>;
}
