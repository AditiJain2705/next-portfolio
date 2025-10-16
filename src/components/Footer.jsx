"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Footer() {
    const icons = [
        {
            name: "Instagram",
            href: "https://www.instagram.com/mis_stubborn029/",
            src: "https://cdn-icons-png.freepik.com/512/2111/2111463.png",
            delay: 1,
        },


        {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/aditi-jain-6a3923234/",
            src: "https://cdn-icons-png.freepik.com/512/145/145807.png",
            delay: 2.5,
        },
        {
            name: "GitHub",
            href: "https://github.com/AditiJain2705",
            src: "https://cdn-icons-png.freepik.com/512/11376/11376339.png",
            delay: 3,
        },
    ];

    return (
        <div className="flex items-center justify-center   h-[50vh] bg-cover bg-center" style={{ backgroundImage: "url(/assets/footer-bg.png)" }} id="connect">
            <div className="flex gap-8 sm:gap-10 md:gap-12">
                {icons.map((icon) => (
                    <motion.a
                        key={icon.name}
                        href={icon.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={icon.name}
                        initial={{ y: 0 }}
                        animate={{
                            y: [0, -20, 10, -20, 0],
                        }}
                        transition={{
                            duration: 4,
                            ease: "easeInOut",
                            repeat: Infinity,
                            delay: icon.delay,
                        }}
                        whileHover={{ scale: 1.1 }}
                        className={`relative w-12 h-12 sm:w-20 sm:h-20 rounded-full ${icon.bg || ""} shadow-lg overflow-hidden group`}
                    >
                        {/* vertical line */}
                        <span className="absolute -top-[400px] left-1/2 w-[2px] h-[400px] bg-white -translate-x-1/2 -z-10 sm:h-[500px] sm:-top-[500px]" />
                        {/* icon image */}
                        <Image
                            src={icon.src}
                            alt={icon.name}
                            fill
                            sizes="(max-width: 768px) 60px, 80px"
                            className="object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                        />
                    </motion.a>
                ))}
            </div>
        </div>
    );
}
