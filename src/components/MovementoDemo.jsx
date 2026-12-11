import { useId, useState } from "react";
import { ScanLine } from "lucide-react";
import "./movemento-demo.css";

// Illustrative samples only: no camera, model download, or AI request.
const moments = [
  {
    label: "Wave",
    time: "00:02",
    description: "A hand waves from side to side.",
    left: [[176, 113], [153, 146]],
    right: [[309, 99], [328, 51]],
  },
  {
    label: "Hands up",
    time: "00:05",
    description: "Both hands are raised above the shoulders.",
    left: [[177, 71], [163, 32]],
    right: [[303, 71], [317, 32]],
  },
  {
    label: "Arms out",
    time: "00:09",
    description: "Both arms extend outward to the sides.",
    left: [[159, 100], [109, 100]],
    right: [[321, 100], [371, 100]],
  },
];

export default function MovementoDemo() {
  const [selected, setSelected] = useState(0);
  const recapId = useId();
  const moment = moments[selected];
  const joints = [[208, 100], [272, 100], ...moment.left, ...moment.right];

  return (
    <div className="showcase-movemento">
      <div className="demo-section-heading">
        <div>
          <span className="demo-kicker">MOVEMENT, PUT INTO WORDS</span>
          <h3>Every action tells a story.</h3>
        </div>
        <ScanLine size={22} aria-hidden="true" />
      </div>
      <div className="movemento-stage">
        <span className="movemento-stage-label" aria-hidden="true">
          ILLUSTRATED MOMENT <span>{moment.time}</span>
        </span>
        <svg viewBox="0 0 480 210" fill="none" aria-hidden="true">
          <path d="M42 40V24h16M422 24h16v16M42 170v16h16M422 186h16v-16"
            stroke="#53769c" strokeWidth="1.5" />
          <ellipse cx="240" cy="192" rx="87" ry="8" fill="#071321" />
          <path d="M188 202l9-69q2-31 26-31h34q24 0 26 31l9 69"
            fill="#18334d" stroke="#376187" strokeWidth="2" />
          <circle cx="240" cy="67" r="24" fill="#244866" stroke="#769cc5" strokeWidth="2" />
          <path d="M229 89v13m22-13v13" stroke="#769cc5" strokeWidth="2" />
          {[[[208, 100], ...moment.left], [[272, 100], ...moment.right]].map((arm, index) => (
            <g key={index}>
              <polyline points={arm.map((joint) => joint.join(",")).join(" ")}
                stroke="#234867" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points={arm.map((joint) => joint.join(",")).join(" ")}
                stroke="#98caff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
          {joints.map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r="4" fill="#b7e2ff" stroke="#305c7d" strokeWidth="2" />
          ))}
          {selected === 0 && (
            <g stroke="#83d8db" strokeWidth="1.5" strokeLinecap="round">
              <path d="M344 38q9 11 3 23M354 32q14 18 7 35" />
            </g>
          )}
          <path d="M208 100h64l-9 67h-46Z" stroke="#6b9dbe" strokeOpacity=".4" strokeDasharray="3 5" />
        </svg>
      </div>
      <div className="movemento-recap" id={recapId} role="status" aria-atomic="true">
        <span>{moment.time}</span>
        <p>{moment.description}</p>
      </div>
      <div className="movemento-moments" role="group" aria-label="Explore sample movement moments">
        {moments.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={selected === index}
            aria-controls={recapId} onClick={() => setSelected(index)}>
            <small>{item.time}</small>{item.label}
          </button>
        ))}
      </div>
      <p className="movemento-demo-hint">Pick a moment. Follow the action.</p>
    </div>
  );
}
