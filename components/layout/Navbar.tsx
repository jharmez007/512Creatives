"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS } from "@/constants/site";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { useCalendly } from "@/lib/calendly-context";

export  function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { setOpen } = useCalendly();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        
        {/* Logo */}
        <Link href="/" className="font-bold text-lg text-black">
          <Image
            src="/images/logo.png"
            alt="5/12 Creatives"
            width={120}
            height={40}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium text-gray-800 hover:text-primary transition ${
                scrolled
                  ? "text-gray-800"
                  : "text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <button
            onClick={() => setOpen(true)}
            className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition"
          >
            Book a Call
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden ${scrolled ? "text-black" : "text-white"}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <HiOutlineMenuAlt3 size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-screen bg-secondary text-white transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
          <span className="font-bold text-lg">
            <Image
              src="/images/logo2.png"
              alt="5/12 Creatives"
              width={120}
              height={40}
            />
          </span>
          <button onClick={() => setIsOpen(false)}>
            <HiOutlineX size={28} />
          </button>
        </div>

        <div className="flex flex-col gap-6 px-6 mt-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium hover:text-accent transition"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {/* CTA */}
          <button
            className="mt-6 bg-primary text-white text-center py-3 rounded-lg font-medium"
            onClick={() => setOpen(true)}
          >
            Book a Call
          </button>
        </div>
      </div>
    </header>
  );
}