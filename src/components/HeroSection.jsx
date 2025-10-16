"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
    return (
        <div className="relative min-h-screen w-full overflow-hidden">
            {/* Base Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-pink-50 to-purple-100" />

            {/* Wave Layer 1 - Pink */}
            <motion.div
                className="absolute w-full opacity-80"
                style={{
                    height: "20vh",
                    top: "15%",
                    left: 0,
                }}
                animate={{
                    x: ["0%", "-100%"],
                }}
                transition={{
                    duration: 20,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                <svg
                    className="absolute w-[200%] h-full"
                    viewBox="0 0 2000 200"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,100 Q250,20 500,100 T1000,100 T1500,100 T2000,100 V200 H0 Z"
                        fill="url(#gradient1)"
                        opacity="0.8"
                    />
                    <defs>
                        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ffc9e3" stopOpacity="0.7" />
                            <stop offset="50%" stopColor="#ffc9e3" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#ffc9e3" stopOpacity="0.7" />
                        </linearGradient>
                    </defs>
                </svg>
            </motion.div>

            {/* Wave Layer 2 - Blue */}
            <motion.div
                className="absolute w-full opacity-70"
                style={{
                    height: "20vh",
                    top: "35%",
                    left: 0,
                }}
                animate={{
                    x: ["-100%", "0%"],
                }}
                transition={{
                    duration: 25,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                <svg
                    className="absolute w-[200%] h-full"
                    viewBox="0 0 2000 200"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,120 Q200,70 400,120 T800,120 T1200,120 T1600,120 T2000,120 V200 H0 Z"
                        fill="url(#gradient2)"
                        opacity="0.8"
                    />
                    <defs>
                        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#b8dcff" stopOpacity="0.8" />
                            <stop offset="50%" stopColor="#b8dcff" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#b8dcff" stopOpacity="0.8" />
                        </linearGradient>
                    </defs>
                </svg>
            </motion.div>

            {/* Wave Layer 3 - Purple */}
            <motion.div
                className="absolute w-full opacity-65"
                style={{
                    height: "20vh",
                    top: "55%",
                    left: 0,
                }}
                animate={{
                    x: ["0%", "-100%"],
                }}
                transition={{
                    duration: 30,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                <svg
                    className="absolute w-[200%] h-full"
                    viewBox="0 0 2000 200"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,100 Q250,20 500,100 T1000,100 T1500,100 T2000,100 V200 H0 Z"
                        fill="url(#gradient3)"
                        opacity="0.7"
                    />
                    <defs>
                        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#e0c3fc" stopOpacity="0.8" />
                            <stop offset="50%" stopColor="#e0c3fc" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#e0c3fc" stopOpacity="0.8" />
                        </linearGradient>
                    </defs>
                </svg>
            </motion.div>

            {/* Wave Layer 4 - Yellow */}
            <motion.div
                className="absolute w-full opacity-60"
                style={{
                    height: "20vh",
                    top: "75%",
                    left: 0,
                }}
                animate={{
                    x: ["-100%", "0%"],
                }}
                transition={{
                    duration: 22,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                <svg
                    className="absolute w-[200%] h-full"
                    viewBox="0 0 2000 200"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,100 Q250,20 500,100 T1000,100 T1500,100 T2000,100 V200 H0 Z"
                        fill="url(#gradient4)"
                        opacity="0.8"
                    />
                    <defs>
                        <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ffe4b5" stopOpacity="0.8" />
                            <stop offset="50%" stopColor="#ffe4b5" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#ffe4b5" stopOpacity="0.8" />
                        </linearGradient>
                    </defs>
                </svg>
            </motion.div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center justify-start min-h-screen px-4 py-8">
                {/* Navigation Bar */}
                <nav className="backdrop-blur-md bg-white/40 rounded-full px-8 py-3 shadow-lg">
                    <ul className="flex items-center space-x-8">
                        <li>
                            <a
                                href="#workexperience"
                                className="text-black font-semibold hover:opacity-70 transition-opacity"
                            >
                                Work
                            </a>
                        </li>

                        <li>
                            <a
                                href="#visuals"
                                className="text-gray-600 hover:text-black transition-colors"
                            >
                                Visuals
                            </a>
                        </li>
                        <li>
                            <a
                                href="#connect"
                                className="text-gray-600 hover:text-black transition-colors"
                            >
                                Connect
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* Main Content - Centered */}
                <div className="flex-1 flex flex-col items-center justify-center max-w-5xl px-6">
                    <motion.h1
                        className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-snug text-black"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Aditi is a Tech Enthusiast driven by Curiosity, Crafting Clean,
                        <span className="italic"> Human-Centered </span>Web Solutions where
                        Innovation Meets Simplicity.
                    </motion.h1>

                    {/* <motion.p
                        className="text-gray-600 mt-6 text-center text-base sm:text-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Currently UX/UI Designer at Nocture Solutions
                    </motion.p> */}
                </div>

                {/* Logo Icon - Top Left */}
                <div className="absolute top-8 left-2 md:left-8">
                    <Image src="/assets/aj-transparent-background.png" alt="aj" height={40} width={40} />
                </div>
            </div>
        </div>
    );
}
