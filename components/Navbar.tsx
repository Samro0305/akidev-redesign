import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div>
          <h1 className="text-3xl font-bold text-red-600">
            AKIDEV
          </h1>

          <p className="text-xs text-slate-500">
            Your Value Partner
          </p>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-slate-700">

          <li>
            <a href="#">Home</a>
          </li>

          <li>
            <a href="#services">
              Services
            </a>
          </li>

          <li>
            <Link href="/careers">
              Careers
            </Link>
          </li>

          <li>
            <a href="#contact">
              Contact
            </a>
          </li>

        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="bg-red-600 text-white px-5 py-2 rounded-xl hover:bg-red-700 transition"
        >
          Get Started
        </a>

      </div>
    </nav>
  );
}