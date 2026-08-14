"use client";

import Image from "next/image";

type Venue = {
  name: string;
  address: string;
  time: string;
  image: string;
  mapQuery: string;
};

type VenueSectionProps = {
  title: string;
  subtitle: string;
  venues: Venue[];
};

export default function VenueSection({
  title,
  subtitle,
  venues,
}: VenueSectionProps) {
  return (
    <section className="bg-[#FFF0F5] px-6 py-28">

      <div className="mx-auto max-w-7xl">

        <div className="mb-12">

          <p className="text-[10px] uppercase tracking-[0.5em] text-[#A77B83]">
            {subtitle}
          </p>

          <h2 className="mt-5 font-serif text-5xl text-[#694951] md:text-7xl">
            {title}
          </h2>

        </div>

        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 scrollbar-hide">

          {venues.map((venue, index) => (
            <div
              key={`${venue.name}-${index}`}
              className="w-[82vw] max-w-[460px] flex-none snap-start sm:w-[420px]"
            >

              <div className="group relative aspect-[4/5] overflow-hidden">

                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">

                  <p className="text-[9px] uppercase tracking-[0.35em] opacity-80">
                    {venue.time}
                  </p>

                  <h3 className="mt-2 font-serif text-3xl">
                    {venue.name}
                  </h3>

                  <p className="mt-3 text-xs opacity-80">
                    {venue.address}
                  </p>

                </div>

              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  venue.mapQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[9px] uppercase tracking-[0.3em] text-[#8F6971]"
              >
                View on Google Maps →
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}