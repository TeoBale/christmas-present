import s from "./scenery.module.css"

function Wheel({ x, r }: { x: number; r: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle r={r} fill="#29313a" stroke="#181c29" strokeWidth="4" />
      <g
        className={s.wheel}
        style={{ animationDuration: r > 15 ? "1.22s" : "0.84s" }}
      >
        <circle r={r - 3} stroke="#dd6b42" fill="#792e30" strokeWidth="2" />
        {[0, 45, 90, 135].map((angle) => (
          <path
            key={angle}
            d={`M0 ${4 - r}V${r - 4}`}
            transform={`rotate(${angle})`}
            stroke="#e87949"
            strokeWidth="2"
          />
        ))}
        <circle r="4" fill="#f3c080" />
        <circle cy={r / 2} r="2" fill="#fff5c3" />
      </g>
    </g>
  )
}

function Coach({ x }: { x: number }) {
  return (
    <g transform={`translate(${x},0)`}>
      <rect width="176" height="74" y="-89" rx="6" fill="#a53227" />
      <path d="M0 -82H176V-40H0" fill="#ffdda0" />
      <path d="M-5 -81Q-5 -98 10 -98H166Q181 -98 181 -81" fill="#212f37" />
      <path d="M0 -92Q0 -100 16 -100H165Q173 -100 178 -92Z" fill="#fffbee" />
      <path d="M0 -36H176M0 -22H176" stroke="#ffb452" strokeWidth="2" />
      {[8, 41, 74, 107, 140].map((x) => (
        <g key={x}>
          <rect x={x} y="-76" width="27" height="30" rx="5" fill="#304853" />
          <path d={`M${x + 2} -48v-24h22l-5 6v18Z`} fill="#ffbc5f" />
          <path d={`M${x + 3} -71h15l-15 17Z`} fill="#ffe1a3" />
          <path d={`M${x + 13} -75v29`} stroke="#714b3d" strokeWidth="2" />
        </g>
      ))}
      <path d="M-4 -14H185" stroke="#30222d" strokeWidth="9" />
      {[17, 43, 133, 159].map((x) => (
        <Wheel key={x} x={x} r={11} />
      ))}
    </g>
  )
}

function Engine() {
  return (
    <g className={s.ride}>
      <Coach x={-158} />
      <Coach x={30} />
      <Coach x={218} />
      <g transform="translate(405 0)">
        <path d="M0 -12H158L177 10H144L134 -4H0" fill="#7f2c23" />
        <path d="M-6 -19H159" stroke="#231f2b" strokeWidth="11" />
        <rect y="-100" width="66" height="80" fill="#be3927" rx="5" />
        <path d="M-6 -94V-100Q25 -122 72 -103V-94" fill="#1e3437" />
        <path
          d="M-2 -103Q26 -121 70 -104"
          stroke="#fff9e6"
          strokeWidth="5"
          fill="none"
        />
        <rect
          x="10"
          y="-86"
          width="40"
          height="35"
          rx="6"
          fill="#ffd577"
          stroke="#782e29"
          strokeWidth="4"
        />
        <path d="M30 -86V-50" stroke="#883629" strokeWidth="3" />
        <path
          d="M77 -62V-78Q84 -95 94 -78V-62M122 -64L116 -104H142L136 -64"
          fill="#28363b"
        />
        <path d="M113 -103H145M120 -91H140" stroke="#ca7034" strokeWidth="6" />
        <rect x="55" y="-71" width="99" height="49" rx="14" fill="#263e3f" />
        <path d="M65 -60H144" stroke="#48605b" strokeWidth="7" />
        <path
          d="M68 -71V-23M104 -71V-23M139 -71V-23"
          stroke="#de9e43"
          strokeWidth="5"
        />
        <rect x="149" y="-69" width="9" height="46" rx="4" fill="#172d34" />
        <circle
          cx="158"
          cy="-56"
          r="7"
          fill="#ffe79b"
          stroke="#cf7745"
          strokeWidth="3"
        />
        <path d="M160 -60L225 -80V-30L160 -52" fill="#ffdf92" opacity=".36" />
        <g transform="translate(0 -8)">
          {[23, 65, 107].map((x) => (
            <Wheel key={x} x={x} r={19} />
          ))}
          <rect
            x="21"
            y="-3"
            width="89"
            height="6"
            rx="3"
            fill="#ffdb92"
            className={s.rod}
          />
        </g>
        <Wheel x={143} r={11} />
      </g>
    </g>
  )
}

export function Railway() {
  return (
    <svg className={s.railway} viewBox="0 0 640 800" aria-hidden="true">
      <defs>
        <g id="fir">
          <path d="M-4 0V-30H4V0" fill="#67483f" />
          <path
            d="M0 -131L-24 -78L-15 -81L-35 -43L-22 -48L-45 -9Q0 2 45 -9L21 -48L35 -43L14 -81L24 -78Z"
            fill="currentColor"
          />
          <path
            d="M0 -132L-21 -87L-2 -100L16 -94ZM-15 -76L-30 -49L-11 -64L7 -60ZM24 -43L36 -16L5 -28Z"
            fill="#edf7e9"
          />
        </g>
        <g id="alps">
          <path
            d="M0 255L97 202L138 241L241 112L281 155L306 149L380 246L461 185L511 211L565 166L640 255V530H0Z"
            fill="#91b4ba"
          />
          <path
            d="M0 255L97 202L76 294L130 257L138 241L241 112L185 272L298 212L380 246L461 185L413 280L565 166L541 267L640 255V340H0Z"
            fill="#6996a3"
          />
          <path
            d="M41 233L97 202L138 241L241 112L281 155L306 149L363 223L308 186L312 211L249 148L263 209L238 179L191 252L205 196L133 266L94 232ZM406 227L461 185L511 211L565 166L634 247L558 198L533 237L503 227L464 207Z"
            fill="#fff9e9"
          />
          <path
            d="M0 267L130 271L220 300L365 234L515 307L640 267V480H0"
            fill="#53838b"
          />
        </g>
        <g id="village">
          <path
            d="M0 327Q105 365 233 324T500 320L640 327V433H0"
            fill="#386e70"
          />
          {Array.from({ length: 25 }, (_, i) => (
            <use
              key={i}
              href="#fir"
              transform={`translate(${i * 26} ${360 - ((i * 11) % 24)}) scale(${0.18 + (i % 4) * 0.1})`}
              color="#346165"
            />
          ))}
          <path d="M0 367Q160 372 302 347T640 367V412H0" fill="#e1efe6" />
          {[16, 68, 113, 230, 282, 360, 400, 490, 540, 580].map((x, i) => (
            <g key={x} transform={`translate(${x} ${335 + 14 * (i % 3)})`}>
              <path
                d="M0 0L21 -15L42 0V31H0"
                fill={["#d97d55", "#efb873", "#bf5a38"][i % 3]}
              />
              <path
                d="M-4 2L21 -17L46 2"
                fill="none"
                stroke="#fffdf3"
                strokeWidth="7"
              />
              <path d="M10 8v12M30 8v12" stroke="#594441" strokeWidth="7" />
            </g>
          ))}
          <path d="M0 394Q137 364 314 393T640 394V433H0" fill="#fff7e2" />
        </g>
        <g id="bridge">
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} transform={`translate(${i * 128} 0)`}>
              <path
                d="M0 250V0H129V250H114V108A50 50 0 0 0 14 108V250Z"
                fill="#995343"
              />
              <path
                d="M0 250V0H129V250H118V92A54 54 0 0 0 10 92V250Z"
                fill="#cf865d"
              />
              <path
                d="M5 92A59 59 0 0 1 123 92"
                fill="none"
                stroke="#fed799"
                strokeWidth="10"
                strokeDasharray="12 2"
              />
              <path
                d="M0 18H129M1 128h13M68 26h16M100 112h28M0 160h10"
                stroke="#904c42"
                strokeWidth="5"
              />
              <path d="M0 0H129" stroke="#402c2c" strokeWidth="18" />
              <path
                d="M0 0H128"
                stroke="#896151"
                strokeWidth="6"
                strokeDasharray="12 4"
              />
            </g>
          ))}
        </g>
        <g id="forest">
          {[0, 64, 126, 259, 384, 491, 555, 620].map((x, i) => (
            <use
              key={x}
              href="#fir"
              transform={`translate(${x} ${815 - (i % 3) * 26}) scale(${1 + (i % 4) * 0.48})`}
              color={i % 2 ? "#1b4948" : "#356460"}
            />
          ))}
        </g>
      </defs>
      <circle cx="404" cy="145" r="86" fill="#fff9d8" />
      <g fill="#fffdf1" opacity=".86">
        <path d="M-40 135h284q-45 -26 -67 -20q-36 -52 -77 -15q-24 -18 -46 13Z" />
        <path d="M430 98H700L606 80Q571 41 534 71Q511 63 490 86Z" />
      </g>
      <path
        d="M240 61q14 1 20 12q5 -11 18 -13M292 89q10 1 15 9q6 -10 15 -10M189 88q10 0 15 7q3 -7 14 -9"
        fill="none"
        stroke="#42666c"
        strokeWidth="3"
      />
      <g className={s.far}>
        {[-640, 0, 640, 1280].map((x) => (
          <use key={x} href="#alps" x={x} />
        ))}
      </g>
      <g className={s.middle}>
        {[-640, 0, 640, 1280].map((x) => (
          <use key={x} href="#village" x={x} />
        ))}
      </g>
      <path d="M-640 415H1280V940H-640" fill="#6ba6ac" />
      <path
        d="M-640 421H1280M0 624H640M0 640H640M0 654H640"
        stroke="#a4c7bd"
        strokeWidth="6"
        strokeDasharray="74 9 23 38"
      />
      <g className={s.track}>
        {[-640, 0, 640, 1280].map((x) => (
          <use key={x} href="#bridge" x={x} y="535" />
        ))}
      </g>
      <g transform="translate(0 515)">
        <Engine />
        {Array.from({ length: 12 }, (_, i) => (
          <circle
            key={i}
            className={s.puff}
            cx="535"
            cy="-110"
            r="16"
            style={{ animationDelay: -i * 0.4 + "s" }}
            fill="#fff9e9"
          />
        ))}
      </g>
      <path d="M-640 720Q0 655 260 739T1280 710V1300H-640" fill="#f6f7e9" />
      <g className={s.near}>
        {[-640, 0, 640, 1280].map((x) => (
          <use key={x} href="#forest" x={x} />
        ))}
      </g>
      <path d="M-640 840Q0 747 260 795T1280 789V1400H-640" fill="#e2eded" />
    </svg>
  )
}
