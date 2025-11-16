export default function Contact() {
  return (
    <div className="p-10 min-h-screen flex justify-center items-center bg-[#0a0a0a] text-white animate-fadeIn font-[Inter]">
      <div className="w-full max-w-xl bg-[#111] p-10 rounded-xl shadow-xl shadow-black/50 border border-gray-800">
        
        <h1 className="text-3xl font-bold mb-6 tracking-wide text-[#ff7b00]">
          Contact Us
        </h1>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 bg-[#0d0d0d] border border-gray-700 rounded-lg
                       text-white placeholder-gray-500 focus:border-[#ff7b00]
                       focus:ring-2 focus:ring-orange-500/40 transition duration-200"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 bg-[#0d0d0d] border border-gray-700 rounded-lg
                       text-white placeholder-gray-500 focus:border-[#ff7b00]
                       focus:ring-2 focus:ring-orange-500/40 transition duration-200"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-3 bg-[#0d0d0d] border border-gray-700 rounded-lg
                       text-white placeholder-gray-500 focus:border-[#ff7b00]
                       focus:ring-2 focus:ring-orange-500/40 transition duration-200"
          ></textarea>

          <button
            className="w-full p-3 bg-[#ff7b00] text-black font-bold rounded-lg
                       hover:bg-orange-500 hover:scale-[1.03]
                       active:scale-[0.98]
                       transition duration-200 shadow-lg shadow-orange-600/30"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
