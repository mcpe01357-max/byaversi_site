"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function Parallax({ children }: any) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const smoothX = useSpring(x, { stiffness: 40, damping: 20 });
    const smoothY = useSpring(y, { stiffness: 40, damping: 20 });

    useEffect(() => {
        const move = (e: MouseEvent) => {
            const { innerWidth, innerHeight } = window;

            // 🔥 STRONGER EFFECT
            const rotateX = (e.clientY - innerHeight / 2) / 20;
            const rotateY = (e.clientX - innerWidth / 2) / 20;

            x.set(rotateY);
            y.set(rotateX);
        };

        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);

    return (
        <motion.div
            style={{
                rotateX: smoothY,
                rotateY: smoothX,
                transformPerspective: 1000, // 🔥 THIS IS KEY
            }}
        >
            {children}
        </motion.div>
    );
}