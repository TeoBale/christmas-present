import s from "./scenery.module.css"

function Restaurant({
  name,
  paint,
  awning,
}: {
  name: string
  paint: string
  awning: string
}) {
  return (
    <g>
      <path d="M0 0H240V500H0" fill={paint} />
      <path
        d="M-6 0H246V12H-6M0 172H240V185H0M0 474H240V500H0"
        fill="#84402e"
      />
      <path d="M0 12H240V23H0M0 185H240V196H0" fill="#a84935" opacity=".42" />
      {[62, 178].map((x) => (
        <g key={x} transform={`translate(${x} 39)`}>
          <path
            d="M-26 99V20a26 26 0 0 1 52 0V99Z"
            fill="#354447"
            stroke="#ffedc7"
            strokeWidth="7"
          />
          <path d="M0 -3V99M-26 36H26" stroke="#ffd398" strokeWidth="4" />
          <path d="M-53 20H-31V95H-53ZM31 20H53V95H31Z" fill="#32645c" />
          <path
            d="M-42 26V92M42 26V92"
            stroke="#193e42"
            strokeWidth="15"
            strokeDasharray="3 4"
          />
          <use href="#planter" y="106" />
        </g>
      ))}
      <rect
        x="14"
        y="202"
        width="212"
        height="50"
        rx="4"
        fill="#273f39"
        stroke="#fff1ce"
        strokeWidth="4"
      />
      <text
        x="120"
        y="235"
        textAnchor="middle"
        fill="#ffdfa1"
        fontFamily="var(--font-display),serif"
        fontSize="25"
      >
        {name}
      </text>
      <path
        d="M18 484V305H222V484"
        fill="#67312b"
        stroke="#ffe8b7"
        strokeWidth="8"
      />
      {[34, 98, 162].map((x) => (
        <g key={x}>
          <rect x={x} y="312" width="44" height="119" fill="#fa9a44" />
          <path d={`M${x + 4} 312v118l36 -54v-64Z`} fill="#ffcf72" />
          <path
            d={`M${x + 22} 312v119m-22 -63h44`}
            stroke="#914636"
            strokeWidth="4"
          />
          <rect x={x} y="444" width="44" height="23" fill="#964936" />
        </g>
      ))}
      <path d="M0 317H240L232 343H8Z" fill="#542328" opacity=".32" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M${i * 20} 263h20l${(i + 1) * 1.6 - 9.6} 43v6a10.8 11 0 0 1 -21.6 0v-6Z`}
          fill={i % 2 ? "#fff0c8" : awning}
        />
      ))}
      <path d="M-10 306H250" stroke="#572d28" opacity=".23" strokeWidth="4" />
    </g>
  )
}

export function Osteria() {
  return (
    <svg viewBox="0 0 640 800" aria-hidden="true">
      <defs>
        <g id="planter">
          <path d="M-35 -13H35L31 8H-31Z" fill="#a74531" />
          <path
            d="M-44 -11Q-60 -25 -32 -27Q-29 -45 -11 -28Q4 -44 18 -26Q42 -39 46 -12Q11 -15 -44 -11"
            fill="#204b3c"
          />
          {[-30, -14, 2, 17, 30].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={-21 - (i % 2) * 9}
              r="6"
              fill={i % 2 ? "#ee5440" : "#ffb948"}
            />
          ))}
        </g>
        <g id="table">
          <path
            d="M-64 4V-62Q-64 -78 -50 -78H-33V6M64 4V-62Q64 -78 50 -78H33V6M-63 -29H-32M63 -29H32M0 5V-39"
            fill="none"
            stroke="#6b3428"
            strokeWidth="6"
          />
          <path d="M-44 -55H44L52 -20H-52Z" fill="#fdf1cf" />
          <path
            d="M-39 -45H39M-44 -29H44M-31 -53V-20M-14 -53V-20M3 -53V-20M20 -53V-20M37 -53V-20"
            stroke="#d84934"
            opacity=".6"
            strokeWidth="7"
          />
          <path d="M0 -55V-80" stroke="#216050" strokeWidth="7" />
          <circle cy="-81" r="6" fill="#f24d38" />
        </g>
        <g id="bush">
          <path d="M-27 -49H27L20 0H-20Z" fill="#9c4931" />
          <circle cy="-78" r="40" fill="#1e5445" />
          <circle cx="-10" cy="-92" r="25" fill="#457651" />
          <circle cx="-16" cy="-102" r="12" fill="#709654" />
        </g>
      </defs>
      <circle cx="370" cy="142" r="95" fill="#fff5c9" />
      <path d="M-600 202H1280V750H-600" fill="#e0a468" />
      <g transform="translate(294 40)">
        <path d="M0 225V100H59V225" fill="#ac5037" />
        <path d="M-6 150H65V95H-6" fill="#feebbc" />
        <path d="M-9 96L29 10L68 96Z" fill="#36776e" />
        <path d="M29 0V23" stroke="#8f4938" strokeWidth="4" />
        {[5, 21, 37].map((x) => (
          <path key={x} d={`M${x} 139v-27a6 6 0 0 1 12 0v27Z`} fill="#774338" />
        ))}
      </g>
      <path d="M-640 520H1280V1500H-640" fill="#eec28b" />
      <g stroke="#d59d70" strokeWidth="3" fill="none">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M320 440L${(i - 6) * 175} 929`} />
        ))}
        {[600, 636, 688, 769].map((y) => (
          <path key={y} d={`M-300 ${y}h1200`} />
        ))}
      </g>
      <g transform="translate(193 202) scale(1.07 .77)">
        <Restaurant name="Da Misu" paint="#f6b253" awning="#b73a29" />
      </g>
      <g transform="matrix(1 .41 0 1.24 -44 -23)">
        <Restaurant name="Trattoria" paint="#e88758" awning="#236453" />
      </g>
      <g transform="matrix(1 -.41 0 1.17 447 124)">
        <Restaurant name="Osteria" paint="#e16b4b" awning="#b63226" />
      </g>
      <path
        d="M-25 46Q320 300 665 46"
        fill="none"
        stroke="#45352a"
        strokeWidth="3"
      />
      {Array.from({ length: 17 }, (_, i) => {
        const t = (i + 1) / 18
        return (
          <g
            key={i}
            transform={`translate(${-25 + 690 * t} ${46 + 508 * t * (1 - t)})`}
          >
            <path d="M0 -1V9" stroke="#392c23" strokeWidth="6" />
            <circle
              className={s.bulb}
              style={{ animationDelay: -i * 0.6 + "s" }}
              cy="15"
              r="7"
              fill="#fff3ac"
            />
          </g>
        )
      })}
      <use href="#bush" transform="translate(199 603) scale(.71)" />
      <use href="#bush" transform="translate(442 603) scale(.71)" />
      <use href="#table" transform="translate(273 602) scale(.85)" />
      <use href="#table" transform="translate(113 666) scale(1.17)" />
      <use href="#table" transform="translate(523 680) scale(1.2)" />
      <g transform="translate(388 644) skewX(-5)">
        <path
          d="M-31 6V-92H31V6"
          fill="#27443e"
          stroke="#995137"
          strokeWidth="8"
        />
        <text
          y="-57"
          fill="#fff2c6"
          fontSize="24"
          fontFamily="var(--font-handwriting)"
          textAnchor="middle"
        >
          Menù
        </text>
        <path
          d="M-18 -44h36M-15 -32h30M-18 -20h36"
          stroke="#fff2c6"
          strokeWidth="2"
        />
      </g>
      <use href="#bush" transform="translate(23 791) scale(1.64)" />
      <use href="#bush" transform="translate(612 795) scale(1.59)" />
    </svg>
  )
}
