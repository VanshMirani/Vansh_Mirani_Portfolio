import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Sun } from "lucide-react";
import "./portrait-studio.css";

const lights = [
  { name: "Moonlight", color: "#78baff", secondary: "#234f91" },
  { name: "Blue hour", color: "#aeaaff", secondary: "#413b86" },
  { name: "Daybreak", color: "#83d9de", secondary: "#256074" },
];

export default function PortraitStudio({ src }) {
  const [light, setLight] = useState(0);
  const stageRef = useRef(null);
  const frameRef = useRef(0);
  const canTiltRef = useRef(false);
  const palette = lights[light];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      canTiltRef.current = !motion.matches && pointer.matches;
      if (!canTiltRef.current) resetTilt();
    };
    update();
    motion.addEventListener("change", update);
    pointer.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frameRef.current);
      motion.removeEventListener("change", update);
      pointer.removeEventListener("change", update);
    };
  }, []);

  function resetTilt() {
    cancelAnimationFrame(frameRef.current);
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--portrait-rx", "0deg");
    stage.style.setProperty("--portrait-ry", "-5deg");
    stage.style.setProperty("--portrait-shine-x", "50%");
  }

  function moveLight(event) {
    if (!canTiltRef.current || event.pointerType === "touch") return;
    const stage = stageRef.current;
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      stage.style.setProperty("--portrait-rx", `${-y * 7}deg`);
      stage.style.setProperty("--portrait-ry", `${x * 12}deg`);
      stage.style.setProperty("--portrait-shine-x", `${(x + 0.5) * 100}%`);
    });
  }

  return (
    <figure
      className="portrait-studio"
      style={{
        "--portrait-light": palette.color,
        "--portrait-shade": palette.secondary,
      }}
    >
      <div
        ref={stageRef}
        className="portrait-stage"
        onPointerMove={moveLight}
        onPointerLeave={resetTilt}
      >
        <div className="portrait-studio-halo" aria-hidden="true" />
        <div className="portrait-object">
          <div className="portrait-depth-sheet" aria-hidden="true" />
          <div className="portrait-studio-window">
            <div className="portrait-studio-grid" aria-hidden="true" />
            <div
              className="portrait-orbit portrait-orbit-one"
              aria-hidden="true"
            />
            <div
              className="portrait-orbit portrait-orbit-two"
              aria-hidden="true"
            />
            <span className="portrait-edition" aria-hidden="true">
              THE HUMAN SIDE / 01
            </span>
            <span className="portrait-background-word" aria-hidden="true">
              hello.
            </span>
            <img
              src={src}
              alt="Vansh Mirani"
              width="699"
              height="900"
              loading="lazy"
              decoding="async"
            />
            <div className="portrait-studio-vignette" aria-hidden="true" />
            <span className="portrait-studio-location">
              <MapPin size={12} aria-hidden="true" />
              Ahmedabad, India
            </span>
          </div>
          <div className="portrait-nameplate">
            <div>
              <span>Developer. Builder. Human.</span>
              <strong>
                Vansh Mirani<span>.</span>
              </strong>
            </div>
            <ArrowUpRight size={25} aria-hidden="true" />
          </div>
          <span className="portrait-glass-edge" aria-hidden="true" />
        </div>
      </div>
      <figcaption className="portrait-studio-caption">
        <span>A different light. Still me.</span>
        <button
          type="button"
          onClick={() => setLight((current) => (current + 1) % lights.length)}
          aria-label={`Change portrait background light. Current: ${palette.name}`}
        >
          <Sun size={14} aria-hidden="true" />
          <span aria-live="polite">{palette.name}</span>
          <i aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
}
