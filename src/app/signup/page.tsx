"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

export default function SignupPage() {
    const router = useRouter()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            })

            const data = await res.json()

            if (res.ok) {
                // Save token
                localStorage.setItem('userInfo', JSON.stringify(data))
                router.push("/tryon")
            } else {
                alert(data.message || "Signup failed")
            }
        } catch (error) {
            console.error(error)
            alert("Something went wrong")
        }
    }

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-neural-dark px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-8 glass-card rounded-2xl border border-neon-cyan/20 relative overflow-hidden"
            >
                {/* Glow Effects */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-neon-magenta/10 rounded-full blur-[100px] -z-10" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/10 rounded-full blur-[100px] -z-10" />

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent mb-2">
                        Join the Vogue
                    </h1>
                    <p className="text-gray-400">Create your AI fashion profile</p>
                </div>

                <form onSubmit={handleSignup} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-neural-dark/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors text-white"
                            placeholder="Jane Doe"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-neural-dark/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors text-white"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-neural-dark/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon-magenta transition-colors text-white"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-3.5 bg-gradient-to-r from-neon-cyan to-neon-magenta text-neural-dark font-bold rounded-xl shadow-lg shadow-neon-cyan/20 hover:shadow-neon-cyan/40 transition-shadow"
                    >
                        Create Account
                    </motion.button>
                </form>

                <div className="mt-6 text-center text-gray-400 text-sm">
                    Already have an account?{" "}
                    <Link href="/login" className="text-neon-cyan hover:text-neon-magenta transition-colors font-medium">
                        Sign in
                    </Link>
                </div>
            </motion.div>
        </div>
    )
}
