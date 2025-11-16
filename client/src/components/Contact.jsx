export default function Contact() {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-lg mx-auto">
        <h2 className="text-3xl font-bold text-center text-[#ff7b00]">Contact Us</h2>

        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-[#1a1a1a] border border-gray-700 text-white"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-[#1a1a1a] border border-gray-700 text-white"
          />

          <textarea
            rows="4"
            placeholder="Message"
            className="w-full p-3 rounded bg-[#1a1a1a] border border-gray-700 text-white"
          ></textarea>

          <button className="w-full py-3 bg-[#ff7b00] text-black font-semibold rounded hover:bg-orange-600 transition">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
