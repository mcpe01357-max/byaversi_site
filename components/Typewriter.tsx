"use client";

import { useEffect, useState } from "react";

export default function Typewriter({
    text,
    start,
}: {
    text: string;
    start: boolean;
}) {
    const [displayed, setDisplayed] = useState("");

    useEffect(() => {
        if (!start) return;

        let i = 0;
        setDisplayed("");

        const interval = setInterval(() => {
            setDisplayed(text.slice(0, i));
            i++;
            if (i > text.length) clearInterval(interval);
        }, 150); // ✅ ~17 WPM

        return () => clearInterval(interval);
    }, [start, text]);

    return (
        <p style={{ maxWidth: "650px", opacity: 0.7 }}>
            {displayed}
        </p>
    );
}