"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"

interface FloatingInputProps {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
}

export default function FloatingInput({ label, name, value, onChange, type = "text" }: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full px-4 py-4 bg-neural-dark/80 border-2 border-neon-cyan/20 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-neon-cyan/60 transition-all duration-300 focus:shadow-[0_0_20px_rgba(0,255,255,0.15)] peer"
        placeholder={label}
      />
      <label
        className={`absolute left-4 transition-all duration-300 pointer-events-none ${
          isFocused || value 
            ? "-top-2 text-xs bg-neural-dark px-2 rounded text-neon-cyan font-semibold" 
            : "top-4 text-gray-500"
        }`}
      >
        {label}
      </label>
      {isFocused && (
        <motion.div
          layoutId={`input-glow-${name}`}
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{ boxShadow: "0 0 30px rgba(0, 255, 255, 0.1)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.div>
  )
}
