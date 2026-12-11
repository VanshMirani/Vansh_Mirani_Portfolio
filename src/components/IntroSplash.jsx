import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./intro-splash.css";

function IdeaFragments() {
  return (
    <div className="intro-portal-scene" aria-hidden="true">
      <div className="intro-portal-halo">
        <i />
        <i />
      </div>
      <div className="intro-portal-floor" />
      <svg className="intro-idea-thread" viewBox="0 0 600 380" fill="none">
        <path
          className="intro-thread-shadow"
          d="M125 211C194 107 204 101 300 164S431 297 482 163"
        />
        <path
          className="intro-thread-light"
          d="M125 211C194 107 204 101 300 164S431 297 482 163"
        />
        <circle cx="125" cy="211" r="4" />
        <circle cx="300" cy="164" r="4" />
        <circle cx="482" cy="163" r="4" />
      </svg>
      <div className="intro-fragment intro-fragment-map">
        <span className="intro-fragment-label">01 / FIND A WAY</span>
        <svg viewBox="0 0 170 105" fill="none">
          <path
            d="M0 22H170M0 52H170M0 82H170M26 0V105M66 0V105M106 0V105M146 0V105"
            className="intro-fragment-grid"
          />
          <path
            d="M19 83 55 57H90L121 25H155"
            stroke="#a9d6ff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M19 83 55 57H90L121 25H155"
            stroke="#78b7ff"
            strokeWidth="9"
            opacity=".12"
          />
          <circle cx="19" cy="83" r="4" />
          <circle cx="90" cy="57" r="4" />
          <circle cx="155" cy="25" r="4" />
        </svg>
        <div className="intro-fragment-bottom">
          <span>A to somewhere better.</span>
          <ArrowUpRight size={12} />
        </div>
      </div>
      <div className="intro-fragment intro-fragment-ticket">
        <span className="intro-fragment-label">02 / MAKE IT HAPPEN</span>
        <span className="intro-ticket-type">
          You’re
          <br />
          <em>in.</em>
        </span>
        <div className="intro-ticket-tear" />
        <svg viewBox="0 0 110 27" fill="none">
          <path
            d="M3 1V26M9 1V26M13 1V26M20 1V26M29 1V26M34 1V26M40 1V26M46 1V26M51 1V26M59 1V26M65 1V26M71 1V26M78 1V26M83 1V26M91 1V26M97 1V26M106 1V26"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>
      <div className="intro-fragment intro-fragment-chart">
        <span className="intro-fragment-label">03 / SEE THE PATTERN</span>
        <div className="intro-fragment-chart-bars">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="intro-fragment-bottom">
          <span>Small details. Big picture.</span>
          <ArrowUpRight size={12} />
        </div>
      </div>
      <div className="intro-portal-seam" />
      <span className="intro-scene-coordinate intro-coordinate-left">
        IDEA / 001
      </span>
      <span className="intro-scene-coordinate intro-coordinate-right">
        ∞ POSSIBILITIES
      </span>
      <div className="intro-orbit-point intro-orbit-point-one" />
      <div className="intro-orbit-point intro-orbit-point-two" />
    </div>
  );
}

/** A short automatic introduction, mounted once per tab session by the parent. */
export default function IntroSplash({ onComplete }) {
  const dialogRef = useRef(null);
  const callbackRef = useRef(onComplete);
  const finishRef = useRef(() => {});
  const completedRef = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const titleId = useId();

  useEffect(() => {
    callbackRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (completedRef.current) return;
    const dialog = dialogRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const previousOverflow = document.body.style.overflow;
    let finished = false;
    let exitTimer;
    let completeTimer;
    const finish = () => {
      if (finished || completedRef.current) return;
      finished = true;
      completedRef.current = true;
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      callbackRef.current?.();
    };
    finishRef.current = finish;

    if (motion.matches || typeof dialog.showModal !== "function") {
      finish();
      return;
    }

    setLeaving(false);
    dialog.showModal();
    document.body.style.overflow = "hidden";
    exitTimer = window.setTimeout(() => setLeaving(true), 2280);
    completeTimer = window.setTimeout(finish, 2820);
    const onMotionChange = () => {
      if (motion.matches) finish();
    };
    motion.addEventListener("change", onMotionChange);

    return () => {
      finished = true;
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
      motion.removeEventListener("change", onMotionChange);
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      finishRef.current = () => {};
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`intro-splash${leaving ? " intro-splash-leaving" : ""}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        finishRef.current();
      }}
    >
      <div className="intro-splash-grid" aria-hidden="true" />
      <header className="intro-splash-header">
        <span className="intro-splash-name">
          Vansh Mirani<span>DEVELOPER & BUILDER</span>
        </span>
      </header>
      <div className="intro-splash-content">
        <IdeaFragments />
        <div className="intro-splash-copy">
          <p>A LITTLE CURIOSITY GOES A LONG WAY</p>
          <h2 id={titleId}>
            An idea, <em>taking shape.</em>
          </h2>
          <span>Thoughtfully built. Ready to explore.</span>
        </div>
      </div>
      <footer className="intro-splash-footer">
        <span>THINK IT. BUILD IT. MAKE IT CLICK.</span>
        <span>
          WELCOME TO MY LITTLE CORNER OF THE WEB <i aria-hidden="true" />
        </span>
      </footer>
    </dialog>
  );
}
