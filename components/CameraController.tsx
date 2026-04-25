"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";

export default function CameraController() {
    const { camera } = useThree();
    const targetZ = useRef(6);

    useFrame(({ mouse }) => {
        const scrollY = window.scrollY;
        const maxScroll = document.body.scrollHeight - window.innerHeight;
        const progress = scrollY / maxScroll;

        // 🎥 forward movement
        targetZ.current = 6 - progress * 4;

        camera.position.z += (targetZ.current - camera.position.z) * 0.05;

        // 🧲 parallax
        camera.position.x += (mouse.x * 2 - camera.position.x) * 0.05;
        camera.position.y += (mouse.y * 2 - camera.position.y) * 0.05;
    });

    return null;
}