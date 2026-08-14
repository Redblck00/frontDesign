"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type CountdownProps = {
  targetDate: string;
};

function calculateTimeLeft(
  targetDate: string
): TimeLeft {
  const difference =
    new Date(targetDate).getTime() -
    new Date().getTime();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ),

    hours: Math.floor(
      (difference /
        (1000 * 60 * 60)) %
        24
    ),

    minutes: Math.floor(
      (difference /
        (1000 * 60)) %
        60
    ),

    seconds: Math.floor(
      (difference / 1000) % 60
    ),
  };
}

function formatNumber(value: number) {
  return value.toString().padStart(2, "0");
}

export default function Countdown({
  targetDate,
}: CountdownProps) {
  const [timeLeft, setTimeLeft] =
    useState<TimeLeft>(
      calculateTimeLeft(targetDate)
    );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(
        calculateTimeLeft(targetDate)
      );
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [targetDate]);

  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#F9E7EC] px-6">

      <div className="absolute left-[8%] top-[15%] text-4xl text-[#C99DA6]/30">
        ✿
      </div>

      <div className="absolute right-[10%] bottom-[20%] text-5xl text-[#C99DA6]/30">
        ❀
      </div>

      <div className="relative z-10 text-center">

        <p className="text-[10px] uppercase tracking-[0.5em] text-[#A77B83]">
          Counting down to forever
        </p>

        <h2 className="mt-6 font-serif text-5xl text-[#694951] md:text-7xl">
          Until We Say
          <br />
          I Do
        </h2>

        <div className="mt-14 grid grid-cols-4 gap-3 sm:gap-8">

          <TimeBox
            value={timeLeft.days}
            label="Days"
          />

          <TimeBox
            value={timeLeft.hours}
            label="Hours"
          />

          <TimeBox
            value={timeLeft.minutes}
            label="Minutes"
          />

          <TimeBox
            value={timeLeft.seconds}
            label="Seconds"
          />

        </div>
      </div>
    </section>
  );
}

function TimeBox({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="min-w-0">

      <div className="flex h-20 w-16 items-center justify-center border border-[#D8B7BE] bg-white/40 sm:h-28 sm:w-28">

        <span className="font-serif text-2xl text-[#694951] sm:text-4xl">
          {formatNumber(value)}
        </span>

      </div>

      <p className="mt-3 text-[8px] uppercase tracking-[0.3em] text-[#A77B83] sm:text-[10px]">
        {label}
      </p>

    </div>
  );
}