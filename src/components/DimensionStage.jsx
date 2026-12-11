import { useEffect, useId, useRef, useState } from "react";
import { Braces, Database, Layers3, PanelsTopLeft } from "lucide-react";
import "./dimension-stage.css";

export default function DimensionStage({ children }) {
  const [expanded, setExpanded] = useState(false);
  const sceneRef = useRef(null);
  const frameRef = useRef(null);
  const motionRef = useRef(false);
  const id = useId();

  const resetPerspective = () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    const scene = sceneRef.current;
    if (!scene) return;
    scene.style.setProperty("--dimension-x", "0deg");
    scene.style.setProperty("--dimension-y", "0deg");
    scene.style.setProperty("--dimension-light-x", "50%");
    scene.style.setProperty("--dimension-light-y", "35%");
  };

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      motionRef.current = pointer.matches && !reduced.matches;
      if (!motionRef.current) resetPerspective();
    };
    update();
    pointer.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      pointer.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const movePerspective = (event) => {
    if (!motionRef.current || event.pointerType !== "mouse" || event.buttons) {
      return;
    }
    // Keep the demo controls steady while the visitor operates them.
    if (event.target.closest("button, a, input, select, textarea")) return;
    const scene = sceneRef.current;
    if (!scene) return;
    const bounds = scene.getBoundingClientRect();
    const x = Math.min(
      1,
      Math.max(0, (event.clientX - bounds.left) / bounds.width),
    );
    const y = Math.min(
      1,
      Math.max(0, (event.clientY - bounds.top) / bounds.height),
    );
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      scene.style.setProperty("--dimension-x", `${(0.5 - y) * 6}deg`);
      scene.style.setProperty("--dimension-y", `${(x - 0.5) * 6}deg`);
      scene.style.setProperty("--dimension-light-x", `${x * 100}%`);
      scene.style.setProperty("--dimension-light-y", `${y * 100}%`);
      frameRef.current = null;
    });
  };

  const toggle = () => {
    resetPerspective();
    setExpanded((value) => !value);
  };

  return (
    <div className={`dimension-stage${expanded ? " dimension-expanded" : ""}`}>
      <div className="dimension-toolbar">
        <span className="dimension-hint">
          <i aria-hidden="true" />
          {expanded
            ? "The pieces behind the experience"
            : "Try a project. Peek inside."}
        </span>
        <button
          type="button"
          className="dimension-toggle"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={toggle}
        >
          <Layers3 size={14} aria-hidden="true" />
          {expanded ? "Put it together" : "Behind the screen"}
          <span className="dimension-toggle-mark" aria-hidden="true">
            {expanded ? "−" : "+"}
          </span>
        </button>
      </div>
      <div
        className="dimension-scene"
        ref={sceneRef}
        onPointerMove={movePerspective}
        onPointerLeave={resetPerspective}
      >
        <div className="dimension-layers" id={id} aria-hidden={!expanded}>
          <div className="dimension-sheet dimension-sheet-data">
            <div className="dimension-sheet-traces" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="dimension-sheet-label">
              <span>
                <Database size={13} aria-hidden="true" />
                03 / Data
              </span>
              <span>
                Databases <i aria-hidden="true" />
              </span>
            </div>
          </div>
          <div className="dimension-sheet dimension-sheet-logic">
            <div className="dimension-sheet-traces" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="dimension-sheet-label">
              <span>
                <Braces size={14} aria-hidden="true" />
                02 / Logic
              </span>
              <span>
                Node.js <i aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
        <div className="dimension-front">
          {children}
          <div className="dimension-reflection" aria-hidden="true" />
          <div className="dimension-front-label" aria-hidden={!expanded}>
            <span>
              <PanelsTopLeft size={13} aria-hidden="true" />
              01 / Interface
            </span>
            <span>
              React <i aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
      <span className="dimension-announcement" role="status">
        {expanded
          ? "Exploded view: interface, logic, and data. All project controls still work."
          : "Showcase assembled."}
      </span>
    </div>
  );
}
