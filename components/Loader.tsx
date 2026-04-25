"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader({
    onFinish,
    onStartMusic,
}: {
    onFinish: () => void;
    onStartMusic: () => void;
}) {
    const [started, setStarted] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!started) return;

        let value = 0;
        const duration = 20000; // ✅ 20s
        const intervalTime = 100;
        const increment = 100 / (duration / intervalTime);

        const interval = setInterval(() => {
            value += increment;

            if (value >= 100) {
                value = 100;
                setProgress(100);
                clearInterval(interval);
                setTimeout(onFinish, 800);
            }

            setProgress(Math.floor(value));
        }, intervalTime);

        return () => clearInterval(interval);
    }, [started, onFinish]);

    return (
        <div style={{
            position: "fixed",
            inset: 0,
            background: "black",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            zIndex: 9999,
            color: "white"
        }}>
            {!started ? (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2 }}
                    whileHover={{ scale: 1.1 }}
                    onClick={() => {
                        setStarted(true);
                        onStartMusic();
                    }}
                    style={{
                        fontSize: "26px",
                        padding: "14px 30px",
                        border: "1px solid white",
                        background: "transparent",
                        color: "white",
                        cursor: "pointer",
                        letterSpacing: "0.2em",
                    }}
                >
                    ENTER
                </motion.button>
            ) : (
                <>
                    <motion.h1
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        style={{ fontSize: "64px" }}
                    >
                        {progress}%
                    </motion.h1>

                    <div style={{
                        width: "300px",
                        height: "3px",
                        background: "rgba(255,255,255,0.2)",
                        marginTop: "20px"
                    }}>
                        <div style={{
                            height: "100%",
                            background: "white",
                            width: `${progress}%`
                        }} />
                    </div>
                </>
            )}
        </div>
    );
}