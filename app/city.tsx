import s from "./city.module.css"

// The windows, cornices and quays on either bank recede towards (320, 414).
function Waterfront({ shade = false }: { shade?: boolean }) {
  const fronts = shade
    ? ["#ac5346", "#d57851", "#cb6252", "#e7a264"]
    : ["#f5b859", "#f58a5b", "#ffda8b", "#ef9964"]
  const edges = shade ? [-8, 92, 176, 215, 246] : [-8, 119, 181, 222, 250]
  const roofs = shade ? [1.32, 1.05, 1.45, 1.16] : [1, 1.37, 1.18, 1.54]
  return (
    <g transform={shade ? "translate(640 0) scale(-1 1)" : undefined}>
      <path
        d={
          shade
            ? "M92 174L130 223L176 205L213 223L215 284H92Z"
            : "M40 172L81 132L119 139L151 228L196 215L222 263L234 303H40Z"
        }
        fill={shade ? "#8f4040" : "#ca583a"}
      />
      <path
        d={
          shade
            ? "M132 228V159H150V228M128 159V152H154V159"
            : "M84 160V98H102V160M80 98V90H106V98"
        }
        fill="#a94535"
      />
      {fronts.map((color, i) => {
        const x = edges[i]
        const end = edges[i + 1]
        const y = (u: number, level: number) => 414 + level * (320 - u)
        const band = (top: number, bottom: number) =>
          `M${x} ${y(x, top)}L${end} ${y(end, top)}V${y(end, bottom)}L${x} ${y(x, bottom)}Z`
        const roof = -roofs[i]
        const cols = i < 2 ? 2 : 1
        return (
          <g key={x}>
            <path d={band(roof, 0.58)} fill={color} />
            <path
              d={band(roof, roof + 0.052) + band(0.48, 0.58)}
              fill="#8e423a"
            />
            <path
              d={band(roof + 0.052, roof + 0.09) + band(0.035, 0.07)}
              fill={shade ? "#67383a" : "#b55237"}
              opacity=".5"
            />
            <path d={band(0.015, 0.035)} fill="#ffdb9c" />
            {[roof + 0.18, roof / 2 + 0.06, 0.18].map((level, j) =>
              Array.from({ length: cols }, (_, k) => {
                const u = x + ((k + 0.5) * (end - x)) / cols
                const w = (end - x) / cols / 62
                const h = (320 - u) / 245
                const slope = j === 2 ? 0.58 : level + 0.1
                return (
                  <g
                    key={j * cols + k}
                    transform={`matrix(${w} ${-slope * w} 0 ${h} ${u} ${y(u, level)})`}
                  >
                    <use href={j === 2 ? "#city-door" : "#city-window"} />
                    {j === 1 && <use href="#city-box" y="58" />}
                  </g>
                )
              })
            )}
          </g>
        )
      })}
      <path
        d="M-8 603L257 450L257 460L-8 691Z"
        fill={shade ? "#cf8b64" : "#ffda94"}
      />
      <path d="M-8 691L257 460V470L-8 735Z" fill="#84433a" />
      <path d="M-8 691L257 460" stroke="#ffe0a2" strokeWidth="5" />
    </g>
  )
}

function Basilica() {
  return (
    <g>
      <path d="M363 410V251H398V410" fill="#ce6344" />
      <path d="M387 410V251H398V410" fill="#9d4638" />
      <path d="M371 264V383M379 264V383" stroke="#f59459" strokeWidth="4" />
      <path d="M360 256V217H401V256Z" fill="#fff1bc" />
      <path d="M389 256V217H401V256Z" fill="#e79463" />
      {[366, 375, 384, 395].map((x) => (
        <path key={x} d={`M${x - 3} 247v-16a3 3 0 0 1 6 0v16`} fill="#514341" />
      ))}
      <path d="M357 219L380 164L404 219Z" fill="#206963" />
      <path d="M357 219L380 164V219Z" fill="#428f79" />
      <path
        d="M358 220H403M359 252H402M380 166V153"
        stroke="#994837"
        strokeWidth="4"
      />
      <circle cx="380" cy="152" r="4" fill="#f3a347" />
      <g transform="translate(282 326)">
        <path d="M-43 70V0H43V70" fill="#ffe5ae" />
        <path d="M21 70V0H43V70" fill="#e59963" />
        {[-33, -17, 0, 17, 33].map((x) => (
          <path key={x} d={`M${x - 4} 27V12a4 4 0 0 1 8 0v15`} fill="#386264" />
        ))}
        <path d="M-7 -50V-71H7V-50" fill="#ffdf96" />
        <path d="M-10 -69Q-11 -78 0 -81Q11 -78 10 -69Z" fill="#225b5c" />
        <path d="M0 -79V-92M-5 -87H5" stroke="#714b40" strokeWidth="2" />
        <path d="M-46 0Q-48 -39 0 -62Q48 -39 46 0Z" fill="#428c7b" />
        <path d="M0 -62Q48 -39 46 0H19Q28 -34 0 -62" fill="#286968" />
        <path
          d="M-44 0Q-45 -38 0 -62Q-22 -35 -20 0M0 -62Q24 -36 21 0M0 -62Q45 -38 45 0"
          fill="none"
          stroke="#a3c49e"
          strokeWidth="3"
        />
        <path d="M-49 0H49" stroke="#a75037" strokeWidth="5" />
        <path d="M-53 93V49L0 23L53 49V93Z" fill="#ffdfa1" />
        <path
          d="M-57 50L0 21L57 50ZM-45 54V92M-26 54V92M26 54V92M45 54V92"
          stroke="#fff1cc"
          strokeWidth="6"
          fill="none"
        />
        <path d="M-11 93V70a11 11 0 1 1 22 0V93" fill="#435a59" />
        <circle cy="39" r="6" fill="#ab5239" />
      </g>
    </g>
  )
}

export function City() {
  return (
    <svg viewBox="0 0 640 800" aria-hidden="true">
      <defs>
        <linearGradient id="city-sky" x2="0" y2="1">
          <stop stopColor="#279bbf" />
          <stop offset=".62" stopColor="#7ed2dc" />
          <stop offset="1" stopColor="#ffe2a6" />
        </linearGradient>
        <linearGradient id="canal" x2="0" y2="1">
          <stop stopColor="#2b9fab" />
          <stop offset=".26" stopColor="#50d3bb" />
          <stop offset=".69" stopColor="#12899a" />
          <stop offset="1" stopColor="#105365" />
        </linearGradient>
        <g id="city-window">
          <path
            d="M-13 57V13a13 13 0 0 1 26 0V57Z"
            fill="#26494b"
            stroke="#ffe7b5"
            strokeWidth="4"
          />
          <path d="M0 0V56M-13 17H13" stroke="#f8cb96" strokeWidth="2" />
          <path d="M-23 15V56M23 15V56" stroke="#1b6658" strokeWidth="11" />
          <path
            d="M-23 17V56M23 17V56"
            stroke="#133f41"
            strokeWidth="9"
            strokeDasharray="2 3"
          />
          <path d="M-18 58H18" stroke="#fce4b9" strokeWidth="5" />
        </g>
        <g id="city-door">
          <path
            d="M-19 97V19a19 19 0 0 1 38 0V97"
            fill="#493439"
            stroke="#ffe0a6"
            strokeWidth="5"
          />
          <path d="M-16 95V28h32V95" fill="#784336" />
          <path d="M0 26V96M-20 24H20" stroke="#452e31" strokeWidth="4" />
        </g>
        <g id="city-box">
          <path d="M-26 -4H26L22 12H-22Z" fill="#9f4234" />
          <path
            d="M-29 -2Q-34 -25 -12 -15Q0 -35 10 -13Q35 -24 29 -2"
            fill="#215844"
          />
          {[-25, -15, -6, 5, 16, 24].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={i % 2 ? -7 : -13}
              r="5"
              fill={["#eb3755", "#ffb14f", "#ff6b50"][i % 3]}
            />
          ))}
        </g>
        <g id="geraniums">
          <path
            d="M-23 75Q-31 6 9 2Q44 -17 65 21Q121 -17 126 36Q179 22 174 78V126H-23Z"
            fill="#164b46"
          />
          {[5, 31, 62, 81, 114, 143, 161].map((x, i) => (
            <g
              key={x}
              transform={`translate(${x} ${[2, -2, 32, 12, 22, 55, 47][i]}) rotate(${(i % 3) * 35 - 40})`}
            >
              <path
                d="M0 10Q-43 13 -38 -14Q-11 -15 0 10Q-5 -23 20 -35Q33 -8 0 10"
                fill={i % 2 ? "#40814f" : "#609746"}
              />
              <path
                d="M0 0C-17 1 -23 -19 -4 -16C4 -34 22 -21 12 -9C32 0 14 17 6 8C-1 24 -19 11 0 0"
                fill={["#ff7953", "#de2954", "#ffb14d"][i % 3]}
              />
              <circle r="4" cy="-4" fill="#ffe59f" />
            </g>
          ))}
        </g>
        <g id="mooring">
          <path d="M-13 0H13V215H-13Z" fill="#fff3cd" />
          {[32, 82, 132, 182].map((y) => (
            <path key={y} d={`M-13 ${y}l26 -24v23l-26 24Z`} fill="#cd3d2c" />
          ))}
          <path d="M4 0H13V215H4Z" fill="#6c3634" opacity=".35" />
          <path d="M-16 6V-2L0 -29L16 -2V6Z" fill="#235459" />
          <circle cy="-24" r="5" fill="#fdba44" />
          <path d="M-22 215H23M-14 222H29" stroke="#16586a" strokeWidth="4" />
        </g>
      </defs>
      <path d="M0 -300H640V417H0Z" fill="url(#city-sky)" />
      <circle cx="247" cy="160" r="64" fill="#fff1a8" />
      <g fill="#fff8df" opacity=".9">
        <path d="M60 167Q101 147 128 151Q166 101 207 145Q238 140 270 167Z" />
        <path d="M346 91L415 78Q443 46 471 65Q525 4 581 76L650 91Z" />
        <path d="M331 261L404 250Q455 196 505 243L569 261Z" />
      </g>
      <g className={s.gulls} stroke="#315b64" strokeWidth="3" fill="none">
        <path d="M286 91q15 0 22 12q5 -11 19 -13M341 114q9 -1 15 7q4 -9 14 -9M306 147q11 0 15 8q5 -8 13 -9" />
      </g>
      <path d="M0 418L184 350L291 383L393 345L640 395V430Z" fill="#6aa9a2" />
      <Basilica />
      {[192, 209, 324, 346, 370, 392, 414].map((x, i) => (
        <g
          key={x}
          transform={`translate(${x} ${[377, 364, 382, 373, 389, 380, 365][i]})`}
        >
          <path
            d="M0 0H26V56H0"
            fill={["#f79457", "#f6c26c", "#ffe2a2"][i % 3]}
          />
          <path d="M-2 0L3 -6H23L29 0" fill="#ac4a32" />
          <path
            d="M7 6v8m10 -8v8M7 19v8m10 -8v8"
            stroke="#445755"
            strokeWidth="4"
          />
        </g>
      ))}
      <path d="M0 418H640V1100H0Z" fill="url(#canal)" />
      <path
        d="M0 438L191 468L135 565L217 578L108 690L143 735L0 950ZM640 445L449 468L495 566L466 625L640 811Z"
        fill="#165e72"
        opacity=".5"
      />
      <g className={s.glints} strokeLinecap="round">
        {Array.from({ length: 55 }, (_, i) => (
          <path
            key={i}
            d={`M${226 + ((i * 59) % 101) - i} ${428 + i * 6 + i * i * 0.061}h${9 + (i % 5) * 8}`}
            stroke="#fff0af"
            strokeWidth={2 + (i % 3)}
            opacity={0.88 - i * 0.011}
          />
        ))}
        <path
          d="M50 559H592M0 576H640M0 628H640M0 661H640M0 714H640M0 755H640M0 843H640M0 940H640"
          stroke="#b3f5dd"
          strokeWidth="4"
          strokeDasharray="22 60 41 13 9 44"
          opacity=".52"
        />
      </g>
      <Waterfront />
      <Waterfront shade />
      <path
        d="M132 541V495Q320 337 508 495V541H433C410 428 237 428 213 541Z"
        fill="#ac5240"
      />
      <path
        d="M132 541V484Q320 326 508 484V541H430C404 412 236 412 210 541Z"
        fill="#f4b474"
      />
      <path
        d="M132 484Q320 326 508 484M203 538C230 406 410 406 437 538"
        stroke="#fff0bc"
        strokeWidth="10"
        fill="none"
      />
      <path
        d="M132 507Q320 349 508 507"
        fill="none"
        stroke="#bc6440"
        strokeWidth="5"
      />
      <path
        d="M141 490Q320 344 499 490"
        fill="none"
        stroke="#ad5940"
        strokeWidth="10"
        strokeDasharray="5 8"
      />
      <path d="M166 537H210M430 537H474" stroke="#186270" strokeWidth="6" />
      <use href="#mooring" transform="translate(126 420) scale(.71)" />
      <use href="#mooring" transform="translate(536 432) scale(.75)" />
      <g className={s.gondola}>
        <path d="M178 612Q317 619 441 614L392 628H236Z" fill="#105769" />
        <path
          d="M285 593V563Q317 550 347 563V597"
          fill="#822b30"
          stroke="#402832"
          strokeWidth="6"
        />
        <path d="M297 583V572Q313 566 334 572V583" fill="#da472d" />
        <path
          d="M170 567Q227 601 355 591Q444 587 469 551Q452 621 317 620Q211 620 170 567Z"
          fill="#212f3d"
        />
        <path
          d="M180 578Q215 598 308 598T451 578"
          stroke="#e8a43f"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M450 576Q470 556 462 518L484 512Q478 520 477 528H490V533H477V538H489V543H476V548H487V553H474L462 579Z"
          fill="#243542"
        />
        <path d="M162 544L174 550L182 583L171 577Z" fill="#243542" />
        <path
          d="M194 612H229M298 622H414M415 613H444"
          stroke="#aae4c8"
          strokeWidth="3"
        />
      </g>
      <use href="#mooring" x="575" y="489" />
      <use href="#mooring" x="66" y="506" />
      <path d="M0 755L191 815L333 883L480 802L640 707V1100H0Z" fill="#124041" />
      <use href="#geraniums" transform="translate(-2 738) scale(1.3)" />
      <use href="#geraniums" transform="translate(646 704) scale(-1.5 1.5)" />
      <use
        href="#geraniums"
        transform="translate(166 838) rotate(7) scale(1.6)"
      />
      <use href="#geraniums" transform="translate(628 856) scale(-1.3 1.3)" />
    </svg>
  )
}
