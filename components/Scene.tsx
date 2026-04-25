"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Stars() {
    const ref = useRef<THREE.Points>(null);
    const COUNT = 3000;

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(COUNT * 3);
        const colors = new Float32Array(COUNT * 3);
        const speeds = new Float32Array(COUNT);

        for (let i = 0; i < COUNT; i++) {
            const i3 = i * 3;
            const z = Math.random() * -800;

            positions[i3] = (Math.random() - 0.5) * 200;
            positions[i3 + 1] = (Math.random() - 0.5) * 200;
            positions[i3 + 2] = z;

            const hue = 200 + Math.random() * 60;
            const color = new THREE.Color(`hsl(${hue}, 70%, 70%)`);

            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;

            speeds[i] = 0.5 + Math.abs(z) / 250;
        }

        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        geo.setAttribute("speed", new THREE.BufferAttribute(speeds, 1));

        return geo;
    }, []);

    const material = useMemo(() => {
        return new THREE.PointsMaterial({
            size: 1,
            vertexColors: true,
            transparent: true,
            opacity: 0.7,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
    }, []);

    useFrame((_, delta) => {
        if (!ref.current) return;

        const positions = ref.current.geometry.attributes.position.array as Float32Array;
        const speeds = ref.current.geometry.attributes.speed.array as Float32Array;

        let scrollBoost = 1;
        if (typeof window !== "undefined") {
            scrollBoost = 1 + window.scrollY * 0.002; // 🚀 boosted but safe
        }

        for (let i = 0; i < COUNT; i++) {
            const i3 = i * 3;

            positions[i3 + 2] += speeds[i] * 20 * delta * scrollBoost;

            if (positions[i3 + 2] > 10) {
                positions[i3 + 2] = -800;
            }
        }

        ref.current.geometry.attributes.position.needsUpdate = true;
    });

    return <points ref={ref} geometry={geometry} material={material} />;
}

export default function Scene() {
    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 0,
                background: "radial-gradient(circle at center, #01020a, #000)",
                filter: "blur(0.4px) brightness(1.2) contrast(1.1)",
                boxShadow: "inset 0 0 120px rgba(0,0,0,0.9)", // 🎬 vignette
            }}
        >
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <Stars />
            </Canvas>
        </div>
    );
}