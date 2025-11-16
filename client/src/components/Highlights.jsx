const points = [
  "Military-grade reliability & build quality",
  "Advanced autonomy with AI navigation",
  "High-performance systems engineered in India",
];

export default function Highlights() {
  return (
    <section className="bg-[#0d0d0d] text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#ff7b00]">Highlights</h2>

        <ul className="mt-6 space-y-4 text-gray-300 text-lg">
          {points.map((p, i) => (
            <li key={i} className="flex justify-center">
              • {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
