import React, { useState, useEffect } from "react";
import { PhsiLogo } from "./Logos";
import { HeartHandshake, Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Tentang PHSI", href: "#tentang" },
    { label: "3 Pilar", href: "#pilar" },
    { label: "Kutipan Tokoh", href: "#kutipan" },
    { label: "Rumah Cahaya", href: "#rumah-cahaya" },
    { label: "Dewan Pendiri", href: "#pendiri" },
    { label: "Warta & Video", href: "#berita" },
    { label: "Kisah Pahlawan", href: "#nominasi-terbaru" },
  ];

  return (
    <>
      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200 py-3"
            : "bg-white/90 backdrop-blur-sm border-b border-gray-200/80 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a href="#" className="flex items-center group">
              <PhsiLogo light={false} />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-[#163024] hover:bg-[#eef5f0] rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#form-nominasi"
                className="inline-flex items-center gap-2 bg-[#163024] hover:bg-[#0f2319] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-md shadow-sm transition-all border border-[#163024]"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Usulkan Pahlawan</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-gray-700 hover:text-[#163024] hover:bg-gray-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-2 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-semibold uppercase tracking-wider text-gray-700 hover:bg-[#eef5f0] hover:text-[#163024] rounded-md"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-200 flex flex-col gap-2.5">
              <a
                href="#form-nominasi"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-[#163024] hover:bg-[#0f2319] text-white font-bold uppercase tracking-wider text-xs py-3 px-4 rounded-md shadow"
              >
                <HeartHandshake className="w-4 h-4 text-[#d4af37]" />
                <span>Usulkan Pahlawan Hilang Indonesia</span>
              </a>
              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 px-1">
                <span>Domain: phsifoundation.org</span>
                <span className="font-semibold text-[#163024]">@phsifoundation</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
