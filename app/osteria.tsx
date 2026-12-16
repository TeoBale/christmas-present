import s from "./scenery.module.css"

// The side facades and the paving converge at (320, 434).
const horizon = 434
const corner = 162
function height(x: number, y: number) {
  return horizon + ((320 - x) / (320 - corner)) * (y - horizon)
}
function face(x: number, end: number, top: number, bottom: number) {
  return `M${x} ${height(x, top)}L${end} ${height(end, top)}V${height(end, bottom)}L${x} ${height(x, bottom)}Z`
}

function Side({ right = false }: { right?: boolean }) {
  const stripe = right ? "#c53927" : "#176455"
  const name = right ? "Osteria" : "Trattoria"
  return (
    <g transform={right ? "translate(640 0) scale(-1 1)" : undefined}>
      <path
        d={face(-10, corner, 144, 536)}
        fill={right ? "#eb764c" : "#f5a061"}
      />
      <path
        d={
          face(-10, corner, 144, 159) +
          face(-10, corner, 293, 302) +
          face(-10, corner, 518, 536)
        }
        fill="#99442c"
      />
      <path
        d={face(-10, corner, 159, 168) + face(-10, corner, 302, 308)}
        fill="#c15c38"
      />
      {[37, 122].map((x, i) => (
        <g key={x}>
          <path
            d={face(x - 19, x + 19, 190, 268)}
            fill="#28494a"
            stroke="#fff1cd"
            strokeWidth="6"
          />
          <path
            d={face(x - 36, x - 23, 191, 268) + face(x + 23, x + 36, 191, 268)}
            fill="#2f6856"
          />
          {Array.from({ length: 11 }, (_, n) => (
            <path
              key={n}
              d={
                face(x - 35, x - 24, 194 + n * 6, 196 + n * 6) +
                face(x + 24, x + 35, 194 + n * 6, 196 + n * 6)
              }
              fill="#194b46"
            />
          ))}
          <path
            d={face(x - 2, x + 2, 190, 268) + face(x - 19, x + 19, 225, 228)}
            fill="#fbe8b6"
          />
          <path d={face(x - 24, x + 24, 263, 275)} fill="#a7462d" />
          <use
            href="#planter"
            transform={`translate(${x} ${height(x, 265)}) matrix(.74 .79 0 ${i ? 1 : 1.26} 0 0)`}
          />
        </g>
      ))}
      <path
        d={face(8, 153, 314, 354)}
        fill="#25423c"
        stroke="#ffeabe"
        strokeWidth="4"
      />
      <g
        transform={`translate(80 ${height(80, 343)}) skewY(29.94) scale(${right ? -1 : 1} 1.24)`}
      >
        <text
          textAnchor="middle"
          fill="#ffdfa1"
          fontFamily="var(--font-display),serif"
          fontSize="24"
        >
          {name}
        </text>
      </g>
      <path
        d={face(-5, 148, 384, 524)}
        fill="#67312b"
        stroke="#ffdda5"
        strokeWidth="6"
      />
      {[0, 54, 104].map((x) => (
        <g key={x}>
          <path d={face(x, x + 34, 389, 488)} fill="#ffbc5f" />
          <path
            d={`M${x} ${height(x, 450)}L${x + 34} ${height(x + 34, 423)}V${height(x + 34, 440)}L${x} ${height(x, 467)}Z`}
            fill="#ffe397"
          />
          <path
            d={face(x + 15, x + 18, 390, 488) + face(x, x + 34, 438, 441)}
            fill="#913a29"
          />
          <path d={face(x, x + 34, 497, 516)} fill="#a65032" />
        </g>
      ))}
      <path d={face(-8, 150, 387, 427)} fill="#642a29" opacity=".27" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 18 * i
        return (
          <g key={i}>
            <path
              d={`M${x} ${height(x, 361)}L${x + 18} ${height(x + 18, 361)}L${x + 30} ${height(x + 30, 394)}L${x + 12} ${height(x + 12, 394)}Z`}
              fill={i % 2 ? "#fff0c8" : stripe}
            />
            <path
              d={`M${x + 12} ${height(x + 12, 394)}l18 4.56v6a9 12 0 0 1 -18 -4.56Z`}
              fill={i % 2 ? "#ffe2ac" : stripe}
            />
          </g>
        )
      })}
    </g>
  )
}

function Trattoria({ solved }: { solved: boolean }) {
  return (
    <g>
      <path d="M153 190H487V536H153Z" fill="#f8b451" />
      <path
        d="M153 190H487V201H153ZM153 320H487V327H153ZM153 516H487V536H153Z"
        fill="#ae4c31"
      />
      <path d="M153 201H487V213H153ZM153 327H487V334H153Z" fill="#eb863e" />
      {[221, 320, 419].map((x) => (
        <g key={x} transform={`translate(${x} 227)`}>
          <path
            d="M-21 73V17a21 21 0 0 1 42 0V73Z"
            fill="#284648"
            stroke="#fff0c3"
            strokeWidth="6"
          />
          <path d="M0 -3V71M-21 29H21" stroke="#f8d994" strokeWidth="4" />
          <path d="M-42 17H-26V74H-42ZM26 17H42V74H26Z" fill="#316950" />
          <path
            d="M-34 20V73M34 20V73"
            stroke="#164740"
            strokeWidth="11"
            strokeDasharray="3 4"
          />
          <use href="#planter" y="77" />
        </g>
      ))}
      <rect
        x="191"
        y="338"
        width="258"
        height="46"
        rx="6"
        fill="#204039"
        stroke="#fff2ca"
        strokeWidth="5"
      />
      <text
        x="320"
        y="372"
        fontSize="31"
        fill="#ffdfa1"
        textAnchor="middle"
        fontFamily="var(--font-display), serif"
      >
        {solved ? "Da Misu" : "Bacaro"}
      </text>
      <path d="M212 361h20m176 0h20" stroke="#edb976" strokeWidth="2" />
      {[183, 282, 381].map((x, i) => (
        <g key={x} transform={`translate(${x} 418)`}>
          <rect
            width="76"
            height="112"
            fill="#783524"
            stroke="#ffebbc"
            strokeWidth="6"
          />
          <path d="M8 6H68V81H8Z" fill="#ffb24c" />
          <path d="M8 78V49L46 13H68Z" fill="#ffdc84" />
          <path d="M38 5V81M7 47H68" stroke="#923c26" strokeWidth="5" />
          <rect x="8" y="89" width="60" height="16" fill="#a34529" />
          {i === 1 && <circle cx="65" cy="72" r="4" fill="#ffd46a" />}
        </g>
      ))}
      <path d="M165 418H475V445H165Z" fill="#722821" opacity=".26" />
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={`M${173 + i * 21} 391h21l${i - 6} 29v4a11 10 0 0 1 -22 0v-4Z`}
          fill={i % 2 ? "#fff0c8" : "#cc402d"}
        />
      ))}
    </g>
  )
}

function Furniture() {
  return (
    <defs>
      <g id="planter">
        <path d="M-29 -6H29L25 8H-25Z" fill="#a4452f" />
        <path
          d="M-35 -5Q-39 -22 -21 -16Q-15 -32 0 -18Q16 -28 19 -15Q33 -23 38 -6Z"
          fill="#235440"
        />
        {[-25, -13, -2, 9, 23].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={-11 - (i % 2) * 6}
            r="5"
            fill={i % 2 ? "#ff543b" : "#ffc347"}
          />
        ))}
      </g>
      <pattern id="checks" width="17" height="17" patternUnits="userSpaceOnUse">
        <rect width="17" height="17" fill="#fff4dd" />
        <path
          d="M4.25 0V17M0 4.25H17"
          stroke="#d64736"
          opacity=".56"
          strokeWidth="8.5"
        />
      </pattern>
      <g
        id="chair"
        stroke="#60302a"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
      >
        <path d="M-71 0L-76 -65Q-78 -85 -61 -85H-49Q-39 -85 -39 -72V-33L-35 1M-73 -63H-40M-72 -52H-40" />
        <path d="M-75 -34H-27" strokeWidth="8" />
      </g>
      <g id="table">
        <ellipse rx="87" ry="12" fill="#aa5736" opacity=".28" />
        <use href="#chair" />
        <use href="#chair" transform="scale(-1 1)" />
        <path
          d="M0 -50V2M-22 4H22"
          strokeWidth="8"
          strokeLinecap="round"
          stroke="#533029"
        />
        <path
          d="M-47 -61Q0 -73 47 -61L55 -25Q0 -18 -55 -25Z"
          fill="url(#checks)"
        />
        <ellipse cy="-60" rx="47" ry="6" fill="#fff3cd" />
        <path d="M-6 -62L-7 -74H7L5 -62Z" fill="#288888" />
        <path d="M0 -74L-4 -87M0 -74L7 -84" stroke="#225444" strokeWidth="2" />
        <circle cx="-4" cy="-87" r="5" fill="#ed4936" />
        <circle cx="7" cy="-84" r="4" fill="#ff9e38" />
        {[-25, 25].map((x) => (
          <ellipse
            key={x}
            cx={x}
            cy="-60"
            rx="12"
            ry="3"
            fill="white"
            stroke="#d8ae7b"
          />
        ))}
      </g>
      <g id="bush">
        <ellipse rx="33" ry="6" fill="#ae673e" opacity=".35" />
        <path d="M-27 -44H27L20 0H-20Z" fill="#aa4226" />
        <path d="M-30 -48H30V-38H-30" fill="#e47643" />
        <path d="M0 -48V-90" stroke="#773b25" strokeWidth="9" />
        <circle cy="-92" r="41" fill="#15513d" />
        <circle cx="-8" cy="-99" r="33" fill="#3c7c44" />
        <circle cx="-17" cy="-109" r="19" fill="#69953d" />
        <path
          d="M-20 -98Q-14 -111 -7 -101L-20 -98M8 -77Q23 -93 20 -77Z"
          fill="#99ad4a"
        />
        {[
          [-24, -96],
          [2, -111],
          [20, -85],
          [-6, -75],
          [12, -98],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="5" fill="#ff9c22" />
        ))}
      </g>
    </defs>
  )
}

export function Osteria({ solved }: { solved: boolean }) {
  return (
    <svg viewBox="0 0 640 800" aria-hidden="true">
      <Furniture />
      <circle cx="371" cy="135" r="98" fill="#fff5c9" />
      <g transform="translate(289 58) scale(1 .82)">
        <path d="M0 184V100H62V184" fill="#ae4c33" />
        <path d="M-6 146H68V94H-6" fill="#ffe3a3" />
        <path d="M-9 96L31 12L71 96Z" fill="#32766c" />
        <path d="M31 0V23" stroke="#8f4938" strokeWidth="4" />
        {[6, 24, 42].map((x) => (
          <path key={x} d={`M${x} 138v-26a7 7 0 0 1 14 0v26Z`} fill="#70382c" />
        ))}
      </g>
      <path d="M-640 536H1280V1800H-640" fill="#f4cc93" />
      <g stroke="#d79c68" strokeWidth="2.5" fill="none">
        {Array.from({ length: 17 }, (_, i) => (
          <path key={i} d={`M320 ${horizon}L${320 + (i - 8) * 240} 1058`} />
        ))}
        {[559, 592, 636, 699, 799, 969, 1300].map((y) => (
          <path key={y} d={`M0 ${y}h640`} />
        ))}
      </g>
      <Trattoria solved={solved} />
      <Side />
      <Side right />
      <path
        d="M0 647L163 536H473L103 740L0 754Z"
        fill="#ae5d45"
        opacity=".16"
      />
      <path
        d="M-25 30Q320 167 665 30"
        fill="none"
        stroke="#45352a"
        strokeWidth="3"
      />
      {Array.from({ length: 17 }, (_, i) => {
        const t = (i + 1) / 18
        return (
          <g
            key={i}
            transform={`translate(${-25 + 690 * t} ${30 + 274 * t * (1 - t)})`}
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
      <use href="#bush" transform="translate(191 572) scale(.71)" />
      <use href="#bush" transform="translate(449 572) scale(.71)" />
      <use href="#table" transform="translate(256 583) scale(.7)" />
      <g transform="translate(375 602) scale(.88)">
        <ellipse rx="49" ry="8" fill="#a95a34" opacity=".3" />
        <path d="M22 -93L47 3" stroke="#79412c" strokeWidth="9" />
        <g transform="skewX(-5)">
          <path
            d="M-31 6V-92H31V6Z"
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
      </g>
      <use href="#table" transform="translate(132 666) scale(1.18)" />
      <use href="#table" transform="translate(508 666) scale(1.18)" />
      <use href="#bush" transform="translate(14 790) scale(1.5)" />
      <use href="#bush" transform="translate(626 790) scale(1.5)" />
    </svg>
  )
}
