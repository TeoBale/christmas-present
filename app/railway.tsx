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
      <path d="M0 -92Q0 -100 16 -100H165Q173 -100 178 -92Z" fill="#455657" />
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
    <g>
      <Coach x={-346} />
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
          stroke="#486464"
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
        <linearGradient id="sea" x2="0" y2="1">
          <stop stopColor="#318fb2" />
          <stop offset=".18" stopColor="#2fbabb" />
          <stop offset=".36" stopColor="#55d5c7" />
          <stop offset=".68" stopColor="#168d9e" />
          <stop offset="1" stopColor="#19566a" />
        </linearGradient>
        <g id="cape">
          <path
            d="M0 229 Q48 227 91 202 T179 197 Q235 211 260 219 Q323 223 373 202 T484 193 Q539 207 550 221 Q579 230 640 229 V250H0Z"
            fill="#75b9bc"
          />
          <path
            d="M0 242 Q72 241 106 233 T191 222 L255 229 Q286 238 373 230 Q412 206 452 214 Q475 216 490 230L585 235L640 242V250H0Z"
            fill="#4191a0"
          />
        </g>
        <g id="cypress">
          <path d="M0 0 Q-10 -25 0 -62 Q11 -24 0 0Z" fill="#165856" />
          <path d="M0 3V-18" stroke="#264540" strokeWidth="2" />
        </g>
        <g id="port">
          <path
            d="M0 247Q29 209 52 192Q82 157 128 157Q170 130 210 157T284 217Q323 222 365 265L0 271Z"
            fill="#488470"
          />
          <path
            d="M14 253 Q88 195 144 190 Q194 222 217 201 Q242 187 299 228 L360 262Z"
            fill="#a2af52"
          />
          <use href="#cypress" x="86" y="211" />
          <use href="#cypress" x="98" y="204" />
          <use href="#cypress" x="197" y="177" />
          <use href="#cypress" x="252" y="213" />
          <use href="#cypress" x="264" y="227" />
          <g transform="translate(145 100)">
            <path d="M0 92V35H30V92" fill="#fff1c5" />
            <path d="M21 92V35H30V92" fill="#cf7556" />
            <path d="M-3 36L15 0L33 36Z" fill="#286d68" />
            <path d="M8 57V46a3 3 0 0 1 6 0v11Z" fill="#794138" />
            <path d="M-3 62H33M15 1V-10" stroke="#ae4d35" strokeWidth="3" />
          </g>
          {[
            [105, 172, 0],
            [134, 188, 1],
            [176, 167, 2],
            [205, 187, 0],
            [64, 202, 3],
            [93, 213, 2],
            [223, 225, 3],
            [263, 232, 1],
            [152, 222, 3],
            [192, 236, 2],
          ].map(([x, y, color]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path
                d="M0 0h38v54H0Z"
                fill={["#fad078", "#f38962", "#ffeeca", "#f5a751"][color]}
              />
              <path d="M0 0h10v54H0Z" fill="#9a4438" opacity=".38" />
              <path d="M-3 0l7 -8h28l9 8Z" fill="#c65336" />
              <path
                d="M17 7v9m12 -9v9m-12 6v9m12 -9v9m-12 6v9m12 -9v9"
                stroke="#356160"
                strokeWidth="5"
              />
            </g>
          ))}
          <path
            d="M-25 279L10 252L64 232L121 255L166 250L211 268L283 244L331 254L369 271L401 282L303 287L238 293L113 284Z"
            fill="#c87650"
          />
          <path
            d="M-25 279L10 252L64 232L42 258L58 275L108 265L113 284ZM211 268L283 244L250 270L238 293L196 290Z"
            fill="#994e40"
          />
          <path
            d="M-11 268L20 229L66 221L105 241L169 241L210 263L295 235L341 252L373 273L286 253L216 275L138 257L100 261L61 240Z"
            fill="#347257"
          />
          <path
            d="M-28 280L83 284M124 288H210M224 295L345 289M386 284H419"
            fill="none"
            stroke="#fdf2d1"
            strokeWidth="4"
          />
          <path
            d="M4 297h126m-84 10h120m96 -8h98"
            stroke="#197681"
            strokeWidth="5"
            opacity=".5"
          />
        </g>
        <g id="yacht">
          <path d="M-45 0H44L31 12H-33Z" fill="#994136" />
          <path d="M-39 6H39" stroke="#fff4d8" strokeWidth="3" />
          <path d="M0 -88V0" stroke="#794639" strokeWidth="3" />
          <path d="M-3 -83V-7H-38Q-33 -49 -3 -83Z" fill="#fff9de" />
          <path d="M5 -71L40 -8H5Z" fill="#ffb952" />
          <path d="M5 -71L38 -12H30L5 -52Z" fill="#e75a39" />
          <path d="M0 -86L19 -82L0 -78Z" fill="#e5513a" />
          <path d="M-49 14H39M-26 20H15" stroke="#d1fbdd" strokeWidth="3" />
        </g>
        <g id="frond">
          <path
            d="M0 0Q41 -58 112 4L91 -2L95 4L76 -5L81 3L65 -8L70 3L53 -9L55 1L41 -8L41 0L32 -7Z"
            fill="currentColor"
          />
          <path
            d="M0 0Q39 -40 106 0Q41 -31 0 0Z"
            fill="#9eb657"
            opacity=".55"
          />
        </g>
        <g id="palm">
          <path d="M0 0Q30 -127 -6 -202L6 -207Q47 -123 22 0Z" fill="#884936" />
          <path d="M18 0Q46 -135 4 -207Q50 -136 25 0Z" fill="#c8824a" />
          <g transform="translate(0 -201)">
            {[-62, -23, 8, 42, 76].map((a, i) => (
              <g key={a}>
                <use
                  href="#frond"
                  transform={`rotate(${a}) scale(${i === 0 ? 0.8 : 1})`}
                  color={i < 2 ? "#438455" : "#196452"}
                />
                <use
                  href="#frond"
                  transform={`scale(-1 1) rotate(${a - 9})`}
                  color={i < 2 ? "#317753" : "#104e4c"}
                />
              </g>
            ))}
          </g>
        </g>
        <g id="agave">
          <path
            d="M0 0Q-28 -56 -83 -63Q-37 -65 -13 -39L-44 -106Q-20 -97 1 -47Q-2 -102 26 -125L16 -45Q47 -85 74 -80Q26 -43 22 -11Q52 -48 88 -33L26 6Z"
            fill="currentColor"
          />
          <path
            d="M10 0L25 -120L0 -16L-42 -104L-8 -8L-80 -62Z"
            fill="#6ba66a"
          />
        </g>
        <g id="bloom">
          <path
            d="M0 0Q-25 5 -19 -15Q-10 -25 0 -7Q9 -23 18 -13Q22 1 4 2Q10 19 -3 16Q-15 13 0 0"
            fill="currentColor"
          />
          <circle cy="-2" r="3" fill="#ffdf93" />
        </g>
        <g id="flowers">
          <path
            d="M-20 45Q-34 2 2 -4Q14 -35 54 -19Q96 -45 112 0Q151 -7 155 23L180 73H-16Z"
            fill="#185c4a"
          />
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              d="M0 0Q-41 0 -35 -26Q-11 -26 0 0Q19 -44 39 -33Q31 -3 0 0"
              transform={`translate(${i * 11} ${(i * i * 13) % 43}) rotate(${(i % 5) * 30 - 60}) scale(.78)`}
              fill={["#4d8845", "#72a54c", "#236c48"][i % 3]}
            />
          ))}
          {[
            [1, 6, 1],
            [25, -7, 0.6],
            [44, 10, 0.88],
            [71, -15, 1],
            [84, 20, 0.62],
            [96, -4, 0.64],
            [119, 10, 0.93],
            [137, 31, 0.7],
            [58, 35, 0.6],
            [15, 26, 0.66],
          ].map(([x, y, scale], i) => (
            <use
              href="#bloom"
              key={x}
              transform={`translate(${x} ${y}) rotate(${i * 56}) scale(${scale})`}
              color={["#ee3b5f", "#ff876e", "#cf2861"][i % 3]}
            />
          ))}
        </g>
        <g id="garden">
          <path d="M0 724Q135 680 280 758T640 724V1400H0Z" fill="#205956" />
          <use href="#palm" transform="translate(105 750) scale(.91)" />
          <use href="#agave" x="156" y="744" color="#064b45" />
          <use href="#flowers" transform="translate(29 718) rotate(8)" />
          <use href="#agave" x="304" y="815" color="#0d4645" />
          <use href="#agave" x="493" y="777" color="#215748" />
          <use href="#flowers" transform="translate(420 749) rotate(-12)" />
          <use href="#agave" x="612" y="777" color="#0e4744" />
          <path
            d="M0 787Q75 734 217 785T428 791T640 787V1400H0Z"
            fill="#0c4944"
          />
          <use href="#flowers" transform="translate(194 837) scale(1.4)" />
          <use
            href="#agave"
            transform="translate(85 927) scale(1.25)"
            color="#146150"
          />
          <use
            href="#agave"
            transform="translate(517 974) scale(1.64)"
            color="#0e3937"
          />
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
      </defs>
      <circle cx="431" cy="163" r="79" fill="#fff2ab" />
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
          <use key={x} href="#cape" x={x} />
        ))}
      </g>
      <path d="M-640 248H1280V1000H-640" fill="url(#sea)" />
      <path d="M-640 248H1280" stroke="#fffbd3" strokeWidth="3" />
      <g className={s.reflections}>
        {Array.from({ length: 32 }, (_, i) => (
          <path
            key={i}
            d={`M${390 + ((i * 73) % 84) - i} ${252 + i * 5}h${9 + (i % 4) * 10}`}
            stroke="#fff8b6"
            opacity={0.92 - i * 0.024}
            strokeWidth={2 + (i % 3)}
            strokeLinecap="round"
          />
        ))}
      </g>
      <path
        d="M-640 316H1280M-640 349H1280M-640 390H1280M-640 624H1280M-640 640H1280M-640 654H1280"
        stroke="#b7f2db"
        opacity=".65"
        strokeWidth="4"
        strokeDasharray="49 19 16 72 8 44"
      />
      <g className={s.middle}>
        {[-640, 0, 640, 1280].map((x) => (
          <use key={x} href="#port" x={x} />
        ))}
      </g>
      <g className={s.boats}>
        {[-640, 0, 640, 1280].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <use href="#yacht" transform="translate(204 376) scale(.93)" />
            <use href="#yacht" transform="translate(523 331) scale(.56)" />
          </g>
        ))}
      </g>
      <g className={s.track}>
        {[-640, 0, 640, 1280].map((x) => (
          <use key={x} href="#bridge" x={x} y="535" />
        ))}
      </g>
      <g transform="translate(0 515)">
        <g className={s.ride}>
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
      </g>
      <g className={s.near}>
        {[-640, 0, 640, 1280].map((x) => (
          <use key={x} href="#garden" x={x} />
        ))}
      </g>
    </svg>
  )
}
