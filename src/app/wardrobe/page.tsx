"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import Navbar from "@/app/components/Navbar"

export default function WardrobePage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const categories = [
    { id: "all", name: "All", icon: "🎨" },
    { id: "tops", name: "Tops", icon: "👕" },
    { id: "bottoms", name: "Bottoms", icon: "👖" },
    { id: "outerwear", name: "Outerwear", icon: "🧥" },
    { id: "formal", name: "Formal", icon: "👔" },
  ]

  const wardrobeItems = [
    { id: 1, name: "Neon Cyber Tee", category: "tops", price: "$49", color: "from-neon-cyan to-neon-blue", rating: 4.9, tryOns: "12.5K" },
    { id: 2, name: "Midnight Hoodie", category: "tops", price: "$89", color: "from-neon-purple to-neon-magenta", rating: 4.8, tryOns: "8.2K" },
    { id: 3, name: "Plasma Jacket", category: "outerwear", price: "$149", color: "from-neon-magenta to-neon-orange", rating: 4.9, tryOns: "15.3K" },
    { id: 4, name: "Neural Blazer", category: "formal", price: "$199", color: "from-neon-green to-neon-cyan", rating: 5.0, tryOns: "6.8K" },
    { id: 5, name: "Quantum Pants", category: "bottoms", price: "$79", color: "from-neon-blue to-neon-purple", rating: 4.7, tryOns: "9.1K" },
    { id: 6, name: "Flux Sweater", category: "tops", price: "$99", color: "from-neon-pink to-neon-purple", rating: 4.8, tryOns: "7.4K" },
    { id: 7, name: "Cyber Joggers", category: "bottoms", price: "$69", color: "from-neon-cyan to-neon-green", rating: 4.6, tryOns: "11.2K" },
    { id: 8, name: "Hologram Shirt", category: "formal", price: "$129", color: "from-neon-orange to-neon-magenta", rating: 4.9, tryOns: "5.6K" },
    { id: 9, name: "Void Bomber", category: "outerwear", price: "$179", color: "from-neon-purple to-neon-pink", rating: 4.8, tryOns: "10.8K" },
    { id: 10, name: "Spectrum Polo", category: "tops", price: "$59", color: "from-neon-green to-neon-blue", rating: 4.7, tryOns: "8.9K" },
    { id: 11, name: "Matrix Trench", category: "outerwear", price: "$249", color: "from-neon-cyan to-neon-magenta", rating: 5.0, tryOns: "4.2K" },
    { id: 12, name: "Data Chinos", category: "bottoms", price: "$89", color: "from-neon-magenta to-neon-purple", rating: 4.6, tryOns: "6.3K" },
  ]

  const filteredItems = activeCategory === "all" 
    ? wardrobeItems 
    : wardrobeItems.filter(item => item.category === activeCategory)

  return (
    <main className="min-h-screen bg-neural-dark text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 cyber-grid opacity-20" />
      
      {/* Floating orbs */}
      <div className="fixed top-40 left-10 w-80 h-80 bg-neon-magenta/15 rounded-full blur-[120px] animate-float" />
      <div className="fixed bottom-20 right-20 w-96 h-96 bg-neon-cyan/15 rounded-full blur-[150px] animate-float" style={{ animationDelay: "2s" }} />
      <div className="fixed top-1/3 right-1/4 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: "4s" }} />

      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <span className="w-2 h-2 bg-neon-magenta rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">AI-Optimized Collection</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-magenta via-neon-purple to-neon-cyan bg-clip-text text-transparent">
                Wardrobe
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore our curated collection of AI-recommended fashion pieces. 
              Each item is optimized for perfect fit predictions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative z-10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-neon-cyan to-neon-magenta text-neural-dark shadow-[0_0_30px_rgba(0,255,255,0.4)]"
                    : "glass hover:bg-white/10"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{category.icon}</span>
                {category.name}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Wardrobe Grid */}
      <section className="relative z-10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className="group glass-card rounded-3xl overflow-hidden cursor-pointer hover:shadow-[0_0_50px_rgba(0,255,255,0.2)] transition-all duration-500"
              >
                {/* Product Image Placeholder */}
                <div className={`relative h-64 bg-gradient-to-br ${item.color} overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ 
                        scale: hoveredItem === item.id ? 1.2 : 1,
                        rotate: hoveredItem === item.id ? 10 : 0
                      }}
                      transition={{ duration: 0.4 }}
                      className="text-8xl opacity-60"
                    >
                      {item.category === "tops" ? "👕" : 
                       item.category === "bottoms" ? "👖" : 
                       item.category === "outerwear" ? "🧥" : "👔"}
                    </motion.div>
                  </div>
                  
                  {/* Overlay on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                    className="absolute inset-0 bg-neural-dark/60 flex items-center justify-center"
                  >
                    <Link href="/tryon">
                      <button className="px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-xl font-bold text-neural-dark hover:scale-105 transition-transform duration-300">
                        Try On Now
                      </button>
                    </Link>
                  </motion.div>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass text-sm font-semibold flex items-center gap-1">
                    <span className="text-yellow-400">⭐</span>
                    {item.rating}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors duration-300">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent">
                      {item.price}
                    </span>
                    <span className="text-gray-400 text-sm flex items-center gap-1">
                      <span className="text-neon-magenta">👁️</span> {item.tryOns} try-ons
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-[3rem] p-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-black text-neon-cyan mb-2">200+</div>
                <div className="text-gray-400">Unique Items</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-neon-magenta mb-2">500K+</div>
                <div className="text-gray-400">Total Try-Ons</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-neon-purple mb-2">98%</div>
                <div className="text-gray-400">Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-neon-green mb-2">24/7</div>
                <div className="text-gray-400">Available</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="bg-gradient-to-r from-neon-orange via-neon-magenta to-neon-purple bg-clip-text text-transparent">
              Can&apos;t Find What You Need?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Our AI can analyze any clothing item. Upload your own and get instant fit predictions!
          </p>
          <Link href="/tryon">
            <button className="px-12 py-5 bg-gradient-to-r from-neon-orange to-neon-magenta rounded-2xl font-bold text-xl text-white hover:shadow-[0_0_50px_rgba(255,107,0,0.5)] transition-all duration-300 hover:scale-105">
              Upload & Try On →
            </button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-bold text-neural-dark">
              NV
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
              Neural Vogue
            </span>
          </Link>
          <div className="flex gap-8 text-gray-400">
            <Link href="/" className="hover:text-neon-cyan transition-colors">Home</Link>
            <Link href="/about" className="hover:text-neon-cyan transition-colors">About</Link>
            <Link href="/tryon" className="hover:text-neon-cyan transition-colors">Try On</Link>
          </div>
          <p className="text-gray-500 text-sm">© 2026 Neural Vogue. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
