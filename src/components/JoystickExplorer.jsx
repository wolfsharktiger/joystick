"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useDragControls, useMotionValue } from "framer-motion";

export default function JoystickExplorer({ onPositionChange }) {
    const containerRef = useRef(null);
    const lastUpdate = useRef(0);
    const [bounds, setBounds] = useState({ width: 0, height: 0 });

    useEffect(() => {
        if (containerRef.current) {
            setBounds({
                width: containerRef.current.offsetWidth,
                height: containerRef.current.offsetHeight,
            });
        }
    }, []);

    const handleDrag = (event, info) => {
        if (!bounds.width) return;

        // Center is 0,0. Drag offset is from center.
        // Max movement is radius ~ width/2 (minus handle size)
        const maxRadius = bounds.width / 2 - 24; // 24 is handle radius approx

        // Normalize to -1 to 1
        const x = Math.max(-1, Math.min(1, info.point.x / maxRadius)); // info.point is absolute, we need relative to center if using drag constraints differently
        // Actually, framer motion drag returns delta or point. 
        // Easier approach: useMotionValue for x and y, and onUpdate.
    };

    // Simplified approach using a constraint box
    // We want the joystick to report {x: -1..1, y: -1..1} relative to center

    return (
        <div className="relative flex flex-col items-center justify-center p-8">
            {/* Axis Labels */}
            <div className="absolute top-0 text-xs tracking-widest text-white/50 uppercase">Creative</div>
            <div className="absolute bottom-0 text-xs tracking-widest text-white/50 uppercase">Classic</div>
            <div className="absolute left-0 -rotate-90 text-xs tracking-widest text-white/50 uppercase">Affordable</div>
            <div className="absolute right-0 rotate-90 text-xs tracking-widest text-white/50 uppercase">Extravagant</div>

            {/* Track */}
            <div
                ref={containerRef}
                className="w-64 h-64 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm relative shadow-inner flex items-center justify-center overflow-visible"
            >
                {/* Grid Lines */}
                <div className="absolute w-full h-[1px] bg-white/5"></div>
                <div className="absolute h-full w-[1px] bg-white/5"></div>

                {/* Glow behind handle (optional) */}

                {/* Draggable Handle */}
                <motion.div
                    drag
                    dragConstraints={containerRef}
                    dragElastic={0.1}
                    dragMomentum={false}
                    onDrag={(event, info) => {
                        if (!containerRef.current) return;

                        // Throttle
                        const now = Date.now();
                        if (now - lastUpdate.current < 32) return; // ~30fps
                        lastUpdate.current = now;

                        const rect = containerRef.current.getBoundingClientRect();
                        const centerX = rect.left + rect.width / 2;
                        const centerY = rect.top + rect.height / 2;

                        // info.point is the cursor position
                        // We need the offset from center
                        const rawX = info.point.x - centerX;
                        const rawY = info.point.y - centerY; // Y goes down is positive

                        const radius = rect.width / 2;

                        // Normalize -1 to 1
                        const normX = Math.max(-1, Math.min(1, rawX / (radius - 32))); // 32 buffer
                        const normY = Math.max(-1, Math.min(1, rawY / (radius - 32)));

                        onPositionChange({ x: normX, y: -normY });
                    }}
                    className="w-16 h-16 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.3)] cursor-grab active:cursor-grabbing flex items-center justify-center z-10"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <div className="w-4 h-4 rounded-full bg-black/20" />
                </motion.div>
            </div>
        </div >
    );
}
