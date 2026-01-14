"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"

export default function HomePage() {
  const features = [
    {
      icon: "🎯",
      title: "AI-Powered Fit",
      description: "Our neural network analyzes your body measurements with 98% accuracy",
      color: "from-neon-cyan to-neon-blue",
      delay: 0.2,
    },
    {
      icon: "⚡",
      title: "Instant Results",
      description: "Get size recommendations in milliseconds, not minutes",
      color: "from-neon-magenta to-neon-pink",
      delay: 0.4,
    },
    {
      icon: "🔮",
      title: "Virtual Preview",
      description: "See how clothes look on you before purchasing",
      color: "from-neon-purple to-neon-magenta",
      delay: 0.6,
    },
    {
      icon: "🛡️",
      title: "Privacy First",
      description: "Your data is encrypted and never stored permanently",
      color: "from-neon-green to-neon-cyan",
      delay: 0.8,
    },
  ]

  const stats = [
    { value: "99.2%", label: "Accuracy Rate", color: "text-neon-cyan" },
    { value: "50K+", label: "Happy Users", color: "text-neon-magenta" },
    { value: "< 1s", label: "Response Time", color: "text-neon-purple" },
    { value: "24/7", label: "Available", color: "text-neon-green" },
  ]

  return (
    <main className="min-h-screen bg-neural-dark text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 cyber-grid opacity-30" />
      
      {/* Floating orbs */}
      <div className="fixed top-20 right-20 w-72 h-72 bg-neon-cyan/20 rounded-full blur-[100px] animate-float" />
      <div className="fixed bottom-20 left-20 w-96 h-96 bg-neon-magenta/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
      <div className="fixed top-1/2 left-1/2 w-64 h-64 bg-neon-purple/15 rounded-full blur-[80px] animate-float" style={{ animationDelay: "4s" }} />

      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-border-dance border"
            >
              <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">Powered by Neural Networks</span>
            </motion.div>

            {/* Main heading */}
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
              <span className="block bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent animate-text-shimmer">
                Fashion Meets
              </span>
              <span className="block bg-gradient-to-r from-neon-magenta via-neon-cyan to-neon-green bg-clip-text text-transparent animate-text-shimmer" style={{ animationDelay: "0.5s" }}>
                Artificial Intelligence
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12"
            >
              Experience the future of online shopping. Our AI analyzes your measurements 
              and recommends the perfect fit, every time.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/tryon">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-xl font-bold text-lg text-neural-dark overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,255,0.5)] hover:scale-105">
                  <span className="relative z-10">Start Virtual Try-On</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-magenta to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </Link>
              <Link href="/about">
                <button className="px-8 py-4 glass rounded-xl font-bold text-lg hover:bg-white/5 transition-all duration-300 border border-neon-cyan/30 hover:border-neon-cyan/60 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]">
                  Learn More →
                </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300"
              >
                <div className={`text-4xl font-black ${stat.color} neon-text-cyan`}>{stat.value}</div>
                <div className="text-gray-400 text-sm mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
                Why Neural Vogue?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We combine cutting-edge AI with fashion expertise to revolutionize your shopping experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: feature.delay }}
                viewport={{ once: true }}
                className="group glass-card p-8 rounded-3xl hover:scale-[1.02] transition-all duration-500 cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-neon-cyan transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
                <div className={`mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r ${feature.color} rounded-full transition-all duration-500`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto glass-card rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-neon-cyan/20 rounded-full blur-[60px]" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-neon-magenta/20 rounded-full blur-[80px]" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-cyan via-white to-neon-magenta bg-clip-text text-transparent">
                Ready to Transform Your Style?
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Join thousands of fashion-forward users who have already discovered the perfect fit with Neural Vogue.
            </p>
            <Link href="/tryon">
              <button className="group relative px-12 py-5 bg-gradient-to-r from-neon-magenta via-neon-purple to-neon-cyan rounded-2xl font-bold text-xl text-white overflow-hidden animate-gradient-shift hover:shadow-[0_0_60px_rgba(139,92,246,0.5)] transition-all duration-300">
                <span className="relative z-10">Try It Free Now</span>
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-bold text-neural-dark">
              NV
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
              Neural Vogue
            </span>
          </div>
          <div className="flex gap-8 text-gray-400">
            <Link href="/about" className="hover:text-neon-cyan transition-colors">About</Link>
            <Link href="/wardrobe" className="hover:text-neon-cyan transition-colors">Wardrobe</Link>
            <Link href="/tryon" className="hover:text-neon-cyan transition-colors">Try On</Link>
          </div>
          <p className="text-gray-500 text-sm">© 2026 Neural Vogue. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
