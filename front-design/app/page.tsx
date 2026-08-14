"use client";

import { useEffect, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import Lenis from "lenis";

import Envelope from "@/components/Envelope";
import FloatingFlowers from "@/components/FloatingFlowers";
import CoupleReveal from "@/components/CoupleReveal";
import Countdown from "@/components/Countdown";
import VenueSection from "@/components/VenueSection";
import GoogleMap from "@/components/GoogleMap";
import RSVP from "@/components/RSVP";
import WeddingFooter from "@/components/WeddingFooter";
import IntroductionDecorations from "@/components/IntroductionDecorations";
import { weddingData } from "@/lib/weddingData";

export default function Home() {
  const [opened, setOpened] =
    useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      syncTouch: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF0F5] text-[#5F4148]">

      <AnimatePresence mode="wait">

        {!opened ? (

          <motion.section
            key="envelope"
            initial={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
              scale: 1.04,
              filter: "blur(12px)",
            }}
            transition={{
              duration: 1.2,
            }}
            className="relative"
          >

            <FloatingFlowers />

            <Envelope
              onOpen={() =>
                setOpened(true)
              }
            />

          </motion.section>

        ) : (

          <motion.section
            key="website"
            initial={{
              opacity: 0,
              y: 40,
              filter: "blur(10px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 1.4,
              delay: 0.3,
            }}
          >

            {/* INTRODUCTION */}

            <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
                <IntroductionDecorations />

              <FloatingFlowers />

              <div className="relative z-20">

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.4,
                  }}
                  className="text-[10px] uppercase tracking-[0.5em] text-[#A77B83]"
                >
                  We are getting married
                </motion.p>

                <motion.h1
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    delay: 0.6,
                    duration: 1,
                  }}
                  className="mt-7 font-serif text-6xl text-[#694951] sm:text-8xl"
                >
                  {weddingData.couple.bride}

                  <span className="mx-4 text-3xl">
                    &
                  </span>

                  {weddingData.couple.groom}
                </motion.h1>

                <motion.p
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    delay: 1,
                  }}
                  className="mt-8 text-sm tracking-[0.35em] text-[#916C74]"
                >
                  {weddingData.wedding.displayDate}
                </motion.p>

                <motion.div
                  animate={{
                    y: [0, 8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="mt-24 text-[9px] uppercase tracking-[0.5em] text-[#B18A91]"
                >
                  Scroll to discover
                </motion.div>

              </div>

            </section>


            {/* COUPLE */}

            <CoupleReveal />


            {/* COUNTDOWN */}

            <Countdown
              targetDate={
                weddingData.wedding.date
              }
            />


            {/* CEREMONY */}

            <VenueSection
              title="Wedding Ceremony"
              subtitle="Where we say I do"
              venues={
                weddingData.ceremony.venues
              }
            />


            {/* RECEPTION */}

            <VenueSection
              title="Reception"
              subtitle="Where we celebrate"
              venues={
                weddingData.reception.venues
              }
            />


            {/* GOOGLE MAP */}

            <GoogleMap
              location="Ulaanbaatar, Mongolia"
            />


            {/* RSVP */}

            <RSVP />


            {/* FOOTER */}

            <WeddingFooter
              date={
                weddingData.wedding.displayDate
              }
              bride={
                weddingData.couple.bride
              }
              groom={
                weddingData.couple.groom
              }
              phone1={
                weddingData.contact.phone1
              }
              phone2={
                weddingData.contact.phone2
              }
              image={
                weddingData.photos.footer
              }
            />

          </motion.section>

        )}

      </AnimatePresence>

    </main>
  );
}