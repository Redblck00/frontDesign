type GoogleMapProps = {
  location: string;
};

export default function GoogleMap({
  location,
}: GoogleMapProps) {
  const mapUrl =
    `https://www.google.com/maps?q=${encodeURIComponent(
      location
    )}&output=embed`;

  return (
    <section className="bg-[#F9E7EC] px-6 py-24">

      <div className="mx-auto max-w-6xl">

        <div className="mb-10 text-center">

          <p className="text-[10px] uppercase tracking-[0.5em] text-[#A77B83]">
            Find us
          </p>

          <h2 className="mt-4 font-serif text-5xl text-[#694951]">
            Where We Celebrate
          </h2>

        </div>

        <div className="overflow-hidden border border-[#DABDC3] bg-white p-2 shadow-xl">

          <iframe
            src={mapUrl}
            width="100%"
            height="500"
            loading="lazy"
            className="border-0"
            title="Wedding location"
          />

        </div>

      </div>
    </section>
  );
}