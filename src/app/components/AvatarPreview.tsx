"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface AvatarPreviewProps {
  imageFile: File | null
}

export default function AvatarPreview({ imageFile }: AvatarPreviewProps) {
  const [preview, setPreview] = useState<string>("")

  useEffect(() => {
    if (imageFile) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(imageFile)
    }
  }, [imageFile])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="glass-card rounded-3xl p-6 hover:shadow-[0_0_40px_rgba(139,92,246,0.2)] transition-all duration-500"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center text-xl">
          🖼️
        </div>
        <h2 className="text-xl font-bold text-white">Preview</h2>
      </div>

      <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-neon-purple/30 bg-neural-dark/80">
        {preview ? (
          <motion.img
            src={preview}
            alt="User preview"
            className="w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center space-y-4">
              <motion.div 
                className="text-7xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                👤
              </motion.div>
              <p className="text-gray-500 text-sm">Upload a photo to preview</p>
            </div>
          </div>
        )}

        {/* Scanning effect overlay */}
        {preview && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-neon-cyan/20 to-transparent pointer-events-none"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Corner decorations */}
        <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-neon-cyan/50 rounded-tl-lg" />
        <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-neon-cyan/50 rounded-tr-lg" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-neon-magenta/50 rounded-bl-lg" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-neon-magenta/50 rounded-br-lg" />
      </div>
    </motion.div>
  )
}
