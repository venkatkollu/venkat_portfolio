"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export const DEFAULT_SKILLS = ["Java", "Python", "TS", "Spring Boot", "Redis", "Docker", "RAG", "LoRA", "Three.js", "FastAPI"];

const orbitStyle: CSSProperties = {
  position: "absolute", inset: "21% 10%", border: "1px solid rgba(139,155,255,.3)",
  borderRadius: "50%", transform: "rotate(-28deg)",
};

function StaticScene({ kind, tags = DEFAULT_SKILLS, loading = false }: { kind: "hero" | "skills"; tags?: string[]; loading?: boolean }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", display: "grid", placeItems: "center", opacity: loading ? .7 : 1 }}>
      <div style={{ position: "absolute", inset: "10%", background: "radial-gradient(ellipse, rgba(99,102,241,.19), transparent 68%)" }} />
      <div style={orbitStyle} />
      <div style={{ ...orbitStyle, inset: "28% 5%", transform: "rotate(29deg)", borderColor: "rgba(103,232,249,.16)" }} />
      {kind === "hero" ? (
        <div style={{ width: "clamp(140px, 45%, 220px)", aspectRatio: "1", position: "relative", filter: "drop-shadow(0 0 30px rgba(99,102,241,.3))" }}>
          <svg viewBox="0 0 240 240" width="100%" height="100%" fill="none">
            <path d="M120 10 217 65 226 166 120 230 14 166 23 65Z" fill="rgba(99,102,241,.1)" stroke="#a5b4fc" strokeWidth="1.3" />
            <path d="m120 10 57 66-22 110H85L63 76Zm0 0L63 76 23 65m194 0-40 11 49 90-71 20-35 44-35-44-71-20 49-90m0 0h114M85 186l35-76 35 76M63 76l57 34 57-34m-57 34V10M14 166l106-56 106 56" stroke="#818cf8" strokeWidth="1" />
            <circle cx="120" cy="110" r="5" fill="#a5f3fc" />
          </svg>
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: "12px", maxWidth: 420, padding: "32px", position: "relative" }}>
          {tags.map((tag, index) => <span key={`${tag}-${index}`} style={{ padding: "9px 14px", background: "rgba(15,23,42,.9)", color: index % 3 === 0 ? "#a5f3fc" : "#c7d2fe", border: "1px solid rgba(129,140,248,.3)", borderRadius: 999, fontSize: 13, fontFamily: "var(--font-mono, monospace)", boxShadow: "0 4px 20px #02061744" }}>{tag}</span>)}
        </div>
      )}
      <span style={{ position: "absolute", bottom: 24, color: "#818ca8", letterSpacing: ".22em", fontSize: 9, fontFamily: "monospace" }}>{kind === "hero" ? "SYSTEMS · INTELLIGENCE · CRAFT" : "A CONNECTED TOOLKIT"}</span>
    </div>
  );
}

const HeroCanvas = dynamic(() => import("./three-scenes").then((module) => module.HeroCanvas), { ssr: false, loading: () => <StaticScene kind="hero" loading /> });
const SkillsCanvas = dynamic(() => import("./three-scenes").then((module) => module.SkillsCanvas), { ssr: false, loading: () => <StaticScene kind="skills" loading /> });

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch { return false; }
}

function Scene({ kind, tags = DEFAULT_SKILLS, className }: { kind: "hero" | "skills"; tags?: string[]; className?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [compact, setCompact] = useState(false);
  const [lostContext, setLostContext] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 640px)");
    let supported: boolean | undefined;
    const update = () => {
      if (!motion.matches && supported === undefined) supported = supportsWebGL();
      setEnabled(!motion.matches && Boolean(supported));
      setCompact(mobile.matches);
    };
    update();
    motion.addEventListener("change", update);
    mobile.addEventListener("change", update);
    return () => { motion.removeEventListener("change", update); mobile.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    let intersecting = false;
    const update = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; update(); }, { threshold: .01 });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);

  // Context loss does not always reach a React boundary, so catch the native event too.
  useEffect(() => {
    const node = container.current;
    const onLoss = () => setLostContext(true);
    node?.addEventListener("webglcontextlost", onLoss, true);
    return () => node?.removeEventListener("webglcontextlost", onLoss, true);
  }, []);

  const fallback = <StaticScene kind={kind} tags={tags} />;
  return (
    <div ref={container} className={className} role="img" aria-label={kind === "hero" ? "A blue-violet faceted icosahedron surrounded by delicate orbital rings." : `An orbital technology cloud: ${tags.join(", ")}.`} style={{ position: "relative", width: "100%", height: "100%", minHeight: kind === "hero" ? 380 : 320, isolation: "isolate", overflow: "hidden" }}>
      <SceneBoundary fallback={fallback}>
        {enabled && !lostContext ? <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>{kind === "hero" ? <HeroCanvas active={visible} compact={compact} /> : <SkillsCanvas active={visible} compact={compact} tags={tags} />}</div> : fallback}
      </SceneBoundary>
    </div>
  );
}

export function HeroScene({ className }: { className?: string }) { return <Scene kind="hero" className={className} />; }

/** Optional tags replace the default ten-item technology cloud. */
export function SkillsScene({ tags, className }: { tags?: string[]; className?: string }) { return <Scene kind="skills" tags={tags} className={className} />; }
