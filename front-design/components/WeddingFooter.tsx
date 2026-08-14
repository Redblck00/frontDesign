import Image from "next/image";

type WeddingFooterProps = {
  date: string;
  bride: string;
  groom: string;
  phone1: string;
  phone2: string;
  image: string;
};

export default function WeddingFooter({
  date,
  bride,
  groom,
  phone1,
  phone2,
  image,
}: WeddingFooterProps) {
  return (
    <footer>

      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">

        <Image
          src={image}
          alt="Wedding"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">

          <p className="text-[10px] uppercase tracking-[0.5em]">
            Together with our families
          </p>

          <h2 className="mt-8 font-serif text-6xl md:text-8xl">
            {bride}
            <span className="mx-3 text-3xl">
              &
            </span>
            {groom}
          </h2>

          <p className="mt-8 text-sm tracking-[0.4em]">
            {date}
          </p>

        </div>

      </section>

      <section className="bg-[#F9E7EC] px-6 py-20 text-center">

        <p className="font-serif text-4xl text-[#694951]">
          {date}
        </p>

        <p className="mt-6 text-[10px] uppercase tracking-[0.4em] text-[#A77B83]">
          Our Wedding Day
        </p>

        <div className="mx-auto mt-10 h-px w-20 bg-[#CFAAB2]" />

        <div className="mt-10 space-y-3 text-sm text-[#795861]">

          <p>
            Wedding Ceremony · 17:00
          </p>

          <p>
            {phone1}
          </p>

          <p>
            {phone2}
          </p>

        </div>

        <p className="mt-16 font-serif text-2xl text-[#795861]">
          We can't wait to celebrate
          <br />
          with you.
        </p>

        <p className="mt-10 text-[9px] uppercase tracking-[0.4em] text-[#A77B83]">
          A & B · Forever Starts Here
        </p>

      </section>

    </footer>
  );
}