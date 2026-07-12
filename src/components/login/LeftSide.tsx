import Image from "next/image";

export default function LeftSection() {
  return (
    <section className="hidden lg:flex relative w-3/5 overflow-hidden">

      <Image
        src="/images.jpg"
        alt="Cambodia"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col justify-between h-full p-16 text-white">

        <Image
      src="/GO_GO_logo.jpg"   // put your logo inside /public folder
      alt="GOGO Logo"
      width={100}
      height={20}
      priority
    />

        <div>

          <h2 className="text-6xl font-bold leading-tight">
            Discover the soul
            <br />
            of the Kingdom.
          </h2>

          <p className="mt-6 max-w-md text-lg text-gray-200">
            Curated journeys through ancient temples,
            vibrant markets and hidden coastal gems.
          </p>

        </div>

        <div className="flex gap-16">

          <div>

            <p className="uppercase text-xs tracking-widest text-gray-300">
              Heritage
            </p>

            <h3 className="mt-2 text-lg">
              Angkor Wat
            </h3>

          </div>

          <div>

            <p className="uppercase text-xs tracking-widest text-gray-300">
              Nature
            </p>

            <h3 className="mt-2 text-lg">
              Koh Rong
            </h3>

          </div>

        </div>

      </div>

    </section>
  );
}