"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"

export default function AboutPage() {
  const team = [
    {
      name: "Neural Engine",
      role: "AI Core",
      description: "Powered by advanced machine learning algorithms trained on millions of body measurements",
      icon: "🧠",
      color: "from-neon-cyan to-neon-blue",
    },
    {
      name: "Fashion Oracle",
      role: "Style Advisor",
      description: "Combines fashion expertise with data-driven insights for perfect recommendations",
      icon: "👗",
      color: "from-neon-magenta to-neon-pink",
    },
    {
      name: "Fit Analyzer",
      role: "Precision Engine",
      description: "Real-time body analysis with 99.2% accuracy using computer vision",
      icon: "📐",
      color: "from-neon-purple to-neon-magenta",
    },
  ]

  const timeline = [
    { year: "2024", event: "Neural Vogue concept born", color: "bg-neon-cyan" },
    { year: "2025", event: "AI model trained on 10M+ measurements", color: "bg-neon-magenta" },
    { year: "2025", event: "Beta launch with 1,000 users", color: "bg-neon-purple" },
    { year: "2026", event: "Public release & 50K+ users", color: "bg-neon-green" },
  ]

  const values = [
    {
      title: "Innovation First",
      description: "We push the boundaries of AI and fashion technology every day",
      icon: "🚀",
    },
    {
      title: "User Privacy",
      description: "Your data is encrypted and never stored permanently",
      icon: "🔒",
    },
    {
      title: "Accuracy Matters",
      description: "We continuously train our models for better predictions",
      icon: "🎯",
    },
    {
      title: "Sustainable Fashion",
      description: "Reduce returns and waste with perfect fit recommendations",
      icon: "🌱",
    },
  ]

  return (
    <main className="min-h-screen bg-neural-dark text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 cyber-grid opacity-20" />
      
      {/* Floating orbs */}
      <div className="fixed top-20 left-20 w-72 h-72 bg-neon-purple/20 rounded-full blur-[100px] animate-float" />
      <div className="fixed bottom-40 right-20 w-96 h-96 bg-neon-cyan/15 rounded-full blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
      <div className="fixed top-1/2 right-1/3 w-64 h-64 bg-neon-magenta/15 rounded-full blur-[80px] animate-float" style={{ animationDelay: "4s" }} />

      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-purple via-neon-magenta to-neon-cyan bg-clip-text text-transparent">
                About Us
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              We&apos;re revolutionizing the fashion industry with AI-powered virtual try-on technology 
              that helps you find the perfect fit, every time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-[3rem] p-12 md:p-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-60 h-60 bg-neon-cyan/20 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-neon-magenta/20 rounded-full blur-[60px]" />
            
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-6">
                  <span className="bg-gradient-to-r from-neon-cyan to-neon-green bg-clip-text text-transparent">
                    Our Mission
                  </span>
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  To eliminate the frustration of online shopping by providing accurate, 
                  AI-powered fit recommendations that reduce returns and increase customer satisfaction.
                </p>
                <p className="text-lg text-gray-400 leading-relaxed">
                  We believe everyone deserves to feel confident in their clothing choices, 
                  and technology is the key to making that happen.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-neon-cyan/30 to-neon-magenta/30 animate-glow-pulse flex items-center justify-center">
                    <div className="text-8xl">🎯</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-magenta to-neon-purple bg-clip-text text-transparent">
                Our Technology
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Powered by state-of-the-art neural networks and computer vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500"
              >
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${member.color} mx-auto mb-6 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {member.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-neon-cyan font-semibold mb-4">{member.role}</p>
                <p className="text-gray-400">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent">
                Our Values
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 text-center hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] transition-all duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-orange to-neon-magenta bg-clip-text text-transparent">
                Our Journey
              </span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-magenta rounded-full" />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center mb-12 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12 text-left"}`}>
                  <div className="glass-card rounded-2xl p-6 inline-block">
                    <span className={`text-sm font-bold ${item.color.replace("bg-", "text-")}`}>{item.year}</span>
                    <p className="text-white font-semibold mt-1">{item.event}</p>
                  </div>
                </div>
                <div className={`w-6 h-6 ${item.color} rounded-full z-10 shadow-lg shadow-current/50`} />
                <div className="w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass-card rounded-[3rem] p-12 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-80 h-40 bg-neon-purple/30 rounded-full blur-[80px]" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
                Experience the Future
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Try our AI-powered virtual fitting room today
            </p>
            <Link href="/tryon">
              <button className="px-12 py-5 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-2xl font-bold text-xl text-neural-dark hover:shadow-[0_0_50px_rgba(0,255,255,0.5)] transition-all duration-300 hover:scale-105">
                Start Try-On →
              </button>
            </Link>
          </div>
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
            <Link href="/wardrobe" className="hover:text-neon-cyan transition-colors">Wardrobe</Link>
            <Link href="/tryon" className="hover:text-neon-cyan transition-colors">Try On</Link>
          </div>
          <p className="text-gray-500 text-sm">© 2026 Neural Vogue. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
