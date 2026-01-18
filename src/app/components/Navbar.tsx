"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { useState } from "react"

export default function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/tryon", label: "Try On" },
    { href: "/wardrobe", label: "Wardrobe" },
    { href: "/about", label: "About" },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-neon-cyan/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            className="w-11 h-11 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-bold text-neural-dark shadow-lg shadow-neon-cyan/20 group-hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-300"
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            NV
          </motion.div>
          <span className="text-xl font-black bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent hidden sm:block">
            Neural Vogue
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <motion.div
                className={`relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${isActive(link.href)
                  ? "text-neural-dark"
                  : "text-gray-300 hover:text-white"
                  }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isActive(link.href) && (
                  <motion.div
                    layoutId="navbar-active"
                    className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">
            Log In
          </Link>
          <Link href="/signup">
            <motion.button
              className="px-6 py-2.5 font-bold text-neural-dark bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-xl overflow-hidden relative group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Sign Up</span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-magenta to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl glass border border-neon-cyan/30 hover:border-neon-magenta/50 transition duration-300"
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 8 : 0 }}
                className="w-full h-0.5 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full"
              />
              <motion.span
                animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
                className="w-full h-0.5 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full"
              />
              <motion.span
                animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -8 : 0 }}
                className="w-full h-0.5 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-full"
              />
            </div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: mobileMenuOpen ? "auto" : 0,
          opacity: mobileMenuOpen ? 1 : 0
        }}
        className="md:hidden overflow-hidden glass-card border-t border-neon-cyan/10"
      >
        <div className="px-4 py-6 space-y-3">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>
              <div
                className={`px-5 py-3 rounded-xl font-semibold transition-all duration-300 ${isActive(link.href)
                  ? "bg-gradient-to-r from-neon-cyan to-neon-magenta text-neural-dark"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
              >
                {link.label}
              </div>
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
              <div className="w-full px-5 py-3 rounded-xl font-semibold text-center text-gray-300 border border-white/10 hover:bg-white/5 transition-colors">
                Log In
              </div>
            </Link>
            <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full px-5 py-3 font-bold text-neural-dark bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-xl">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  )
}
