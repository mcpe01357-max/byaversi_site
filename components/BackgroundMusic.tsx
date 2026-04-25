"use client";

import { useEffect, useRef } from "react";

export default function BackgroundMusic({ play }: { play: boolean }) {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (!play) return;

        const audio = audioRef.current;
        if (!audio) return;

        // 🔒 prevent duplicate setup
        if ((window as any)._audioInitialized) {
            audio.play();
            return;
        }

        const ctx = new AudioContext();
        const analyser = ctx.createAnalyser();

        const source = ctx.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(ctx.destination);

        analyser.fftSize = 64;

        // store globally (used by Scene)
        (window as any).analyser = analyser;
        (window as any)._audioInitialized = true;

        audio.loop = true;

        audio.play().catch(() => {
            console.log("User interaction required");
        });
    }, [play]);

    return (
        <audio
            ref={audioRef}
            src="/music/bg.mp3"
            preload="auto"
        />
    );
}