"use client";
import { useState } from "react";
import { motion } from "motion/react";
import Loader from "./components/loader";
import { FaGlobe } from "react-icons/fa";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onFinish={() => setLoading(false)} />}
      {!loading && (
        <>
          <nav className="fixed w-screen h-screen top-[16px] left-[16px]">
            <p className="text-lg font-light text-white uppercase tracking-[-0.05em]">
              globe™
            </p>
          </nav>
          <div className="flex flex-col min-h-screen items-center justify-center">
            <motion.h1
              className="text-lg font-light text-white uppercase tracking-[-0.05em] will-change-transform"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              LOGO ZOOM LOADER
            </motion.h1>
          </div>
        </>
      )}
    </>
  );
}
