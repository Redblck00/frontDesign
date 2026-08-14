"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const photos = [
  {
    src: "/images/couple-1.jpg",
    alt: "Wedding couple",
  },
  {
    src: "/images/couple-2.jpg",
    alt: "Bride and groom",
  },
  {
    src: "/images/couple-3.jpg",
    alt: "Wedding moment",
  },
];

function RevealPhoto({
  src,
  alt,
  index,
}: {
  src: string;
  alt: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const blur = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [12, 0, 0, 10]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.88, 1, 1.08]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [70, -70]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0.25, 1, 1, 0.35]
  );

  return (
    <div
      ref={ref}
      className={`relative h-[65vh] w-full overflow-hidden ${
        index === 1
          ? "md:ml-auto md:w-[72%]"
          : "md:w-[78%]"
      }`}
    >
      <motion.div
        style={{
          scale,
          y,
          filter: useTransform(
            blur,
            (value) => `blur(${value}px)`
          ),
          opacity,
        }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={index === 0}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 80vw"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
    </div>
  );
}

export default function CoupleReveal() {
  return (
    <div className="bg-[#FFF0F5]">

      {/* HERO */}
      {/* <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-[10px] uppercase tracking-[0.55em] text-[#A77B83]"
        >
          We are getting married
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.2,
            duration: 1.2,
          }}
          className="mt-7 font-serif text-6xl text-[#694951] sm:text-8xl"
        >
          A & B
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.6,
            duration: 1,
          }}
          className="mt-6 max-w-md text-sm leading-7 text-[#916C74]"
        >
          Two hearts, one beautiful journey,
          and a lifetime waiting to begin.
        </motion.p>

        <div className="mt-20 text-xs uppercase tracking-[0.4em] text-[#B18A91]">
          Scroll to discover
        </div>
      </section> */}

      {/* FIRST REVEAL */}
      <section className="px-6 pb-40 pt-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-32 grid gap-12 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-[#B1848C]">
                First Reveal
              </p>

              <h2 className="mt-5 font-serif text-5xl leading-tight text-[#694951] md:text-7xl">
                The
                <br />
                Couple
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#916C74] md:ml-auto">
              A collection of moments that brought
              two people together and started a
              beautiful new chapter.
            </p>
          </div>

          {/* Photo 1 */}
          <RevealPhoto
            src={photos[0].src}
            alt={photos[0].alt}
            index={0}
          />

          <div className="grid gap-16 py-32 md:grid-cols-2 md:items-center">

            <div className="order-2 md:order-1">
              <p className="font-serif text-4xl text-[#76535B]">
                “
              </p>

              <p className="max-w-md text-lg leading-9 text-[#795861]">
                And suddenly, every love song
                started making sense.
              </p>

              <div className="mt-8 h-px w-20 bg-[#CFAAB2]" />
            </div>

            <div className="order-1 md:order-2">
              <RevealPhoto
                src={photos[1].src}
                alt={photos[1].alt}
                index={1}
              />
            </div>
          </div>

          {/* Photo 3 */}
          <RevealPhoto
            src={photos[2].src}
            alt={photos[2].alt}
            index={2}
          />
        </div>
      </section>
    </div>
  );
}