import React, { useState } from "react";
import { Menu, X, Search, User, ChevronDown, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

// Premium light-mode navbar for "InternSetu"
// Single-file React component — Tailwind CSS required in your project

export default function InternSetuNavbar({
  brand = "InternSetu",
  links = [
    { name: "Home", href: "/" },
    { name: "Internships", href: "#" },
    { name: "Companies", href: "#" },
    { name: "Resources", href: "#" },
  ],
  cta = { text: "Post Internship", href: "#" },
}) {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("light"); // light-only design, but toggle visually available

  return (
    <header className="w-full bg-white/70 backdrop-blur-md border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* left: logo */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-3">
              <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-400 p-2 shadow-lg">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="6" fill="white" opacity="0.06" />
                  <path d="M6 12h12M12 6v12" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col leading-4">
                <span className="text-lg font-semibold text-gray-800">{brand}</span>
                <span className="-mt-1 text-xs text-gray-400">Internships • Mentorship</span>
              </div>
            </a>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center space-x-1">
              {links.map((l) => (
                <Link
                  key={l.name}
                  to={l.href}
                  className="relative px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition"
                >
                  {l.name}
                </Link>
              ))}

              {/* Example of dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen((p) => !p)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                  aria-haspopup="true"
                  aria-expanded={profileOpen}
                >
                  More <ChevronDown size={14} />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="absolute left-0 mt-2 w-44 rounded-xl bg-white border border-gray-100 shadow-lg p-2 z-30"
                    >
                      <a href="#" className="block px-3 py-2 text-sm text-gray-600 rounded hover:bg-gray-50">Blog</a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-600 rounded hover:bg-gray-50">Events</a>
                      <a href="#" className="block px-3 py-2 text-sm text-gray-600 rounded hover:bg-gray-50">About us</a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          </div>

          {/* center: search (desktop) */}
          <div className="flex-1 px-6 hidden md:flex justify-center">
            <div className="w-full max-w-lg">
              <label className="relative block">
                <span className="sr-only">Search</span>
                <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <Search size={16} />
                </span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white/60 py-2 pl-10 pr-4 text-sm placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  placeholder="Search internships, companies, skills..."
                />
              </label>
            </div>
          </div>

          {/* right: actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-gray-100 px-3 py-2 text-sm bg-white"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Sun size={16} /> : <Moon size={16} />}
              <span className="text-xs text-gray-600">{theme === "light" ? "Light" : "Dark"}</span>
            </button>

            <a
              href={cta.href}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transform transition"
            >
              {cta.text}
            </a>

            {/* user avatar */}
            <div className="relative">
              <button className="flex items-center gap-2 rounded-full bg-white border border-gray-100 p-1.5 shadow-sm" onClick={() => setProfileOpen((p) => !p)}>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-rose-400 to-orange-300 flex items-center justify-center text-white font-semibold">AB</div>
              </button>
            </div>

            {/* mobile menu button */}
            <button
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 bg-white border border-gray-100"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3 border-t border-gray-100 bg-white">
              <div className="block">
                <label className="relative block">
                  <span className="sr-only">Search</span>
                  <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search size={16} />
                  </span>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm placeholder-gray-400"
                    placeholder="Search internships, companies, skills..."
                  />
                </label>
              </div>

              <div className="space-y-1">
                {links.map((l) => (
                  <a key={l.name} href={l.href} className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50">
                    {l.name}
                  </a>
                ))}
              </div>

              <div className="pt-2">
                <a href={cta.href} className="block w-full text-center rounded-lg bg-gradient-to-r from-indigo-600 to-pink-500 px-4 py-2 text-sm font-semibold text-white">
                  {cta.text}
                </a>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <a href="#" className="flex items-center gap-3 px-1 py-2 rounded-lg hover:bg-gray-50">
                  <User size={18} />
                  <div className="text-sm">
                    <div className="font-medium text-gray-800">Akash Babu</div>
                    <div className="text-xs text-gray-500">Student • Developer</div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
