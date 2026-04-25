"use client";

import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function AntiGravityParticles() {
    const points = useRef<THREE.Points>(null!);
    const materialRef = useRef<THREE.PointsMaterial>(null!);

    const count =
        typeof window !== "undefined" && window.innerWidth < 768 ? 2000 : 4000;

    // 🌌 base positions
    const basePositions = useMemo(() => {
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const i3 = i * 3;

            arr[i3] = (Math.random() - 0.5) * 20;
            arr[i3 + 1] = (Math.random() - 0.5) * 20;
            arr[i3 + 2] = (Math.random() - 0.5) * 20;
        }
        return arr;
    }, [count]);

    const positions = useMemo(() => new Float32Array(basePositions), [basePositions]);
    const velocities = useMemo(() => new Float32Array(count * 3), []);

    const [clickWave, setClickWave] = useState({ x: 0, y: 0, active: false });

    const handleClick = (e: any) => {
        setClickWave({ x: e.point.x, y: e.point.y, active: true });
    };

    useFrame(({ mouse, clock }) => {
        if (!points.current || !materialRef.current) return;

        const time = clock.getElapsedTime();

        // 🌈 smooth color shift
        const hue = (time * 0.08) % 1;
        materialRef.current.color.setHSL(hue, 1, 0.6);

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;

            let x = positions[i3];
            let y = positions[i3 + 1];
            let z = positions[i3 + 2];

            const baseX = basePositions[i3];
            const baseY = basePositions[i3 + 1];
            const baseZ = basePositions[i3 + 2];

            // 🌌 depth factor
            const depthFactor = (z + 10) / 20;

            // 🧲 LIGHT mouse interaction (LESS BOUNCE)
            const dx = x - mouse.x * 6;
            const dy = y - mouse.y * 6;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 3) {
                const force = 0.05 * (1.2 - depthFactor); // 🔥 reduced from 0.1
                velocities[i3] += dx * force;
                velocities[i3 + 1] += dy * force;
            }

            // 💥 click ripple (controlled)
            if (clickWave.active) {
                const cx = x - clickWave.x;
                const cy = y - clickWave.y;
                const cdist = Math.sqrt(cx * cx + cy * cy);

                if (cdist < 5) {
                    const force = 0.1 * (1.2 - depthFactor);
                    velocities[i3] += cx * force;
                    velocities[i3 + 1] += cy * force;
                }
            }

            // 🧠 SOFT spring (less bounce)
            velocities[i3] += (baseX - x) * 0.008;
            velocities[i3 + 1] += (baseY - y) * 0.008;
            velocities[i3 + 2] += (baseZ - z) * 0.008;

            // 🧊 STRONG damping (kills bounce)
            velocities[i3] *= 0.94;
            velocities[i3 + 1] *= 0.94;
            velocities[i3 + 2] *= 0.94;

            // ✨ remove micro jitter
            if (Math.abs(velocities[i3]) < 0.0001) velocities[i3] = 0;
            if (Math.abs(velocities[i3 + 1]) < 0.0001) velocities[i3 + 1] = 0;

            // 🌊 subtle breathing motion
            positions[i3] += Math.sin(time * 0.5 + baseY) * 0.0008;

            // ⚡ smooth apply (no sharp bounce)
            positions[i3] += velocities[i3] * 0.8;
            positions[i3 + 1] += velocities[i3 + 1] * 0.8;
            positions[i3 + 2] += velocities[i3 + 2] * 0.8;
        }

        points.current.geometry.attributes.position.needsUpdate = true;
        points.current.rotation.y += 0.0015;

        // reset click wave
        if (clickWave.active && time % 2 > 1.5) {
            setClickWave((prev) => ({ ...prev, active: false }));
        }
    });

    return (
        <points ref={points} onClick={handleClick}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial
                ref={materialRef}
                size={0.05}
                sizeAttenuation
                transparent
                opacity={0.9}
            />
        </points>
    );
}