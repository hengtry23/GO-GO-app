import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen">
      <Image
        src="/images/angkor.jpg"
        alt="Angkor Wat"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-6">
            Discover Cambodia Beautifully
          </h1>

          <p className="text-xl">
            Explore the hidden gems of the Kingdom of Wonder.
          </p>
        </div>
      </div>
    </section>
  );
}