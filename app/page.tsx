"use client";

import { useState, useRef, useEffect } from "react";
import Scene from "@/components/Scene";
import ScrollSections from "@/components/ScrollSections";

export default function Page() {
  const [entered, setEntered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  function handleEnter() {
    setLoading(true);

    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => { });
    }
  }

  // ⏳ 20s progress animation
  useEffect(() => {
    if (!loading) return;

    let start = Date.now();
    const duration = 20000; // 20s

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const percent = Math.min(100, (elapsed / duration) * 100);

      setProgress(percent);

      if (percent >= 100) {
        clearInterval(interval);
        setLoading(false);
        setEntered(true);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <>
      {/* 🎵 MUSIC */}
      <audio ref={audioRef} src="/music/bg.mp3" loop />

      {/* 🎮 ENTRY */}
      {!entered && !loading && (
        <div style={entryScreen}>
          <button style={enterBtn} onClick={handleEnter}>
            ENTER THE EXPERIENCE
          </button>
        </div>
      )}

      {/* ⏳ LOADING */}
      {loading && (
        <div style={loadingScreen}>
          <div style={loadingWrapper}>

            <div style={percentText}>
              {Math.floor(progress)}%
            </div>

            <div style={barContainer}>
              <div
                style={{
                  ...barFill,
                  width: `${progress}%`,
                }}
              />
            </div>

          </div>
        </div>
      )}

      {/* 🌌 EXPERIENCE */}
      {entered && (
        <>
          <Scene />
          <ScrollSections />
        </>
      )}
    </>
  );
}

//
// 🎨 STYLES
//

const entryScreen: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "black",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const enterBtn: React.CSSProperties = {
  padding: "18px 36px",
  fontSize: "16px",
  letterSpacing: "0.25em",
  background: "transparent",
  border: "1px solid white",
  color: "white",
  cursor: "pointer",
};

const loadingScreen: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "black",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const loadingWrapper: React.CSSProperties = {
  width: "300px",
  textAlign: "center",
};

const percentText: React.CSSProperties = {
  color: "white",
  fontSize: "18px",
  letterSpacing: "0.2em",
  marginBottom: "20px",
  textShadow: "0 0 10px rgba(255,255,255,0.7)",
};

const barContainer: React.CSSProperties = {
  width: "100%",
  height: "2px",
  background: "rgba(255,255,255,0.2)",
};

const barFill: React.CSSProperties = {
  height: "100%",
  background: "white",
  transition: "width 0.05s linear",
  boxShadow: "0 0 10px rgba(255,255,255,0.8)",
};