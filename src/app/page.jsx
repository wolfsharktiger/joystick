"use client";

import React, { useState } from "react";
import JoystickExplorer from "@/components/JoystickExplorer";
import ProductGrid from "@/components/ProductGrid";
import Hero from "@/components/Hero";

export default function Home() {
    const [joystickPosition, setJoystickPosition] = useState({ x: 0, y: 0 });

    return (
        <main className="min-h-screen p-6 md:p-12 lg:p-20 flex flex-col md:flex-row gap-12 relative overflow-hidden">
            {/* Background Gradients/Glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Left Panel: Controls (Desktop) / Top (Mobile) */}
            <div className="w-full md:w-1/3 flex flex-col md:sticky md:top-20 md:h-fit z-20">
                <Hero />

                <div className="hidden md:block glass-panel rounded-3xl p-8 mt-8">
                    <JoystickExplorer onPositionChange={setJoystickPosition} />
                    <div className="mt-8 text-center text-sm text-white/30 font-mono">
                        COORD: [{joystickPosition.x.toFixed(2)}, {joystickPosition.y.toFixed(2)}]
                    </div>
                </div>

                {/* Mobile Joystick (visible only on small screens) */}
                <div className="md:hidden glass-panel rounded-3xl p-4 mb-8 flex flex-col items-center">
                    <JoystickExplorer onPositionChange={setJoystickPosition} />
                </div>

                {/* Context/Instructions */}
                <div className="mt-12 hidden md:block">
                    <h4 className="text-white/40 uppercase tracking-widest text-xs mb-4">Discovery Mode</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                        Move the sphere to explore our collection. Observe how the curation adapts to your emotional intent.
                    </p>
                </div>
            </div>

            {/* Right Panel: Content */}
            <div className="w-full md:w-2/3 z-10">
                <ProductGrid joystickPosition={joystickPosition} />
            </div>
        </main>
    );
}
