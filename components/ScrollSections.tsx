"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ScrollSections() {
    return (
        <div style={container}>

            <Section title="BYAVER$I GANG"
                text={`Not just a team. A controlled chaos of ideas, caffeine, and late-night breakthroughs.
Where ambition meets attitude—and execution never sleeps.`}
            />

            <Section title="TEAM HACKHOLICS" img="/images/page2-team.jpg"
                text={`Meet the Hackaholics.
A squad fueled by curiosity, code, and just the right amount of madness.
From brainstorming wild ideas to building real solutions, this crew doesn’t just participate—they take over.`}
            />

            <Section title="SUFIYAAN" img="/images/page3-sufiyaan.jpg"
                text={`Tech Master × Brawler of Businesses.
The voice behind the pitch.
Blending sharp technical instincts with bold business thinking, Sufiyaan turns raw ideas into scalable reality.`}
            />

            <Section title="RAKSHITA N" img="/images/page4-rakshitaN.jpg"
                text={`The Solution Architect.
Where others see problems, she sees blueprints.
Rakshita connects the dots, simplifies complexity, and crafts solutions that just work.`}
            />

            <Section title="RAKSHITHA M" img="/images/page5-rakshithaM.jpg"
                text={`Designer × Research Nexus.
The eye and the insight.
She transforms ideas into experiences—backed by research, driven by aesthetics, and built for impact.`}
            />

            <Section title="RAGAV S" img="/images/page6-ragav.jpg"
                text={`NCC Brat × Technical SWAT.
Discipline meets precision.
Whether it’s execution or troubleshooting under pressure, Ragav gets it done—fast, clean, and effective.`}
            />

            <Section title="THE CREW" img="/images/page7-crew.jpg"
                text={`Fun. Focused. Slightly Dangerous.
A team that laughs loud, works harder, and occasionally bends the rules—just enough.
Deadlines are chased, ideas are tested, and somewhere in between, chaos turns into creation.`}
            />

            <Section title="CEPHEUS 3.0" img="/images/page8-cepheus.jpg"
                text={`The Arena.
Where ideas collide, evolve, and come alive.
Cepheus isn’t just an event—it’s the proving ground where this team pushed limits and built something real.`}
            />

            <Section title="MIDNIGHT CULT" img="/images/page9-midnight.jpg"
                text={`Where Legends Are Forged.
When the lights go low, the energy rises.
A moment of unity, intensity, and pure vibe—because some memories are built after midnight.`}
            />

            <Section title="REALITY CHECK" img="/images/page10-reality.jpg"
                text={`Fuel… or betrayal?
Not every part of the journey was perfect 💀
Between code and chaos, the food sometimes fought back—but hey, survival builds character.`}
            />

        </div>
    );
}

//
// 🔁 SECTION
//

function Section({
    title,
    text,
    img,
}: {
    title: string;
    text: string;
    img?: string;
}) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        function handleScroll() {
            if (!ref.current) return;

            const rect = ref.current.getBoundingClientRect();
            const vh = window.innerHeight;

            const center = rect.top + rect.height / 2;
            const distance = Math.abs(center - vh / 2);

            const visible = Math.max(0, 1 - distance / (vh / 1.2));
            setProgress(visible);
        }

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section ref={ref} style={section}>

            {/* 🖼 IMAGE */}
            {img && (
                <img
                    src={img}
                    style={{
                        ...imgStyle,
                        opacity: progress,
                        transform: `
              scale(${0.85 + progress * 0.2})
              translateY(${60 - progress * 60}px)
            `,
                        filter: `
              blur(${(1 - progress) * 3}px)
              brightness(${0.7 + progress * 0.3})
            `,
                    }}
                />
            )}

            {/* TEXT BLOCK */}
            <div
                style={{
                    ...content,
                    opacity: progress,
                    transform: `translateY(${40 - progress * 40}px)`,
                }}
            >
                <h2 style={titleStyle}>{title}</h2>

                <div style={textWrapper}>
                    <Typewriter text={text} start={progress > 0.6} />
                </div>
            </div>
        </section>
    );
}

//
// ⌨️ TYPEWRITER
//

function Typewriter({
    text,
    start,
}: {
    text: string;
    start: boolean;
}) {
    const [displayed, setDisplayed] = useState("");

    useEffect(() => {
        if (!start) return;

        let index = 0;
        setDisplayed("");

        function type() {
            index++;
            setDisplayed(text.slice(0, index));

            if (index < text.length) {
                const delay =
                    index < 20
                        ? 60 + Math.random() * 20
                        : 45 + Math.random() * 15;

                setTimeout(type, delay);
            }
        }

        type();
    }, [start, text]);

    return <p style={textStyle}>{displayed}</p>;
}

//
// 🎨 STYLES
//

const container: React.CSSProperties = {
    width: "100%",
};

const section: React.CSSProperties = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
};

const imgStyle: React.CSSProperties = {
    width: "min(260px, 70vw)",
    borderRadius: "16px",
    marginBottom: "18px",
    transition: "all 0.25s ease-out",
    boxShadow: "0 0 40px rgba(255,255,255,0.15)",
};

const content: React.CSSProperties = {
    textAlign: "center",
};

const titleStyle: React.CSSProperties = {
    color: "white",
    fontSize: "clamp(32px,6vw,60px)",
    letterSpacing: "0.18em",
    marginBottom: "16px",
    textAlign: "center",
    textShadow: "0 0 18px rgba(255,255,255,0.8)",
};

const textWrapper: React.CSSProperties = {
    maxWidth: "700px",
    margin: "0 auto",
};

const textStyle: React.CSSProperties = {
    color: "rgba(255,255,255,0.9)",
    maxWidth: "620px",
    width: "90%",
    fontSize: "15px",
    lineHeight: "1.9",
    textAlign: "center",
    whiteSpace: "pre-line",
    margin: "0 auto",
    letterSpacing: "0.03em",
    textShadow: "0 0 8px rgba(255,255,255,0.5)",
};