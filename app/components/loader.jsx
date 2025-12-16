"use client";
import { motion, useAnimate } from "motion/react";
import { useEffect, useRef } from "react";
import { FaGlobe } from "react-icons/fa";

export default function Loader({ onFinish }) {
  const [scope, animate] = useAnimate();
  const pRef = useRef(null);
  const starRef = useRef(null);

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  useEffect(() => {
    async function runAnim() {
      const p = pRef.current;
      const star = starRef.current;
      const rect = p.getBoundingClientRect();

      await wait(600);

      animate(
        star,
        { x: 0, y: -450, rotate: 90 },
        { duration: 1.1, ease: [0.76, 0, 0.24, 1] }
      );

      await animate(
        p,
        { x: -rect.left + 16, y: -rect.top + 15 },
        { duration: 1.1, ease: [0.76, 0, 0.24, 1] }
      );

      /* !!! */
      await animate(
        star,
        { fontSize: "125px", scale: 28, rotate: 180 },
        { duration: 1.5, ease: [0.76, 0, 0.24, 1] }
      );

      onFinish?.();
    }

    runAnim();
  }, []);

  return (
    <div
      ref={scope}
      className="fixed inset-0 w-screen h-screen z-100 overflow-hidden"
    >
      <div className="loader-bg absolute inset-0 bg-white flex items-center justify-center">
        <motion.div ref={pRef} className="fixed z-100 mix-blend-exclusion">
          <motion.p
            className="text-lg font-light text-white uppercase tracking-[-0.05em]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            globe™
          </motion.p>
        </motion.div>
        <motion.p
          ref={starRef}
          className="fixed z-90"
          initial={{ opacity: 0, bottom: 25 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* important keep the font-size in EM */}
          <FaGlobe className="text-black text-[1.5em]" />
        </motion.p>
      </div>
    </div>
  );
}
