export default function Capabilities() {
  return (
    <section className="min-h-screen bg-[#0d0d0d] text-white px-8 py-16">
      <h1 className="text-4xl font-bold mb-10 text-center">
        Our <span className="text-[#ff7b00]">Capabilities</span>
      </h1>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-3 max-w-6xl mx-auto">
        
        {/* Card 1 */}
        <div className="p-6 border border-gray-700 bg-[#141414] rounded-xl shadow hover:scale-[1.03] hover:border-[#ff7b00] transition duration-300">
          <h2 className="font-semibold text-2xl mb-3 text-[#ff7b00]">
            Surveillance Drones
          </h2>
          <p className="text-gray-300">
            High-precision monitoring, thermal imaging, and real-time ISR
            intelligence designed for defense & strategic missions.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 border border-gray-700 bg-[#141414] rounded-xl shadow hover:scale-[1.03] hover:border-[#ff7b00] transition duration-300">
          <h2 className="font-semibold text-2xl mb-3 text-[#ff7b00]">
            AI-Powered Analytics
          </h2>
          <p className="text-gray-300">
            Advanced AI models analyze drone data for mapping, object detection,
            threat identification, and predictive intelligence.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-6 border border-gray-700 bg-[#141414] rounded-xl shadow hover:scale-[1.03] hover:border-[#ff7b00] transition duration-300">
          <h2 className="font-semibold text-2xl mb-3 text-[#ff7b00]">
            Custom UAV Engineering
          </h2>
          <p className="text-gray-300">
            Tailor-made drones built for industrial, defense, and commercial
            requirements with robust engineering and precision design.
          </p>
        </div>
      </div>
    </section>
  );
}
