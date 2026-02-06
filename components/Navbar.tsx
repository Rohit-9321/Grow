"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header when scrolling up, hide when scrolling down
      if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > 100) {
        // Only hide after scrolling down 100px to avoid flashing on page load
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`fixed top-0 left-0 w-full py-6 bg-[#EAE4DC] text-black z-50 transition-transform duration-300 ease-in-out ${
      isVisible ? "translate-y-0" : "-translate-y-full"
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 border-2 border-[#1F3A1F] text-[#1F3A1F] hover:bg-[#1F3A1F] hover:text-white transition"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="text-xl leading-none">{isOpen ? "×" : "☰"}</span>
        </button>

        {/* Logo */}
        <div className="text-sm tracking-[0.3em] uppercase">
          Dr. Maya
        </div>

        {/* Right Links */}
        <nav className="hidden md:flex items-center space-x-10 text-sm uppercase tracking-wide">
          <a href="/blog" className="hover:opacity-70 transition">
            Blog
          </a>
          <a href="/contact" className="hover:opacity-70 transition">
            Contact
          </a>
        </nav>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[80px] bg-[#EAE4DC] flex items-center justify-center z-50">
          <nav className="flex flex-col gap-8 text-center text-lg uppercase tracking-wide">
            <a href="/blog" className="hover:opacity-70 transition" onClick={() => setIsOpen(false)}>
              Blog
            </a>
            <a href="/contact" className="hover:opacity-70 transition" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
