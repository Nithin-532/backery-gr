"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Startseite" },
  { href: "/produkte", label: "Produkte" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const navBg =
    isHome && !scrolled
      ? "bg-transparent"
      : "bg-white/95 backdrop-blur-sm border-b border-[#F5E9DC] shadow-sm";

  const textColor =
    isHome && !scrolled ? "text-[#FAF3E0]" : "text-[#3E2F23]";

  const logoColor =
    isHome && !scrolled ? "text-[#FAF3E0]" : "text-[#3E2F23]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className={`flex flex-col leading-none ${logoColor} transition-colors duration-300`}>
              <span className="font-heading text-2xl font-700 tracking-tight">
                Bäckerei
              </span>
              <span className="text-[0.65rem] font-body font-500 tracking-[0.25em] uppercase opacity-80">
                Hoffmann
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link transition-colors duration-300 ${
                    isHome && !scrolled
                      ? "text-[#FAF3E0] hover:text-[#D4A373]"
                      : "text-[#3E2F23] hover:text-[#D4A373]"
                  } ${pathname === link.href ? "text-[#D4A373]" : ""}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/kontakt"
                className={`text-sm font-500 px-5 py-2.5 border transition-all duration-300 tracking-widest uppercase ${
                  isHome && !scrolled
                    ? "border-[#FAF3E0] text-[#FAF3E0] hover:bg-[#FAF3E0] hover:text-[#3E2F23]"
                    : "border-[#3E2F23] text-[#3E2F23] hover:bg-[#3E2F23] hover:text-[#FAF3E0]"
                }`}
              >
                Bestellen
              </Link>
            </nav>

            {/* Mobile burger */}
            <button
              className={`md:hidden flex flex-col gap-1.5 p-2 ${textColor}`}
              onClick={() => setOpen(!open)}
              aria-label="Menü öffnen"
            >
              <motion.span
                animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
                className="block w-6 h-0.5 bg-current origin-center"
              />
              <motion.span
                animate={{ opacity: open ? 0 : 1 }}
                className="block w-6 h-0.5 bg-current"
              />
              <motion.span
                animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
                className="block w-6 h-0.5 bg-current origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-20 z-40 bg-white border-b border-[#F5E9DC] shadow-lg md:hidden"
          >
            <nav className="flex flex-col py-6 px-6 gap-4">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-2 text-base font-500 tracking-wide border-b border-[#F5E9DC] text-[#3E2F23] hover:text-[#D4A373] transition-colors ${
                      pathname === link.href ? "text-[#D4A373]" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: links.length * 0.06 }}
                className="pt-2"
              >
                <Link href="/kontakt" className="btn-primary w-full text-center block">
                  Jetzt bestellen
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
