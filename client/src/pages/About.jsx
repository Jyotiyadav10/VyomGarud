export default function About() {
  return (
    <section className="min-h-screen bg-[#0d0d0d] text-white px-8 py-16">
      <div
        className="max-w-4xl mx-auto animate-fadeIn"
      >
        <h1 className="text-4xl font-bold mb-6">
          About <span className="text-[#ff7b00]">VyomGarud</span>
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed">
          VyomGarud is a next-generation UAV and drone systems company focused on 
          delivering <span className="text-[#ff7b00] font-semibold">military-grade precision</span>, 
          high-reliability aerial intelligence, and autonomous aerial solutions.
        </p>

        <p className="text-gray-400 text-lg mt-6 leading-relaxed">
          Our mission is to build advanced drone platforms that empower defense, 
          surveillance, industrial automation, and emergency response sectors.
          With world-class engineering, deep R&D expertise, and cutting-edge 
          autonomy, VyomGarud is shaping the future of unmanned aerial systems.
        </p>

        <div className="mt-10 p-6 border border-gray-700 rounded-xl bg-[#121212]">
          <h2 className="text-2xl font-semibold mb-3 text-[#ff7b00]">Our Focus Areas</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Autonomous drone platforms & navigation systems</li>
            <li>Defense-grade surveillance & ISR solutions</li>
            <li>Industrial inspection & mapping drones</li>
            <li>Custom UAV product development</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

