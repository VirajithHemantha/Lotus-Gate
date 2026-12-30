"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, MotionConfig, useScroll, useSpring, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { Maname } from "next/font/google";
import { INVITATION as wedding } from "./invitation";
import RsvpForm from "./Rsvp";
import "./lotus.css";

const maname = Maname({ weight: "400", subsets: ["sinhala", "latin"], variable: "--font-maname" });

function Countdown({ si }: { si: boolean }) {
  const [seconds, setSeconds] = useState<number>();
  useEffect(() => {
    const start = Date.parse(wedding.date.startsAt);
    const tick = () => setSeconds(Math.max(0, Math.ceil((start - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  if (seconds === 0) return null;
  const labels = si ? ["දින", "පැය", "මිනිත්තු", "තත්පර"] : ["Days", "Hours", "Minutes", "Seconds"];
  return <div className="timer">{[86400,3600,60,1].map((unit,i) =>
    <div key={unit}><strong>{seconds === undefined ? "–" :
      String(Math.floor(seconds / unit) % [Infinity,24,60,60][i]).padStart(2,"0")}</strong>{labels[i]}</div>
  )}</div>;
}

type DateParts = { weekday: string; day: string; month: string; year: string };

/* Rises softly into place the first time it is scrolled to */
function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div
    className={className}
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
  >{children}</motion.div>;
}

/* The programme grows down a lotus stem as the page scrolls; a flower opens at each event */
function Programme({ si, page }: { si: boolean; page: RefObject<HTMLElement | null> }) {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ container: page, target: list, offset: ["start 75%", "end 65%"] });
  const grown = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const clipPath = useTransform(grown, value => `inset(0 0 ${(1 - Math.min(1, Math.max(0, value))) * 100}% 0)`);
  return <ol className="agenda" ref={list}>
    <motion.div className="agendaStem" style={{ clipPath }} aria-hidden="true" role="presentation" />
    {wedding.agenda.map(item => <li key={item.en}>
      <motion.i
        initial={{ scale: 0.2, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -28% 0px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
      <Reveal><time>{item.time}</time><span>{si ? item.si : item.en}</span></Reveal>
    </li>)}
  </ol>;
}

export default function LotusInvitation({ dates }: { dates: DateParts[] }) {
  const [si, setSi] = useState(true);
  const [guest, setGuest] = useState("");
  useEffect(() => setGuest(new URLSearchParams(location.search).get("to")?.trim() || ""), []);
  /* the cover stays in front until the button is pressed, then the arch grows and lets the guest in */
  const [opened, setOpened] = useState(false);
  const [coverGone, setCoverGone] = useState(false);
  const page = useRef<HTMLElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const open = () => {
    page.current?.scrollTo({ top: 0, behavior: "instant" });
    setOpened(true);
  };
  useEffect(() => { if (opened) inside.current?.focus({ preventScroll: true }); }, [opened]);
  const { couple, parents, reception } = wedding;
  const date = dates[si ? 0 : 1];
  const names = si ? couple.sinhala : [couple.first, couple.second];
  return <MotionConfig reducedMotion="user"><main ref={page} className={`lotus ${maname.variable} ${opened ? "isOpen" : ""}`} lang={si ? "si" : "en"}>
    <nav aria-label="Language">
      <button aria-pressed={si} onClick={() => setSi(true)}>සිං</button>
      <button aria-pressed={!si} onClick={() => setSi(false)}>EN</button>
    </nav>
    {!coverGone && <motion.section
      className="lotusCover"
      inert={opened}
      initial={false}
      animate={{ opacity: opened ? 0 : 1 }}
      transition={{ duration: 0.7, delay: 0.95 }}
      onAnimationComplete={() => { if (opened) setCoverGone(true); }}
    >
      <div className="arch">
        <motion.div
          className="archPanel"
          initial={false}
          animate={{ scale: opened ? 7 : 1 }}
          transition={{ duration: 1.5, ease: [0.7, 0, 0.3, 1] }}
        />
        <motion.div
          className="archText"
          initial={false}
          animate={{ opacity: opened ? 0 : 1, scale: opened ? 1.12 : 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
        <img className="crest" src="/images/lotus-trio.png" alt="" />
        <p className="eyebrow">{si ? "ඔබට ආරාධනා!" : "You're invited"}</p>
        <h1>{si ? couple.sinhala[0] : couple.first}<small>{si ? "සහ" : "&"}</small>{si ? couple.sinhala[1] : couple.second}</h1>
        <div className="divider" aria-hidden="true">◆</div>
        <p>{guest && <>{guest}<br/></>}{si ? "අපේ මංගල දිනයේ සතුට බෙදාගන්න අප හා එක්වන්න" : "Join us as we celebrate our wedding day"}</p>
        <button type="button" className="openInvite" onClick={open}>{si ? "ආරාධනාව බලන්න" : "Open invitation"}</button>
        </motion.div>
      </div>
    </motion.section>}
    <div ref={inside} className="inside" inert={!opened} tabIndex={-1}>
    <section id="invitation" className="welcome">
      <img className="portrait" src="/images/10.png" alt="" />
      <h2>{si ? "සුහද ආරාධනා" : "Our wedding"}</h2>
      <p>{si ? "අපේ දෙමාපියන්ගේ ආශිර්වාදයෙන් අපි යුග දිවියට පිවිසෙමු. ඒ සොඳුරු මොහොතේ අප සමඟ රැඳෙන්නට ඔබට ආදරයෙන් ඇරයුම් කරමු." : "Together with our families, we invite you to share in the joy of our marriage."}</p>
    </section>

    <section className="curve when">
      <Reveal>
        <h2 className="dateRow">
          <span>{date.weekday}</span>
          <strong>{date.day}</strong>
          <span>{date.month}<br/>{date.year}</span>
        </h2>
      </Reveal>
      <Reveal><Countdown si={si}/></Reveal>
    </section>

    <section className="curve">
      <Reveal><h2>{si ? "අපේ දෙමාපියන්" : "Our parents"}</h2></Reveal>
      {parents.map((family, i) => {
        const lines = si ? family.si : family.en;
        /* Sinhala reads "… ආදරණීය පුත් රුවන්"; English puts the name first */
        return <Reveal className="family" key={names[i]}>
          <div>
            {!si && <h3>{names[i]}</h3>}
            <p>{lines[0]}<br/>{lines[1]}</p>
            {si && <h3>{names[i]}</h3>}
          </div>
          <i aria-hidden="true"/>
        </Reveal>;
      })}
    </section>

    <section className="curve where">
      <Reveal><h2>{si ? "වේලාව සහ ස්ථානය" : "Time & place"}</h2></Reveal>
      <Reveal className="venue">
        <p>{si ? "මංගල උත්සවය" : "Reception"}</p>
        <strong>{reception.time}</strong>
        <h3>{reception.venue}</h3>
        <p>{reception.hall}</p>
        <a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(reception.venue+", Sri Lanka")} target="_blank" rel="noreferrer">
          <MapPin size={16}/>{si ? "සිතියම බලන්න" : "View map"}
        </a>
      </Reveal>
    </section>

    <section className="curve">
      <Reveal><h2>{si ? "වැඩසටහන" : "Programme"}</h2></Reveal>
      <Programme si={si} page={page}/>
    </section>

    <section className="curve reply">
      <Reveal className="replyCard">
        <h2>{si ? "පැමිණීම තහවුරු කරන්න" : "RSVP"}</h2>
        <RsvpForm key={guest} defaultName={guest} si={si}/>
      </Reveal>
      <Reveal className="closing">
        <img src="/images/couple-kiss.webp" width={670} height={844} alt="" />
        <p>{names[0]} {si ? "සහ" : "&"} {names[1]}</p>
      </Reveal>
    </section>
    <footer className="lotusCredit">
      Want a beautiful wedding website like this? Create yours with{" "}
      <a href="https://wa.me/94707819074" target="_blank" rel="noreferrer">invitemint</a>
    </footer>
    </div>
  </main></MotionConfig>;
}
