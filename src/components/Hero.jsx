"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="mb-12 text-center md:text-left">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-5xl md:text-7xl font-light tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50"
            >
                Shop by Feeling
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-white/60 text-lg md:text-xl font-light tracking-wide"
            >
                Use the Joystick Explorer to navigate your aesthetic.
            </motion.p>
        </section>
    );
}
