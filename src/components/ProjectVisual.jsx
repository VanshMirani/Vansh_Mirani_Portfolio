import { useId } from "react";
import { BusFront } from "lucide-react";
import ProjectArtwork from "./ProjectArtwork.jsx";
import "./project-visual.css";

function TransitVisual({ id }) {
  const stops = [
    [122, 194],
    [192, 153],
    [267, 188],
    [356, 136],
    [447, 171],
  ];
  return (
    <svg
      className="project-visual-scene"
      viewBox="0 0 600 300"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${id}-map`}
          x1="88"
          y1="95"
          x2="466"
          y2="262"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#18324A" />
          <stop offset="1" stopColor="#0F1F35" />
        </linearGradient>
        <linearGradient
          id={`${id}-route`}
          x1="122"
          y1="194"
          x2="447"
          y2="171"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#65DCD5" />
          <stop offset=".55" stopColor="#85B7FF" />
          <stop offset="1" stopColor="#C5D9FF" />
        </linearGradient>
      </defs>
      <ellipse cx="300" cy="253" rx="208" ry="17" fill="#040B15" opacity=".6" />
      <path d="M65 181 280 58 536 178 321 292 65 193Z" fill="#091625" />
      <path
        d="M65 181 280 58 536 178 321 280Z"
        fill={`url(#${id}-map)`}
        stroke="#41698C"
        strokeOpacity=".55"
      />
      <g stroke="#547492" strokeOpacity=".24" strokeWidth="1">
        <path d="m105 158 257 118M147 134l256 119M189 110l257 121M232 86l256 123" />
        <path d="M110 203 326 79M158 226 374 101M207 249 423 124M257 272 472 147" />
      </g>
      <g fill="#29445F" stroke="#486580" strokeOpacity=".35">
        <path d="m176 110 38-22 38 18-38 22Z" />
        <path d="m309 207 42-24 40 19-42 23Z" />
        <path d="m392 124 26-15 36 17-26 15Z" />
        <path d="m145 211 31-18 35 16-31 18Z" />
      </g>
      <path
        d="M122 194 192 153 267 188 356 136 447 171"
        stroke="#6BA9FE"
        strokeOpacity=".1"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M122 194 192 153 267 188 356 136 447 171"
        stroke={`url(#${id}-route)`}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {stops.map(([x, y], index) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={y + 5}
            rx="8"
            ry="4"
            fill="#060E19"
            opacity=".6"
          />
          <circle
            cx={x}
            cy={y}
            r={index === 3 ? 8 : 5}
            fill="#11243A"
            stroke={index === 0 ? "#65DCD5" : "#BDD9FF"}
            strokeWidth="2"
          />
          {index === 3 && <circle cx={x} cy={y} r="3" fill="#A8D2FF" />}
        </g>
      ))}
      <path
        d="M356 126V99"
        stroke="#AACFFF"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <rect
        x="332"
        y="51"
        width="48"
        height="48"
        rx="14"
        fill="#5C93E4"
        stroke="#C8E1FF"
      />
      <rect
        x="336"
        y="55"
        width="40"
        height="40"
        rx="10"
        fill="#B3D9FF"
        fillOpacity=".12"
      />
      <BusFront
        x="342"
        y="61"
        width="28"
        height="28"
        stroke="#F0F7FF"
        strokeWidth="1.6"
      />
      <g transform="translate(73 55)">
        <rect
          width="150"
          height="42"
          rx="11"
          fill="#13283E"
          stroke="#537697"
          strokeOpacity=".7"
        />
        <circle cx="18" cy="21" r="4" fill="#75DED1" />
        <text x="31" y="25" fill="#D6E7F7" fontSize="12" fontWeight="500">
          The campus commute
        </text>
      </g>
      <g transform="translate(409 221)">
        <rect width="112" height="35" rx="10" fill="#0D1B2C" stroke="#36536E" />
        <path
          d="M14 17h12m-4-4 4 4-4 4"
          stroke="#A9CBFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="36" y="21" fill="#B7CDE3" fontSize="11">
          Sample route
        </text>
      </g>
    </svg>
  );
}

function TicketMark() {
  return (
    <g fill="#1C3E69">
      <path
        fillRule="evenodd"
        d="M0 0h21v21H0V0Zm4 4v13h13V4H4ZM31 0h21v21H31V0Zm4 4v13h13V4H35ZM0 31h21v21H0V31Zm4 4v13h13V35H4Z"
      />
      <path d="M7 7h7v7H7zM38 7h7v7h-7zM7 38h7v7H7zM27 25h6v6h-6zM38 28h7v7h-7zM47 25h5v5h-5zM27 37h6v6h-6zM34 45h7v7h-7zM44 38h8v8h-8zM24 48h5v4h-5z" />
    </g>
  );
}

function EventVisual({ id }) {
  const outline =
    "M18 0H334Q352 0 352 18V65C333 65 333 95 352 95V150Q352 168 334 168H18Q0 168 0 150V95C19 95 19 65 0 65V18Q0 0 18 0Z";
  return (
    <svg
      className="project-visual-scene"
      viewBox="0 0 600 300"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${id}-ticket`}
          x1="0"
          y1="0"
          x2="352"
          y2="168"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D4EAFF" />
          <stop offset=".55" stopColor="#ACCAFC" />
          <stop offset="1" stopColor="#839DEB" />
        </linearGradient>
      </defs>
      <ellipse
        cx="301"
        cy="253"
        rx="184"
        ry="15"
        fill="#050C18"
        opacity=".55"
      />
      <g transform="translate(109 76) rotate(7 176 84)">
        <path d={outline} fill="#1E3557" stroke="#54759C" />
        <path
          d="M28 32h159M28 47h106M28 124h67"
          stroke="#7393B9"
          strokeOpacity=".45"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(123 63) rotate(-9 176 84)">
        <path d={outline} transform="translate(-3 7)" fill="#3D5E97" />
        <path
          d={outline}
          fill={`url(#${id}-ticket)`}
          stroke="#DBEBFF"
          strokeOpacity=".85"
        />
        <path
          d="M246 10V158"
          stroke="#365B92"
          strokeOpacity=".4"
          strokeDasharray="3 5"
        />
        <text
          x="27"
          y="30"
          fill="#305583"
          fontSize="9"
          letterSpacing="2.3"
          fontWeight="600"
        >
          ADMIT ONE
        </text>
        <text
          x="26"
          y="76"
          fill="#102E54"
          fontSize="30"
          fontWeight="700"
          letterSpacing="-1.2"
        >
          EVENT FLOW
        </text>
        <text x="28" y="99" fill="#365D88" fontSize="12">
          Good moments. One ticket away.
        </text>
        <rect
          x="27"
          y="123"
          width="62"
          height="22"
          rx="11"
          stroke="#5478A8"
          strokeOpacity=".6"
        />
        <text
          x="58"
          y="137"
          textAnchor="middle"
          fill="#274F7F"
          fontSize="9"
          letterSpacing="1.6"
          fontWeight="600"
        >
          SAMPLE
        </text>
        <path
          d="M184 130h27m-5-5 5 5-5 5"
          stroke="#274F7F"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="translate(273 54)">
          <TicketMark />
        </g>
        <text
          x="299"
          y="129"
          textAnchor="middle"
          fill="#305583"
          fontSize="8"
          letterSpacing="1.4"
        >
          MAKE IT HAPPEN
        </text>
      </g>
      <circle cx="490" cy="64" r="4" fill="#B7D4FF" opacity=".65" />
      <path
        d="M81 204h12m-6-6v12M512 217h8m-4-4v8"
        stroke="#89AAE3"
        strokeOpacity=".7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExpenseVisual({ id }) {
  return (
    <svg
      className="project-visual-scene"
      viewBox="0 0 600 300"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${id}-chart`}
          x1="300"
          y1="109"
          x2="300"
          y2="224"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8C9DFF" stopOpacity=".35" />
          <stop offset="1" stopColor="#8C9DFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={`${id}-panel`}
          x1="112"
          y1="54"
          x2="489"
          y2="253"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1D2A4A" />
          <stop offset="1" stopColor="#121D33" />
        </linearGradient>
      </defs>
      <g transform="rotate(-4 300 150)">
        <rect
          x="96"
          y="55"
          width="411"
          height="208"
          rx="19"
          fill="#070F1F"
          opacity=".7"
        />
        <rect
          x="96"
          y="47"
          width="411"
          height="208"
          rx="19"
          fill={`url(#${id}-panel)`}
          stroke="#52658D"
          strokeOpacity=".75"
        />
        <text x="119" y="79" fill="#DCE5FA" fontSize="13" fontWeight="500">
          Spending overview
        </text>
        <rect x="423" y="63" width="63" height="23" rx="11.5" fill="#26375B" />
        <text
          x="454.5"
          y="78"
          fill="#ACBEE8"
          fontSize="9"
          textAnchor="middle"
          letterSpacing="1.2"
        >
          SAMPLE
        </text>
        <path
          d="M118 110H486M118 144H486M118 178H486M118 212H486"
          stroke="#6D7BA3"
          strokeOpacity=".15"
        />
        <path
          d="M120 187C142 185 144 164 168 165S195 184 220 172 248 124 271 130 296 158 322 144 345 161 368 145 400 113 424 120 456 99 483 106V213H120Z"
          fill={`url(#${id}-chart)`}
        />
        <path
          d="M120 187C142 185 144 164 168 165S195 184 220 172 248 124 271 130 296 158 322 144 345 161 368 145 400 113 424 120 456 99 483 106"
          stroke="#A2B1FF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="322" cy="144" r="7" fill="#889DFB" fillOpacity=".2" />
        <circle cx="322" cy="144" r="3.5" fill="#DBE5FF" />
        <g fill="#8D9BB8" fontSize="9">
          <text x="120" y="232">
            MON
          </text>
          <text x="232" y="232">
            WED
          </text>
          <text x="352" y="232">
            FRI
          </text>
          <text x="467" y="232">
            SUN
          </text>
        </g>
      </g>
      <g transform="translate(59 179) rotate(5 84 34)">
        <rect
          width="152"
          height="72"
          rx="13"
          fill="#203354"
          stroke="#6282AE"
          strokeOpacity=".7"
        />
        <circle cx="22" cy="24" r="5" fill="#94B9FF" />
        <text x="36" y="28" fill="#D1DEF5" fontSize="11">
          Everyday spending
        </text>
        <rect x="17" y="43" width="73" height="5" rx="2.5" fill="#8DADFF" />
        <rect x="17" y="54" width="42" height="4" rx="2" fill="#607EA8" />
        <text x="130" y="54" textAnchor="end" fill="#9AAECD" fontSize="9">
          A little clearer.
        </text>
      </g>
    </svg>
  );
}

function MovementoVisual({ id }) {
  const joints = [
    [214, 215], [184, 186], [166, 166], [151, 154],
    [193, 165], [186, 137], [183, 114], [181, 96],
    [215, 158], [214, 127], [213, 103], [212, 85],
    [237, 162], [240, 134], [243, 113], [245, 98],
    [255, 175], [268, 153], [277, 138], [284, 125],
  ];
  const waveHeights = [9, 17, 26, 13, 31, 20, 10, 24, 16, 8, 19, 12];

  return (
    <svg
      className="project-visual-scene"
      viewBox="0 0 600 300"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-movement-panel`} x1="83" y1="64" x2="373" y2="258" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1D3A54" />
          <stop offset="1" stopColor="#102237" />
        </linearGradient>
        <linearGradient id={`${id}-movement-line`} x1="151" y1="96" x2="284" y2="215" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B7E8F6" />
          <stop offset="1" stopColor="#75AFFF" />
        </linearGradient>
      </defs>
      <ellipse cx="299" cy="261" rx="214" ry="16" fill="#030C17" opacity=".6" />
      <g transform="rotate(-5 232 151)">
        <rect x="67" y="62" width="332" height="193" rx="17" fill="#0A1625" stroke="#294862" />
        <rect x="71" y="53" width="332" height="193" rx="17" fill={`url(#${id}-movement-panel)`} stroke="#5B80A2" strokeOpacity=".8" />
        <path d="M72 87H402" stroke="#54738F" strokeOpacity=".35" />
        <circle cx="88" cy="70" r="3" fill="#7AB4D5" />
        <circle cx="99" cy="70" r="3" fill="#5A7996" />
        <circle cx="110" cy="70" r="3" fill="#3D5873" />
        <text x="134" y="74" fill="#D2E6F7" fontSize="10" letterSpacing="2">MOVEMENTO</text>
        <text x="373" y="74" fill="#8EAFCB" fontSize="9" textAnchor="end">SAMPLE</text>
        <g stroke="#43617D" strokeOpacity=".22">
          <path d="M101 112H375M101 148H375M101 184H375M101 220H375" />
          <path d="M122 96V231M166 96V231M210 96V231M254 96V231M298 96V231M342 96V231" />
        </g>
        <path d="M138 133V108h24M272 108h25v25M297 197v27h-24M162 224h-24v-25" stroke="#78B8DD" strokeOpacity=".65" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M214 215 184 186 166 166 151 154M214 215 193 165 186 137 183 114 181 96M214 215 215 158 214 127 213 103 212 85M214 215 237 162 240 134 243 113 245 98M214 215 255 175 268 153 277 138 284 125M193 165 215 158 237 162 255 175" stroke={`url(#${id}-movement-line)`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {joints.map(([x, y], index) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={index === 0 ? 5 : 3} fill="#C0E8FF" stroke="#203F5A" strokeWidth="1.3" />
        ))}
        <circle cx="214" cy="215" r="11" stroke="#95D1FF" strokeOpacity=".35" />
        <path d="M316 151h47m-7-6 7 6-7 6" stroke="#7DB3E3" strokeOpacity=".65" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(361 59) rotate(4 80 25)">
        <rect width="155" height="49" rx="13" fill="#18364F" stroke="#638EAF" />
        <circle cx="23" cy="24.5" r="12" fill="#2A4E6A" />
        <path d="M17 22h3l4-4v13l-4-4h-3v-5Zm10-2c4 3 4 6 0 9" stroke="#C0E6FF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        {waveHeights.map((height, index) => (
          <rect key={index} x={46 + index * 7} y={(49 - height) / 2} width="3" height={height} rx="1.5" fill={index < 7 ? "#B1DEFF" : "#5881A2"} />
        ))}
      </g>
      <g transform="translate(329 132) rotate(4 105 60)">
        <rect x="-3" y="7" width="206" height="114" rx="15" fill="#091623" />
        <rect width="206" height="114" rx="15" fill="#C2DEFA" stroke="#E0F0FF" />
        <text x="17" y="25" fill="#3A6287" fontSize="9" fontWeight="600" letterSpacing="1.6">MOTION, IN WORDS.</text>
        <text x="17" y="51" fill="#173957" fontSize="17" fontWeight="600">Follow the movement.</text>
        <path d="M17 64H189" stroke="#91B3D1" strokeOpacity=".6" />
        <rect x="17" y="78" width="39" height="20" rx="6" fill="#A4C7E6" />
        <text x="36.5" y="91" fill="#294F72" fontSize="9" textAnchor="middle">00:08</text>
        <text x="66" y="91" fill="#3A6287" fontSize="11">A clearer recap.</text>
      </g>
      <circle cx="92" cy="244" r="4" fill="#91CBEE" opacity=".65" />
      <path d="M534 116h10m-5-5v10" stroke="#85B5DB" strokeOpacity=".7" strokeLinecap="round" />
    </svg>
  );
}

export default function ProjectVisual({ project }) {
  const id = `project-visual-${useId().replace(/:/g, "")}`;
  let visual;
  if (project.id === "movemento") visual = <MovementoVisual id={id} />;
  else if (project.id === "smarttransit") visual = <TransitVisual id={id} />;
  else if (project.id === "event-flow") visual = <EventVisual id={id} />;
  else if (project.id === "expense-tracker") visual = <ExpenseVisual id={id} />;
  else visual = <ProjectArtwork project={project} />;

  return (
    <div
      className={`project-visual project-visual--${project.id}`}
      role="img"
      aria-label={`Illustrative concept preview for ${project.title}`}
    >
      {visual}
      <span className="project-visual-caption" aria-hidden="true">
        <span />
        Concept preview
      </span>
    </div>
  );
}
