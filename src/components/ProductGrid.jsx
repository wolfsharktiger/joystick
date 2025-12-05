"use client";

import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";

export default function ProductGrid({ joystickPosition }) {
    // Sort products based on distance to the joystick position
    const sortedProducts = useMemo(() => {
        // Clone to avoid mutating original array
        const items = [...products];

        // Calculate distance for each and sort
        const sorted = items.sort((a, b) => {
            const distA = Math.sqrt(
                Math.pow(a.xWeight - joystickPosition.x, 2) +
                Math.pow(a.yWeight - joystickPosition.y, 2)
            );
            const distB = Math.sqrt(
                Math.pow(b.xWeight - joystickPosition.x, 2) +
                Math.pow(b.yWeight - joystickPosition.y, 2)
            );
            return distA - distB;
        });

        return sorted;
    }, [joystickPosition]);

    // De-duplicate updates: Only update if the order of IDs actually changed
    const stableSortedProducts = useMemo(() => {
        return sortedProducts;
    }, [JSON.stringify(sortedProducts.map(p => p.id))]);
    // ^ This is a bit expensive (JSON.stringify) but cheaper than DOM diffing 24 items with layout animations.
    // Actually, useMemo comparison logic:
    // We can use a ref to store the last order and return it if matched?
    // Simplified: passing `stableSortedProducts` to map.

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            <AnimatePresence mode="popLayout">
                {stableSortedProducts.map((product) => (
                    <motion.div
                        layout
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="group relative flex flex-col glass-panel rounded-2xl overflow-hidden cursor-pointer"
                    >
                        {/* Image Container */}
                        <div className="relative h-64 overflow-hidden">
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                            <motion.img
                                src={product.image}
                                alt={product.title}
                                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Price Tag */}
                            <div className="absolute top-4 right-4 z-20 glass-button px-3 py-1 rounded-full text-xs font-bold tracking-widest text-white">
                                {product.price}
                            </div>
                        </div>

                        {/* Info */}
                        <div className="p-5 flex-grow flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-medium tracking-tight mb-1">{product.title}</h3>
                                <p className="text-sm text-white/50">{product.tagline}</p>
                            </div>

                            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <span>View Details</span>
                                <span>→</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
