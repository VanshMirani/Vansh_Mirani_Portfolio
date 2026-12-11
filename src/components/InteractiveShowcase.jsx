import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BusFront,
  Check,
  CircleDollarSign,
  Clock3,
  ScanLine,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import MovementoDemo from "./MovementoDemo.jsx";
import "./interactive-showcase.css";

const route = [
  [56, 212],
  [130, 212],
  [185, 152],
  [277, 152],
  [331, 91],
  [467, 91],
];
const routePath = "M56 212H130L185 152H277L331 91H467";
const projectIcons = {
  movemento: ScanLine,
  smarttransit: BusFront,
  "event-flow": Ticket,
  "expense-tracker": CircleDollarSign,
};
const labels = {
  movemento: "Movemento",
  smarttransit: "SmartTransit",
  "event-flow": "Event Flow",
  "expense-tracker": "Expenses",
};

function routePosition(progress) {
  const lengths = route
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - route[i][0], y - route[i][1]));
  let distance =
    (lengths.reduce((sum, length) => sum + length, 0) * progress) / 100;
  for (let i = 0; i < lengths.length; i += 1) {
    if (distance <= lengths[i]) {
      const fraction = distance / lengths[i];
      return [
        route[i][0] + (route[i + 1][0] - route[i][0]) * fraction,
        route[i][1] + (route[i + 1][1] - route[i][1]) * fraction,
      ];
    }
    distance -= lengths[i];
  }
  return route.at(-1);
}

function TransitDemo() {
  const [progress, setProgress] = useState(23);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rangeId = useId();
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(media.matches);
      if (media.matches) setPlaying(false);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing || reducedMotion) return;
    const interval = window.setInterval(
      () => setProgress((current) => Math.min(100, current + 2)),
      120,
    );
    return () => window.clearInterval(interval);
  }, [playing, reducedMotion]);
  useEffect(() => {
    if (progress >= 100) setPlaying(false);
  }, [progress]);
  const [x, y] = routePosition(progress);
  const arrived = progress === 100;
  const minutes = Math.max(1, Math.ceil((100 - progress) / 10));
  const toggleJourney = () => {
    if (reducedMotion) {
      setProgress((current) =>
        current >= 100 ? 0 : Math.min(100, current + 25),
      );
      return;
    }
    if (arrived) setProgress(0);
    setPlaying((current) => !current);
  };
  return (
    <div className="showcase-transit">
      <div className="demo-section-heading">
        <div>
          <span className="demo-kicker">YOUR CAMPUS COMMUTE</span>
          <h3>A little less waiting.</h3>
        </div>
        <span className="demo-route-label">Route 01</span>
      </div>
      <div className="transit-map">
        <svg
          viewBox="0 0 530 280"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`Sample bus journey, ${progress}% complete`}
        >
          <defs>
            <pattern
              id={`${rangeId}-blocks`}
              width="68"
              height="68"
              patternUnits="userSpaceOnUse"
            >
              <rect
                x="9"
                y="9"
                width="46"
                height="46"
                rx="7"
                fill="#13263a"
                stroke="#1a3045"
              />
            </pattern>
            <linearGradient
              id={`${rangeId}-route`}
              x1="56"
              y1="212"
              x2="467"
              y2="91"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4d91ff" />
              <stop offset="1" stopColor="#8ed7fb" />
            </linearGradient>
          </defs>
          <rect width="530" height="280" fill="#0d1b2b" />
          <rect
            width="530"
            height="280"
            fill={`url(#${rangeId}-blocks)`}
            opacity=".75"
          />
          <path
            d="M0 104 94 104 170 23M331 280V219L489 30M0 251H244L386 105H530"
            stroke="#1d3348"
            strokeWidth="9"
            fill="none"
          />
          <path
            d="M398-5C362 60 428 99 400 157s-11 81 49 129"
            stroke="#143d4c"
            strokeWidth="23"
            fill="none"
            opacity=".75"
          />
          <rect
            x="207"
            y="39"
            width="77"
            height="60"
            rx="13"
            fill="#193b3b"
            stroke="#29504a"
          />
          <path
            d="M222 56h45M222 68h45M222 80h29"
            stroke="#345950"
            strokeWidth="2"
          />
          <path
            d={routePath}
            stroke="#4b94fb"
            strokeWidth="15"
            strokeOpacity=".08"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={routePath}
            stroke={`url(#${rangeId}-route)`}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {route
            .filter((_, i) => [0, 2, 4, 5].includes(i))
            .map(([stopX, stopY], i) => (
              <g key={i}>
                <circle
                  cx={stopX}
                  cy={stopY}
                  r="6"
                  fill="#122b42"
                  stroke="#94cfff"
                  strokeWidth="2"
                />
                <circle cx={stopX} cy={stopY} r="2" fill="#94cfff" />
              </g>
            ))}
          <text x="43" y="244" fill="#a1b5ca" fontSize="10">
            START
          </text>
          <text x="426" y="65" fill="#a1b5ca" fontSize="10">
            CAMPUS
          </text>
          <text x="216" y="121" fill="#627e90" fontSize="9">
            GREEN SPACE
          </text>
          <g transform={`translate(${x} ${y})`}>
            <circle r="25" fill="#6db7ff" fillOpacity=".1" />
            <circle r="16" fill="#8ac7ff" stroke="#d0eaff" strokeWidth="1.4" />
            <BusFront
              x="-9"
              y="-9"
              width="18"
              height="18"
              stroke="#10243b"
              strokeWidth="1.7"
            />
          </g>
        </svg>
        <div className="transit-arrival">
          <span className="arrival-symbol">
            <MapPin size={16} />
          </span>
          <div>
            <small>{arrived ? "YOU'VE ARRIVED" : "NEXT STOP"}</small>
            <strong>
              {arrived ? "Welcome to campus" : "Indus University"}
            </strong>
          </div>
          <span className="arrival-time">
            {arrived ? (
              <Check size={19} />
            ) : (
              <>
                <b>{minutes}</b> min
              </>
            )}
          </span>
        </div>
      </div>
      <div className="journey-controller">
        <button
          type="button"
          className="journey-play"
          onClick={toggleJourney}
          aria-label={
            reducedMotion
              ? "Move to next sample stop"
              : playing
                ? "Pause sample journey"
                : arrived
                  ? "Replay sample journey"
                  : "Play sample journey"
          }
        >
          {reducedMotion ? (
            <ArrowRight size={15} />
          ) : playing ? (
            <Pause size={14} />
          ) : (
            <Play size={14} />
          )}
        </button>
        <div className="journey-range">
          <label htmlFor={rangeId}>
            Try the journey{" "}
            <span>{arrived ? "Arrived" : "Drag to move the bus"}</span>
          </label>
          <input
            id={rangeId}
            type="range"
            min="0"
            max="100"
            step="1"
            value={progress}
            aria-label="Sample journey progress"
            aria-valuetext={`${progress}% complete`}
            onChange={(event) => {
              setPlaying(false);
              setProgress(Number(event.target.value));
            }}
          />
        </div>
      </div>
    </div>
  );
}

function EventDemo() {
  const [checkedIn, setCheckedIn] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const checkIn = () => {
    if (checkedIn) setRepeat(true);
    else setCheckedIn(true);
  };
  return (
    <div className="showcase-event">
      <div className="demo-section-heading">
        <div>
          <span className="demo-kicker">ONE TICKET. A GREAT EXPERIENCE.</span>
          <h3>You're on the list.</h3>
        </div>
        <span className="event-sparkle" aria-hidden="true">
          ✳
        </span>
      </div>
      <div className={`sample-ticket${checkedIn ? " ticket-checked" : ""}`}>
        <div className="sample-ticket-main">
          <span className="ticket-serial">EVENT FLOW / SAMPLE PASS</span>
          <h4>
            Build &<br />
            <em>connect.</em>
          </h4>
          <div className="ticket-event-meta">
            <span>
              <MapPin size={12} /> Campus auditorium
            </span>
            <span>
              <Clock3 size={12} /> Doors open at 10:00
            </span>
          </div>
          <div className="ticket-guest">
            <span>
              GUEST NAME<strong>Alex Morgan</strong>
            </span>
            <span>
              PASS<strong>General entry</strong>
            </span>
          </div>
        </div>
        <div className="sample-ticket-stub">
          <div className="ticket-code" aria-hidden="true">
            {Array.from({ length: 49 }, (_, i) => (
              <i
                key={i}
                className={
                  (i * 7 + Math.floor(i / 7) * 3 + (i % 3)) % 5 < 3
                    ? "is-filled"
                    : ""
                }
              />
            ))}
          </div>
          <span>DEMO–001</span>
          <span className="ticket-stub-status">
            {checkedIn ? <Check size={22} /> : <Ticket size={22} />}
          </span>
        </div>
      </div>
      <div className="ticket-validation">
        <p role="status">
          {repeat ? (
            <>
              <ShieldCheck size={16} /> Already checked in. No duplicate entry.
            </>
          ) : checkedIn ? (
            <>
              <Check size={16} /> You're in. Enjoy the event!
            </>
          ) : (
            <>
              <Ticket size={16} /> One click from ticket to check-in.
            </>
          )}
        </p>
        <div>
          <button type="button" className="demo-action" onClick={checkIn}>
            {checkedIn ? "Try again" : "Check in"}
            <ArrowRight size={14} />
          </button>
          <button
            className="demo-reset"
            type="button"
            aria-label="Reset sample ticket"
            onClick={() => {
              setCheckedIn(false);
              setRepeat(false);
            }}
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

const spending = {
  week: {
    total: 3240,
    caption: "This week",
    values: [32, 53, 39, 78, 48, 92, 62],
    labels: ["M", "T", "W", "T", "F", "S", "S"],
    items: [
      { name: "Food & coffee", amount: 1420, width: 68 },
      { name: "Getting around", amount: 860, width: 41 },
      { name: "Everything else", amount: 960, width: 46 },
    ],
  },
  month: {
    total: 12860,
    caption: "This month",
    values: [46, 72, 58, 87, 67, 95, 79],
    labels: ["01", "05", "10", "15", "20", "25", "30"],
    items: [
      { name: "Food & coffee", amount: 5840, width: 81 },
      { name: "Getting around", amount: 3200, width: 44 },
      { name: "Everything else", amount: 3820, width: 53 },
    ],
  },
};
function ExpenseDemo() {
  const [period, setPeriod] = useState("week");
  const current = spending[period];
  return (
    <div className="showcase-expenses">
      <div className="demo-section-heading">
        <div>
          <span className="demo-kicker">
            A CLEARER PICTURE OF YOUR SPENDING
          </span>
          <h3>Small spends. Big picture.</h3>
        </div>
      </div>
      <div className="expense-overview">
        <div>
          <span className="expense-caption">{current.caption}'s spending</span>
          <p className="expense-total">
            ₹{current.total.toLocaleString("en-IN")}
            <span>.00</span>
          </p>
        </div>
        <div
          className="expense-period"
          role="group"
          aria-label="Sample spending period"
        >
          <button
            type="button"
            aria-pressed={period === "week"}
            onClick={() => setPeriod("week")}
          >
            Week
          </button>
          <button
            type="button"
            aria-pressed={period === "month"}
            onClick={() => setPeriod("month")}
          >
            Month
          </button>
        </div>
      </div>
      <div
        className="expense-chart"
        role="img"
        aria-label={`${current.caption}: sample spending of ${current.total} rupees`}
      >
        <div className="expense-grid" aria-hidden="true" />
        {current.values.map((value, i) => (
          <div className="expense-bar-column" key={i}>
            <div className="expense-bar" style={{ height: `${value}%` }} />
            <span>{current.labels[i]}</span>
          </div>
        ))}
      </div>
      <div className="expense-breakdown">
        {current.items.map((item) => (
          <div className="expense-category" key={item.name}>
            <span>
              <i />
              {item.name}
            </span>
            <strong>₹{item.amount.toLocaleString("en-IN")}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InteractiveShowcase({ projects, onOpen }) {
  const [selection, setSelection] = useState(0);
  const tabRefs = useRef([]);
  const id = useId();
  const project = projects[selection] || projects[0];
  if (!project) return null;
  const Icon = projectIcons[project.id] || BusFront;
  function navigateTabs(event, index) {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % projects.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + projects.length) % projects.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = projects.length - 1;
    else return;
    event.preventDefault();
    setSelection(next);
    tabRefs.current[next]?.focus();
  }
  return (
    <section className="interactive-showcase" aria-label="Explore my projects">
      <div
        className="showcase-tabs"
        role="tablist"
        aria-label="Project previews"
      >
        {projects.map((item, index) => {
          const TabIcon = projectIcons[item.id] || BusFront;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selection === index}
              aria-controls={`${id}-panel`}
              tabIndex={selection === index ? 0 : -1}
              onClick={() => setSelection(index)}
              onKeyDown={(event) => navigateTabs(event, index)}
            >
              <TabIcon size={15} />
              {labels[item.id] || item.title}
            </button>
          );
        })}
      </div>
      <div className="showcase-window">
        <div className="showcase-window-bar">
          <div className="window-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="window-app-name">
            <Icon size={12} />
            {project.title}
          </span>
          <span className="sample-data-label">Sample data</span>
        </div>
        <div
          className="showcase-panel"
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${selection}`}
          key={project.id}
        >
          {project.id === "movemento" ? (
            <MovementoDemo />
          ) : project.id === "smarttransit" ? (
            <TransitDemo />
          ) : project.id === "event-flow" ? (
            <EventDemo />
          ) : (
            <ExpenseDemo />
          )}
        </div>
        <div className="showcase-window-footer">
          <div className="showcase-tech-tags" aria-label="Project technologies">
            {project.tags
              .filter((tag) => tag !== "JavaScript" && tag !== "Express.js")
              .slice(0, 3)
              .map((tag) => (
                <span key={tag}>{tag.replace(".js", "")}</span>
              ))}
          </div>
          <div className="showcase-project-actions">
            <button
              type="button"
              onClick={(event) => onOpen(project, event.currentTarget)}
            >
              View project <ArrowUpRight size={14} />
            </button>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} live demo`}
              >
                Live site <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="showcase-footnote">
        <span>Interactive previews, made for a quick look.</span>
        <span>
          0{selection + 1} <i>/ 0{projects.length}</i>
        </span>
      </div>
    </section>
  );
}
