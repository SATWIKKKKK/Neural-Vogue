"use client"

import { motion } from "framer-motion"

interface OutfitCarouselProps {
  outfits: Array<{ id: number; name: string; color: string }>
  selectedOutfit: number
  onSelectOutfit: (id: number) => void
}

export default function OutfitCarousel({ outfits, selectedOutfit, onSelectOutfit }: OutfitCarouselProps) {
  const getIcon = (name: string) => {
    if (name.toLowerCase().includes("shirt") || name.toLowerCase().includes("tee")) return "👕"
    if (name.toLowerCase().includes("hoodie") || name.toLowerCase().includes("sweater")) return "🧥"
    if (name.toLowerCase().includes("jacket")) return "🧥"
    if (name.toLowerCase().includes("formal") || name.toLowerCase().includes("blazer")) return "👔"
    return "👕"
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {outfits.map((outfit) => (
          <motion.button
            key={outfit.id}
            onClick={() => onSelectOutfit(outfit.id)}
            className={`relative p-4 rounded-2xl font-semibold transition-all duration-300 overflow-hidden group ${
              selectedOutfit === outfit.id
                ? "ring-2 ring-neon-cyan shadow-[0_0_25px_rgba(0,255,255,0.3)]"
                : "hover:bg-white/5"
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Background gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${outfit.color} transition-opacity duration-300 ${
                selectedOutfit === outfit.id ? "opacity-20" : "opacity-0 group-hover:opacity-10"
              }`}
            />

            {/* Icon */}
            <motion.div
              className="text-3xl mb-2 mx-auto"
              animate={{
                scale: selectedOutfit === outfit.id ? [1, 1.1, 1] : 1,
              }}
              transition={{ duration: 0.5, repeat: selectedOutfit === outfit.id ? Infinity : 0, repeatDelay: 1 }}
            >
              {getIcon(outfit.name)}
            </motion.div>

            <span className={`relative z-10 text-sm ${
              selectedOutfit === outfit.id ? "text-neon-cyan font-bold" : "text-gray-400"
            }`}>
              {outfit.name}
            </span>

            {/* Selection indicator */}
            {selectedOutfit === outfit.id && (
              <motion.div
                layoutId="outfit-indicator"
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
