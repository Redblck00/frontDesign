"use client";

import { motion } from "framer-motion";

type EnvelopeProps = {
  onOpen: () => void;
};

export default function Envelope({
  onOpen,
}: EnvelopeProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">
      <div className="relative z-20 flex w-full max-w-2xl flex-col items-center text-center">

        {/* Small label */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-5 text-[10px] uppercase tracking-[0.5em] text-[#9B7078]"
        >
          A beautiful beginning
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-serif text-4xl leading-tight text-[#6D4B53] sm:text-6xl"
        >
          THE BEGINNING
          <br />
          OF FOREVER
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-5 text-sm tracking-[0.3em] text-[#A77B83]"
        >
          BRIDE & GROOM
        </motion.p>

        {/* Envelope */}
        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 1,
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            scale: 1.025,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className="group relative mt-16 w-[280px] sm:w-[360px]"
        >
          {/* Glow */}
          <div className="absolute inset-0 -z-10 rounded-3xl bg-white/40 blur-3xl" />

          {/* Envelope */}
          <div className="relative aspect-[1.45/1] overflow-hidden rounded-sm border border-[#DABDC3] bg-[#F9E7EC] shadow-[0_30px_80px_rgba(110,70,80,0.15)]">

            {/* Envelope back */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FBECEF] to-[#F2DDE3]" />

            {/* Paper */}
            <div className="absolute left-[10%] right-[10%] top-[12%] h-[75%] bg-[#FFFDFC] shadow-sm">
              <div className="flex h-full flex-col items-center justify-center">
                <span className="font-serif text-2xl text-[#76535B]">
                  A & B
                </span>

                <span className="mt-2 text-[8px] uppercase tracking-[0.35em] text-[#B08A91]">
                  Wedding Invitation
                </span>
              </div>
            </div>

            {/* Envelope flap */}
            <div
              className="
                absolute
                left-0
                top-0
                z-20
                h-1/2
                w-full
                origin-top
                border-l-[140px]
                border-r-[140px]
                border-t-[100px]
                border-l-transparent
                border-r-transparent
                border-t-[#F3DCE2]
                transition-transform
                duration-700
                group-hover:[transform:rotateX(15deg)]
              "
            />

            {/* Bottom folds */}
            <div className="absolute bottom-0 left-0 h-1/2 w-1/2 border-r-[140px] border-t-[100px] border-r-transparent border-t-[#EFD5DD]" />

            <div className="absolute bottom-0 right-0 h-1/2 w-1/2 border-l-[140px] border-t-[100px] border-l-transparent border-t-[#EFD5DD]" />

            {/* Wax seal */}
            <div className="absolute left-1/2 top-1/2 z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C795A0] bg-[#D9AEB8] text-white shadow-lg">
              <span className="font-serif text-sm">
                A&B
              </span>
            </div>
          </div>

          {/* Open text */}
          <motion.div
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mt-8 text-[10px] uppercase tracking-[0.45em] text-[#8E6870]"
          >
            Tap to Open
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}