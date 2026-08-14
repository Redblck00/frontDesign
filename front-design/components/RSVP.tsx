"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function RSVP() {
  const [submitted, setSubmitted] =
    useState(false);

  const [name, setName] = useState("");
  const [attendance, setAttendance] =
    useState("accept");

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSubmitted(true);
  }

  return (
    <section className="relative overflow-hidden bg-[#FFF0F5] px-6 py-32">

      <div className="mx-auto max-w-xl">

        <div className="mb-12 text-center">

          <p className="text-[10px] uppercase tracking-[0.5em] text-[#A77B83]">
            Kindly respond
          </p>

          <h2 className="mt-5 font-serif text-6xl text-[#694951]">
            RSVP
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#916C74]">
            We would be delighted to celebrate
            this special day with you.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-7"
        >

          <div>

            <label className="text-[9px] uppercase tracking-[0.3em] text-[#916C74]">
              Your Name
            </label>

            <input
              required
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              className="mt-3 w-full border-b border-[#CFAAB2] bg-transparent px-1 py-4 text-sm outline-none placeholder:text-[#B99AA1]"
              placeholder="Enter your name"
            />

          </div>

          <div>

            <label className="text-[9px] uppercase tracking-[0.3em] text-[#916C74]">
              Will you attend?
            </label>

            <div className="mt-4 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() =>
                  setAttendance("accept")
                }
                className={`border px-4 py-4 text-xs transition ${
                  attendance === "accept"
                    ? "border-[#9F727B] bg-[#F2DCE2]"
                    : "border-[#D8B7BE]"
                }`}
              >
                Joyfully Accept
              </button>

              <button
                type="button"
                onClick={() =>
                  setAttendance("decline")
                }
                className={`border px-4 py-4 text-xs transition ${
                  attendance === "decline"
                    ? "border-[#9F727B] bg-[#F2DCE2]"
                    : "border-[#D8B7BE]"
                }`}
              >
                Regretfully Decline
              </button>

            </div>

          </div>

          <div>

            <label className="text-[9px] uppercase tracking-[0.3em] text-[#916C74]">
              Number of Guests
            </label>

            <select className="mt-3 w-full border-b border-[#CFAAB2] bg-transparent px-1 py-4 text-sm outline-none">

              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>

            </select>

          </div>

          <div>

            <label className="text-[9px] uppercase tracking-[0.3em] text-[#916C74]">
              Message
            </label>

            <textarea
              rows={4}
              className="mt-3 w-full resize-none border-b border-[#CFAAB2] bg-transparent px-1 py-4 text-sm outline-none"
              placeholder="Leave us a message..."
            />

          </div>

          <button
            type="submit"
            className="w-full bg-[#795861] py-5 text-[10px] uppercase tracking-[0.4em] text-white transition hover:bg-[#694951]"
          >
            Send RSVP
          </button>

        </form>

      </div>

      <AnimatePresence>
        {submitted && (
          <RSVPSuccess
            name={name}
            onClose={() =>
              setSubmitted(false)
            }
          />
        )}
      </AnimatePresence>

    </section>
  );
}

function RSVPSuccess({
  name,
  onClose,
}: {
  name: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FFF0F5]/95 px-6 backdrop-blur-sm"
    >

      {/* Decorations */}

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: [-10, 10, -5, 0],
          y: [10, -10, 5, 0],
        }}
        transition={{
          duration: 1.5,
        }}
        className="absolute left-[10%] top-[20%] text-6xl text-[#C99DA6]"
      >
        ✿
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: [0, 15, -10, 0],
        }}
        transition={{
          delay: 0.2,
          duration: 1.5,
        }}
        className="absolute right-[12%] top-[25%] text-5xl text-[#C99DA6]"
      >
        ❀
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="absolute bottom-[20%] left-[18%] text-4xl text-[#D9B8B8]"
      >
        ✾
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
          y: -50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="absolute bottom-[25%] right-[18%] text-5xl text-[#D9B8B8]"
      >
        ❁
      </motion.div>

      {/* Message */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          delay: 0.25,
          duration: 0.8,
        }}
        className="relative z-10 max-w-md text-center"
      >

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#CFAAB2] bg-white/60">

          <span className="font-serif text-3xl text-[#795861]">
            ♥
          </span>

        </div>

        <p className="mt-8 text-[10px] uppercase tracking-[0.5em] text-[#A77B83]">
          Thank you
        </p>

        <h3 className="mt-5 font-serif text-5xl text-[#694951]">
          {name || "Dear Guest"}
        </h3>

        <p className="mt-6 text-sm leading-7 text-[#916C74]">
          Your RSVP has been received.
          <br />
          We can't wait to celebrate
          this beautiful day with you.
        </p>

        <button
          onClick={onClose}
          className="mt-10 border border-[#B9939B] px-8 py-4 text-[9px] uppercase tracking-[0.35em] text-[#795861]"
        >
          Continue
        </button>

      </motion.div>

    </motion.div>
  );
}