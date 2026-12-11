import { useId, useState } from "react";
import { ArrowUpRight, Braces, Database, PanelsTopLeft } from "lucide-react";
import "./skills-evidence.css";

const layers = [
  {
    id: "interface",
    label: "Interface",
    icon: PanelsTopLeft,
    description: "The screens people see. The details they feel.",
    tools: ["React.js", "JavaScript", "HTML", "CSS"],
    examples: [
      {
        id: "smarttransit",
        note: "Maps and dedicated transport screens for each user role.",
      },
      {
        id: "movemento",
        note: "Narrated tutorials, captions, and keyboard-friendly controls.",
      },
    ],
  },
  {
    id: "server",
    label: "Server",
    icon: Braces,
    description: "Connecting the interface to the work behind it.",
    tools: ["Node.js", "Express.js", "Postman"],
    examples: [
      {
        id: "event-flow",
        note: "Booking workflows and backend payment verification.",
      },
      {
        id: "smarttransit",
        note: "Connecting the React interface to transport APIs.",
      },
    ],
  },
  {
    id: "data",
    label: "Data",
    icon: Database,
    description: "Giving events, bookings, and everyday records a home.",
    tools: ["PostgreSQL", "MongoDB", "Prisma", "SQLite"],
    examples: [
      {
        id: "event-flow",
        note: "Event and booking records with PostgreSQL and Prisma.",
      },
      {
        id: "movemento",
        note: "Searchable, editable recaps saved in SQLite and exported to share.",
      },
    ],
  },
];

export default function SkillsEvidence({ projects, onOpen }) {
  const [selected, setSelected] = useState("interface");
  const titleId = useId();
  const panelId = useId();
  const layer = layers.find((item) => item.id === selected);
  const examples = layer.examples
    .map((example) => ({
      ...example,
      project: projects.find((project) => project.id === example.id),
    }))
    .filter((example) => example.project);

  return (
    <section className="skills-evidence" id="skills" aria-labelledby={titleId}>
      <div className="skills-evidence-heading">
        <h3 id={titleId}>
          Tools, put to work<span>.</span>
        </h3>
        <p>Explore a layer of the build.</p>
      </div>
      <div className="skills-evidence-layout">
        <div
          className="skills-evidence-selector"
          role="group"
          aria-label="Explore skills by layer"
        >
          {layers.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                aria-pressed={selected === item.id}
                aria-controls={panelId}
                onClick={() => setSelected(item.id)}
              >
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>{item.label}</span>
                <small aria-hidden="true">0{index + 1}</small>
              </button>
            );
          })}
        </div>
        <div className="skills-evidence-panel" id={panelId}>
          <div className="skills-evidence-intro">
            <p>{layer.description}</p>
            <ul
              className="skills-evidence-tools"
              aria-label={`${layer.label} tools`}
            >
              {layer.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <div className="skills-evidence-examples">
            {examples.map(({ project, note }) => (
              <button
                type="button"
                key={project.id}
                className="skills-evidence-project"
                aria-label={`Explore ${project.title} ${layer.label.toLowerCase()} work`}
                onClick={(event) => onOpen(project, event.currentTarget)}
              >
                <span className="skills-evidence-project-title">
                  {project.title}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
                <span className="skills-evidence-project-note">{note}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <span className="skills-evidence-sr" role="status">
        Showing {layer.label.toLowerCase()} tools and project examples.
      </span>
    </section>
  );
}
