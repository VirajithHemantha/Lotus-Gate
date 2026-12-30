import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";

import { INVITATION } from "./invitation";
import Details from "./Details";
import Hero from "./Hero";
import Monogram from "./Monogram";
import "./envelope.css";

/* 0 = sealed, 1 = top flap lifting, 2 = scrolling page (hero and sections) */
type Stage = 0 | 1 | 2;

const EASE = [0.65, 0, 0.35, 1] as const;
const SONG = "/music/river-flows-in-you-45s.mp3";

/* Three fixed folds, each catching the light a little differently; the sides lie under the bottom one */
const FOLDS = [
  { id: "left", path: "M0,0 L50.5,59 L0,100 Z", from: "#2a1a17", to: "#33211c" },
  { id: "right", path: "M100,0 L49.5,59 L100,100 Z", from: "#302019", to: "#251613" },
  { id: "bottom", path: "M0,100 L48.4,59.6 Q50,58.3 51.6,59.6 L100,100 Z", from: "#3b2720", to: "#2a1a17" },
];
/* The top flap closes over them, with a gold line just inside its edge */
const TOP_FLAP = "M0,0 H100 L51.8,57.8 Q50,60 48.2,57.8 Z";
const TOP_LINE = "M5.6,2.6 H94.4 L51.4,54.2 Q50,55.9 48.6,54.2 Z";
const FLAP_TIME = 1.5;

/* Guest name from the personalised link: /{name} (or ?to={name}) */
function readGuestName(): string | null {
  const fromQuery = new URLSearchParams(window.location.search).get("to");
  if (fromQuery?.trim()) return fromQuery.trim();

  const segment = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (!segment || segment.includes("/") || /\.html?$/i.test(segment)) return null;

  try {
    return decodeURIComponent(segment).trim() || null;
  } catch {
    return null;
  }
}

export default function WeddingInvitation() {
  const [stage, setStage] = useState<Stage>(0);
  const timers = useRef<number[]>([]);
  const guestName = readGuestName();
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  const playMusic = () => {
    const el = audio.current;
    if (!el) return;
    el.volume = 1; // gentle level is baked into the clip, since iOS ignores volume
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  const toggleMusic = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) playMusic();
    else {
      el.pause();
      setPlaying(false);
    }
  };

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage !== 0) return;
    if (audio.current?.paused) playMusic();
    setStage(1);
    timers.current = [window.setTimeout(() => setStage(2), 1450)];
  };

  const replay = () => {
    timers.current.forEach(clearTimeout);
    setStage(0);
  };

  const opened = stage >= 1;
  const inside = stage === 2;

  return (
    <MotionConfig reducedMotion="user">
      <main className={`scene ${inside ? "is-open" : ""}`}>
        <audio ref={audio} src={SONG} loop preload="auto" />
        {opened && (
          <button
            type="button"
            className="music-btn"
            onClick={toggleMusic}
            aria-label={playing ? "Pause music" : "Play music"}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 18V5l11-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="17" cy="16" r="3" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 18V5l11-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="17" cy="16" r="3" />
                <path d="M3 3l18 18" />
              </svg>
            )}
          </button>
        )}
        <div className="stage" inert={inside}>
          <motion.div
            className="greeting"
            animate={{ opacity: opened ? 0 : 1, y: opened ? -16 : 0 }}
            transition={{ duration: 0.5 }}
          >
            {guestName && <p className="greeting-name">Dear {guestName}</p>}
            <p className="greeting-sub">You are invited</p>
          </motion.div>

          <motion.div
            className="envelope"
            animate={{ y: inside ? "10%" : "0%" }}
            transition={{ duration: inside ? 1.4 : 0, ease: EASE }}
          >
            <div className="env-back" />

            {FOLDS.map(({ id, path, from, to }) => (
              <div key={id} className="env-flap" style={{ zIndex: 3 }}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="env-flap-shape">
                  <linearGradient id={`fold-${id}`} x1="0" y1="0" x2={id === "bottom" ? 0 : 1} y2={id === "bottom" ? 1 : 0}>
                    <stop stopColor={from} />
                    <stop offset="1" stopColor={to} />
                  </linearGradient>
                  <path d={path} fill={`url(#fold-${id})`} className="env-edge" />
                </svg>
              </div>
            ))}

            <motion.div
              className="env-flap"
              style={{ originX: 0.5, originY: 0, transformPerspective: 1600, zIndex: 5 }}
              initial={false}
              animate={{ rotateX: opened ? 180 : 0 }}
              transition={{ duration: opened ? FLAP_TIME : 0, ease: EASE }}
            >
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="env-flap-shape">
                <linearGradient id="flap-front" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#2b1b17" />
                  <stop offset="1" stopColor="#412b23" />
                </linearGradient>
                <path d={TOP_FLAP} fill="url(#flap-front)" className="env-edge" />
                {/* lighter inside of the flap, shown as it passes edge-on */}
                <motion.path
                  d={TOP_FLAP}
                  fill="#583c30"
                  initial={false}
                  animate={{ opacity: opened ? 1 : 0 }}
                  transition={{ duration: 0.1, delay: opened ? FLAP_TIME / 2 - 0.05 : 0 }}
                />
                <path d={TOP_LINE} className="env-gold" />
              </svg>
            </motion.div>

            <div className="env-grain" />

            {/* stays in place while the flap lifts, then glides into the hero (shared layoutId) */}
            {!inside && (
              <div className="env-seal">
                <motion.div layoutId="monogram">
                  <Monogram />
                </motion.div>
              </div>
            )}

            {stage === 0 && (
              <button type="button" className="env-hit" onClick={open} aria-label="Open the invitation" />
            )}
          </motion.div>

          <motion.div
            className="footer"
            animate={{ opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          >
            <button type="button" className="link-btn pulse" onClick={open}>
              Tap to open
            </button>
          </motion.div>
        </div>

        {inside && (
          <>
            <Hero onScroll={() => document.getElementById("invitation")?.scrollIntoView()} />
            <Details guestName={guestName} onClose={replay} />
            <footer className="credit">
              Want a beautiful wedding website like this? Create yours with{" "}
              <a href="https://wa.me/94707819074" target="_blank" rel="noreferrer">
                invitemint
              </a>
            </footer>
          </>
        )}
      </main>
    </MotionConfig>
  );
}
