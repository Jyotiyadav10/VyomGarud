export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black text-white px-6">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-bold">
          Vyom<span className="text-[#ff7b00]">Garud</span>
        </h1>
        <p className="mt-4 text-gray-300 max-w-xl mx-auto text-lg">
          Advanced UAV & Drone Systems Built for Precision, Reliability, and Defense.
        </p>

        <button className="mt-6 px-6 py-3 bg-[#ff7b00] rounded-lg text-black font-semibold hover:bg-orange-600 transition">
          Explore Our Drones
        </button>
      </div>
    </section>
  );
}
