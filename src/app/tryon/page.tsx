"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useState } from "react"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"
import FloatingInput from "@/app/components/FloatingInput"
import OutfitCarousel from "@/app/components/OutfitCarousel"
import AvatarPreview from "@/app/components/AvatarPreview"
import FitCard from "@/app/components/FitCard"

interface FitPrediction {
  size: string
  accuracy: string
  comfort: string
}

export default function TryOnPage() {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    shoulder: "",
    chest: "",
    waist: "",
  })

  const [selectedOutfit, setSelectedOutfit] = useState(0)
  const [fitPrediction, setFitPrediction] = useState<FitPrediction | null>(null)
  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setImageFile(e.target.files[0])
    }
  }

  const handleGetFitPrediction = async () => {
    setLoading(true)
    try {
      // Get token from storage
      const userInfo = localStorage.getItem('userInfo')
      const token = userInfo ? JSON.parse(userInfo).token : null

      const response = await fetch("/api/try-on", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token ? `Bearer ${token}` : ""
        },
        body: JSON.stringify({ ...formData, outfit: selectedOutfit, productId: "mock-product-id" }), // Added productId mock
      })
      const data = await response.json()

      // Adapt backend response to frontend state if needed
      // Backend returns: session object with fitScore, etc.
      // Frontend expects: { size, accuracy, comfort }
      // Let's manually map it if backend names differ, or just use data directly if they match enough.
      // Backend: { fitScore: number, sizeRecommendation: string, confidenceScore: number }

      setFitPrediction({
        size: data.sizeRecommendation || "M",
        accuracy: data.fitScore ? `${data.fitScore}% Match` : "85% Match",
        comfort: "Perfect Fit" // Mocked on frontend for now
      })
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const outfits = [
    { id: 0, name: "T-Shirt", color: "from-neon-cyan to-neon-blue" },
    { id: 1, name: "Hoodie", color: "from-neon-purple to-neon-magenta" },
    { id: 2, name: "Formal Shirt", color: "from-neon-green to-neon-cyan" },
    { id: 3, name: "Jacket", color: "from-neon-orange to-neon-magenta" },
    { id: 4, name: "Sweater", color: "from-neon-pink to-neon-purple" },
  ]

  return (
    <main className="min-h-screen bg-neural-dark text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 cyber-grid opacity-20" />

      {/* Floating orbs */}
      <div className="fixed top-40 right-10 w-80 h-80 bg-neon-magenta/15 rounded-full blur-[120px] animate-float" />
      <div className="fixed bottom-20 left-10 w-96 h-96 bg-neon-cyan/15 rounded-full blur-[150px] animate-float" style={{ animationDelay: "3s" }} />
      <div className="fixed top-1/3 left-1/4 w-48 h-48 bg-neon-purple/20 rounded-full blur-[80px] animate-float" style={{ animationDelay: "1.5s" }} />

      <Navbar />

      <div className="relative z-10 pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">AI Analysis Ready</span>
            </motion.div>

            <h1 className="text-5xl lg:text-7xl font-black mb-4">
              <span className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent">
                Virtual Try-On
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Upload your photo, enter your measurements, and see how clothes fit instantly with our AI-powered system.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Measurements Card */}
              <div className="glass-card rounded-3xl p-8 hover:shadow-[0_0_40px_rgba(0,255,255,0.1)] transition-all duration-500">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-2xl">
                    📏
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Body Measurements</h2>
                    <p className="text-gray-400 text-sm">Enter your measurements in centimeters</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <FloatingInput
                    label="Height (cm)"
                    name="height"
                    value={formData.height}
                    onChange={handleInputChange}
                    type="number"
                  />
                  <FloatingInput
                    label="Weight (kg)"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    type="number"
                  />
                  <FloatingInput
                    label="Shoulder (cm)"
                    name="shoulder"
                    value={formData.shoulder}
                    onChange={handleInputChange}
                    type="number"
                  />
                  <FloatingInput
                    label="Chest (cm)"
                    name="chest"
                    value={formData.chest}
                    onChange={handleInputChange}
                    type="number"
                  />
                  <div className="col-span-2">
                    <FloatingInput
                      label="Waist (cm)"
                      name="waist"
                      value={formData.waist}
                      onChange={handleInputChange}
                      type="number"
                    />
                  </div>
                </div>
              </div>

              {/* Image Upload Card */}
              <div className="glass-card rounded-3xl p-8 hover:shadow-[0_0_40px_rgba(255,0,128,0.1)] transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-magenta to-neon-pink flex items-center justify-center text-2xl">
                    📸
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Upload Photo</h2>
                    <p className="text-gray-400 text-sm">Optional: for visual preview</p>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="imageUpload"
                  />
                  <label
                    htmlFor="imageUpload"
                    className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-neon-magenta/40 rounded-2xl cursor-pointer hover:border-neon-cyan/60 hover:bg-neon-cyan/5 transition-all duration-300 group"
                  >
                    <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {imageFile ? "✅" : "☁️"}
                    </div>
                    <span className="text-neon-cyan font-semibold">
                      {imageFile ? imageFile.name : "Click to upload"}
                    </span>
                    <p className="text-gray-500 text-xs mt-1">PNG, JPG up to 10MB</p>
                  </label>
                </div>
              </div>

              {/* Analyze Button */}
              <motion.button
                onClick={handleGetFitPrediction}
                disabled={loading || !formData.height || !formData.weight || !formData.chest || !formData.waist || !formData.shoulder}
                className="w-full py-5 px-8 font-bold text-xl uppercase tracking-wider bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta text-neural-dark rounded-2xl overflow-hidden relative group hover:shadow-[0_0_50px_rgba(0,255,255,0.5)] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed animate-gradient-shift"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-3 border-neural-dark/30 border-t-neural-dark rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      🧠 Get AI Fit Prediction
                    </>
                  )}
                </span>
              </motion.button>
            </motion.div>

            {/* Preview Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Avatar Preview */}
              <AvatarPreview imageFile={imageFile} />

              {/* Outfit Selection */}
              <div className="glass-card rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple to-neon-magenta flex items-center justify-center text-xl">
                    👕
                  </div>
                  <h3 className="text-xl font-bold text-white">Select Outfit Type</h3>
                </div>
                <OutfitCarousel
                  outfits={outfits}
                  selectedOutfit={selectedOutfit}
                  onSelectOutfit={setSelectedOutfit}
                />
              </div>

              {/* Fit Prediction Card */}
              {fitPrediction && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <FitCard prediction={fitPrediction} outfitName={outfits[selectedOutfit].name} />
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Quick Tips */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 glass-card rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent">
              💡 Measurement Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <span className="text-3xl">📏</span>
                <div>
                  <h4 className="font-semibold text-white mb-1">Height & Weight</h4>
                  <p className="text-gray-400 text-sm">Stand straight without shoes for accurate height. Use a calibrated scale for weight.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl">👔</span>
                <div>
                  <h4 className="font-semibold text-white mb-1">Chest & Shoulder</h4>
                  <p className="text-gray-400 text-sm">Measure around the fullest part of your chest. Shoulder width is from edge to edge.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl">📐</span>
                <div>
                  <h4 className="font-semibold text-white mb-1">Waist</h4>
                  <p className="text-gray-400 text-sm">Measure at your natural waistline, usually at or just above your belly button.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-white/10 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-bold text-sm text-neural-dark">
              NV
            </div>
            <span className="font-bold bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
              Neural Vogue
            </span>
          </Link>
          <p className="text-gray-500 text-sm">© 2026 Neural Vogue. AI-Powered Fashion.</p>
        </div>
      </footer>
    </main>
  )
}
