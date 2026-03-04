import Link from "next/link";
import {
  FaHome,
  FaHotel,
  FaNewspaper,
  FaInfoCircle,
  FaEnvelope,
} from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-[#1e3a8a] text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Logo or Brand */}
        <div className="text-2xl font-bold tracking-wide mb-2 md:mb-0">
          Global Hotel Affiliate
        </div>

        {/* Navigation Links */}
        <nav className="space-x-6 text-lg font-medium flex items-center">
          <Link
            href="/"
            className="hover:text-cyan-200 transition flex items-center gap-2 group"
          >
            <FaHome className="text-cyan-300 group-hover:scale-110 transition-transform duration-200" />
            <span>Home</span>
          </Link>
          <Link
            href="/hotels"
            className="hover:text-cyan-200 transition flex items-center gap-2 group"
          >
            <FaHotel className="text-cyan-300 group-hover:scale-110 transition-transform duration-200" />
            <span>Hotels</span>
          </Link>
          <Link
            href="/articles"
            className="hover:text-cyan-200 transition flex items-center gap-2 group"
          >
            <FaNewspaper className="text-cyan-300 group-hover:scale-110 transition-transform duration-200" />
            <span>Articles</span>
          </Link>
          <Link
            href="/about"
            className="hover:text-cyan-200 transition flex items-center gap-2 group"
          >
            <FaInfoCircle className="text-cyan-300 group-hover:scale-110 transition-transform duration-200" />
            <span>About</span>
          </Link>
          <Link
            href="/contact"
            className="hover:text-cyan-200 transition flex items-center gap-2 group"
          >
            <FaEnvelope className="text-cyan-300 group-hover:scale-110 transition-transform duration-200" />
            <span>Contact</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}