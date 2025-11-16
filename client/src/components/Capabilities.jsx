const offerings = [
  {
    title: "Surveillance Drones",
    desc: "High-endurance UAVs for real-time monitoring and intelligence.",
  },
  {
    title: "Combat-Ready UAVs",
    desc: "Military-grade drones built for high-risk operational environments.",
  },
  {
    title: "Autonomous Navigation",
    desc: "AI-powered navigation systems with obstacle avoidance.",
  },
  {
    title: "Industrial Solutions",
    desc: "Precision engineering for agriculture, inspection & logistics.",
  },
];

export default function Capabilities() {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#ff7b00]">
          Our Capabilities
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {offerings.map((item, idx) => (
            <div
              key={idx}
              className="p-6 border border-gray-700 rounded-xl bg-[#0f0f0f] hover:border-[#ff7b00] transition"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
