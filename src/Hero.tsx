import { motion } from "framer-motion";

import { INVITATION } from "./invitation";
import Monogram from "./Monogram";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] as const },
});

/* Full-screen opening page; fades in over the envelope while the monogram glides up from it */
export default function Hero({ onScroll }: { onScroll: () => void }) {
  const { couple, date } = INVITATION;

  return (
    <section className="hero">
      <motion.div
        className="hero-bg-fade"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />
      <div className="hero-inner">
        <motion.div className="hero-mark" layoutId="monogram" transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}>
          <Monogram />
        </motion.div>
        <div>
          <motion.h1 className="hero-names" {...rise(1.3)}>
            {couple.first} <span className="hero-amp">&amp;</span> {couple.second}
          </motion.h1>
          <motion.p className="hero-date" {...rise(1.6)}>
            {date.weekday}, {date.day} {date.monthYear}
          </motion.p>
        </div>
      </div>

      <motion.div {...rise(2)}>
        <button type="button" className="link-btn" onClick={onScroll}>
          Scroll down
        </button>
      </motion.div>
    </section>
  );
}
