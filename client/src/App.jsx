import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Capabilities from "./pages/Capabilities";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-[Inter]">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 bg-[#111] border-b border-gray-800 shadow sticky top-0 z-50">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wider">
          Vyom<span className="text-[#ff7b00]">Garud</span>
        </h1>

        {/* RIGHT SIDE MENU */}
        <div className="flex gap-8">
          <Link 
            to="/" 
            className="hover:text-[#ff7b00] transition tracking-wide"
          >
            Home
          </Link>

          <Link 
            to="/about" 
            className="hover:text-[#ff7b00] transition tracking-wide"
          >
            About
          </Link>

          <Link 
            to="/capabilities" 
            className="hover:text-[#ff7b00] transition tracking-wide"
          >
            Capabilities
          </Link>

          <Link 
            to="/contact" 
            className="hover:text-[#ff7b00] transition tracking-wide"
          >
            Contact
          </Link>
        </div>

      </nav>

      {/* Page Routes */}
      <div className="animate-fadeIn">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

    </div>
  );
}
