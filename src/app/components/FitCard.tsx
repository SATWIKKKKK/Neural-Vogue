"use client"

import { motion } from "framer-motion"

interface FitCardProps {
  prediction: {
    size: string
    accuracy: string
    comfort: string
  }
  outfitName: string
}

export default function FitCard({ prediction, outfitName }: FitCardProps) {
  const metrics = [
    {
      label: "Recommended Size",
      value: prediction.size,
      icon: "📏",
      gradient: "from-neon-cyan/20 to-neon-cyan/5",
      borderColor: "border-neon-cyan/30",
      glowColor: "shadow-[0_0_25px_rgba(0,255,255,0.2)]",
      textColor: "text-neon-cyan",
    },
    {
      label: "Fit Accuracy",
      value: prediction.accuracy,
      icon: "🎯",
      gradient: "from-neon-magenta/20 to-neon-magenta/5",
      borderColor: "border-neon-magenta/30",
      glowColor: "shadow-[0_0_25px_rgba(255,0,128,0.2)]",
      textColor: "text-neon-magenta",
    },
    {
      label: "Comfort Level",
      value: prediction.comfort,
      icon: "☁️",
      gradient: "from-neon-purple/20 to-neon-purple/5",
      borderColor: "border-neon-purple/30",
      glowColor: "shadow-[0_0_25px_rgba(139,92,246,0.2)]",
      textColor: "text-neon-purple",
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-3xl p-8"
    >
      {/* Header with gradient text */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-magenta/20 flex items-center justify-center">
          <span className="text-2xl">✨</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-neon-cyan to-neon-magenta bg-clip-text text-transparent">
            {outfitName}
          </h3>
          <p className="text-sm text-gray-400">Fit Analysis Results</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {metrics.map((metric, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: idx * 0.15 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className={`relative bg-gradient-to-br ${metric.gradient} p-6 rounded-2xl border ${metric.borderColor} text-center group hover:${metric.glowColor} transition-all duration-300 overflow-hidden`}
          >
            {/* Animated background glow */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t ${metric.gradient}`} />
            
            <motion.div 
              className="text-4xl mb-3 relative z-10"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
            >
              {metric.icon}
            </motion.div>
            <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider relative z-10">{metric.label}</p>
            <p className={`text-2xl font-bold ${metric.textColor} relative z-10`}>{metric.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Recommendation Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative p-6 rounded-2xl bg-gradient-to-r from-neon-green/10 via-neon-cyan/10 to-neon-magenta/10 border border-neon-green/30 overflow-hidden"
      >
        {/* Success icon */}
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-neon-green/10 rounded-full blur-2xl" />
        
        <div className="flex items-start gap-4 relative z-10">
          <div className="w-10 h-10 rounded-full bg-neon-green/20 flex items-center justify-center shrink-0">
            <motion.span 
              className="text-xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ✓
            </motion.span>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-neon-green mb-2">Perfect Match Found!</h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              This <span className="text-white font-medium">{outfitName}</span> is{" "}
              <span className="text-neon-magenta font-bold">{prediction.accuracy}</span> accurate for your body type. 
              We recommend size <span className="text-neon-cyan font-bold">{prediction.size}</span> with an expected{" "}
              <span className="text-neon-purple font-bold">{prediction.comfort}</span> comfort level.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
