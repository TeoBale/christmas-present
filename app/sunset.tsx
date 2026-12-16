import styles from "./trip.module.css"

// The same scale on both axes makes the ray graze the top-right corner.
const unit = 38
const width = 660
const ground = 326
const origin = 176
const height = 4
const roof = ground - height * unit
const sunX = 40
const spots = [6, 10]

function Lagoon() {
  return (
    <g>
      <path
        d="M170 125q45 -4 71 -16q29 -10 54 4l75 12Z M405 72l75 -12q30 -20 63 -5l95 17Z"
        fill="#ffdfae"
        opacity=".47"
      />
      <path
        d="M335 60q11 0 16 8q6 -9 16 -9m15 19q8 0 12 6q4 -7 12 -7m-107 -2q7 0 10 5q4 -6 11 -6"
        fill="none"
        stroke="#783f53"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <g fill="#c15f52" opacity=".62">
        <path d="M0 248v-22h56v-7h53v15h104v-21h41v-13h34v18h37v-8h32v23h61v-27h89v-13h59v17h94v44H0Z" />
        <path d="M236 221v-36l8 -24l8 24v36Z M286 216v-30h6v30Z" />
      </g>
      <g fill="#9b4750">
        <path d="M328 250V225l22 -8l17 8v-19h16v16h17v-10h43v-17h39v35h94v-21h26v12h17v-22h41v51Z" />
        <path d="M393 222v-27h32v27m-35 -27q0 -16 16 -25v-6h6v6q16 9 16 25Z" />
        <path d="M409 167v-10" stroke="#9b4750" strokeWidth="2" />
      </g>
      <g fill="#783954">
        <path d="M477 246v-42h73v42M473 204l40 -17l40 17ZM487 191v-20h52v20Z" />
        <path d="M484 171Q484 149 507 132V121H519V132Q542 149 542 171Z" />
        <path d="M513 123V111m-4 5h8" stroke="#783954" strokeWidth="2" />
        <path d="M562 247V144H586V247M558 153H590V163H558ZM558 145L574 92L590 145Z" />
        <path d="M574 99V85" stroke="#783954" strokeWidth="2" />
        <path d="M445 248v-24h29v11h74v-21h14v21h38v-11h60v24Z" />
      </g>
      <path
        d="M568 147v10m6 -10v10m6 -10v10M496 175v12m11 -12v12m12 -12v12m11 -12v12M490 214v11m11 -11v11m11 -11v11m11 -11v11m11 -11v11"
        stroke="#ffb772"
        strokeWidth="4"
      />
      <path d="M0 246H660V326H0Z" fill="url(#example-water)" />
      <path
        d="M0 245H660M0 265H660M0 289H660M0 309H660"
        fill="none"
        stroke="#ffd19a"
        strokeDasharray="35 16 13 27 5 41"
        strokeWidth="3"
        opacity=".78"
      />
      <path
        d="M443 249h189m-152 6h66m14 4h47m-126 5h42m43 4h18m-121 7h30"
        fill="none"
        stroke="#954758"
        strokeWidth="3"
        opacity=".64"
      />
      <g fill="#52314a">
        <path d="M245 286Q283 301 346 285Q341 299 321 299H270Q251 297 245 286Z" />
        <path d="M338 291q9 -8 6 -17l6 -3l-2 14l-8 9ZM280 293l6 -10h20l8 10Z" />
        <path d="M271 304h65m-48 6h34" stroke="#713557" strokeWidth="3" />
      </g>
    </g>
  )
}

function Palazzo() {
  return (
    <g transform={`translate(${origin} ${roof})`}>
      <path d="M-89 0H0V152H-89Z" fill="#a14a4a" />
      <path d="M-89 0H-72V152H-89Z" fill="#fa9458" />
      <path
        d="M-92 0H0V8H-92ZM-89 57H0V63H-89ZM-89 106H0V112H-89Z"
        fill="#6a3046"
      />
      <path d="M-92 0H0M-89 57H0M-89 106H0" stroke="#ffbe74" strokeWidth="2" />
      {[-55, -19].map((x) => (
        <g key={x}>
          {[27, 76].map((y) => (
            <g key={y} transform={`translate(${x} ${y})`}>
              <path
                d="M-8 19V0a8 8 0 0 1 16 0V19Z"
                fill="#ffc16b"
                stroke="#663049"
                strokeWidth="3"
              />
              <path
                d="M-8 2H8M0 -6V20M-12 21H12"
                stroke="#7d3846"
                strokeWidth="2"
              />
              <path d="M-12 19V0M12 19V0" stroke="#3b3a51" strokeWidth="4" />
            </g>
          ))}
        </g>
      ))}
      <path
        d="M-51 152V130a14 14 0 0 1 28 0v22"
        fill="#482c45"
        stroke="#d27651"
        strokeWidth="3"
      />
      <path d="M-37 117v34m-13 -21h26" stroke="#98504b" strokeWidth="2" />
      <path d="M-88 151H0" stroke="#632d45" strokeWidth="3" />
    </g>
  )
}

export function Sunset({
  minute,
  onMinuteChange,
}: {
  minute: number
  onMinuteChange: (minute: number) => void
}) {
  const slope = (61 - minute) / 60
  const sunY = roof - (origin - sunX) * slope
  // At low angles the shadow continues past the visible part of the street.
  const length = Math.min(width - origin, (height * unit) / slope)
  const endX = origin + length
  const endY = roof + slope * length
  const points = spots.map((position) => ({
    position,
    x: origin + unit * position,
    lit: position * (61 - minute) > 60 * height,
  }))
  const description = points
    .map(
      ({ position, lit }) =>
        `Posizione ${position} ${lit ? "al sole" : "in ombra"}`
    )
    .join(", ")

  return (
    <figure className={styles.sunset}>
      <svg
        viewBox="0 0 660 384"
        role="img"
        aria-label={`Palazzo alto ${height} in posizione 0. ${description}.`}
      >
        <defs>
          <linearGradient id="example-sky" x2="0" y2="1">
            <stop stopColor="#b76879" />
            <stop offset=".58" stopColor="#fc9365" />
            <stop offset="1" stopColor="#ffdc8a" />
          </linearGradient>
          <linearGradient id="example-water" x2="0" y2="1">
            <stop stopColor="#fa9a63" />
            <stop offset="1" stopColor="#b66069" />
          </linearGradient>
          <radialGradient id="example-halo">
            <stop stopColor="#ffef82" />
            <stop offset="1" stopColor="#ffca55" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={width} height="247" fill="url(#example-sky)" />
        <rect
          width={width}
          height="246"
          fill="#512e69"
          opacity={minute / 245}
        />
        <circle cx={sunX} cy={sunY} r="134" fill="url(#example-halo)" />
        <Lagoon />
        <circle cx={sunX} cy={sunY} r="28" fill="#fff6bb" />
        <Palazzo />
        <g transform={`translate(76 ${roof})`}>
          <path
            d={`M-5 0H5M0 0V${height * unit}m-5 0h10`}
            stroke="#613343"
            strokeWidth="2"
          />
          <rect x="-68" y="58" width="61" height="32" rx="6" fill="#ffedcf" />
          <text
            x="-38"
            y="81"
            fontSize="20"
            fontWeight="600"
            textAnchor="middle"
            fill="#553342"
          >
            h = {height}
          </text>
        </g>
        <path
          d={`M${origin} ${roof} L${endX} ${endY} V${ground} H${origin}Z`}
          fill="#302043"
          opacity=".69"
        />
        <line
          x1={sunX}
          y1={sunY}
          x2={endX}
          y2={endY}
          stroke="#fffacc"
          strokeWidth="2.8"
          strokeDasharray="8 6"
        />
        <circle cx={origin} cy={roof} r="4" fill="#fff6c2" />
        <path d="M0 326H660V384H0Z" fill="#ffedcf" />
        <path d="M0 326H660" stroke="#ffca59" strokeWidth="7" />
        <path
          d={`M${origin} ${ground}H${endX}`}
          stroke="#422849"
          strokeWidth="7"
        />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M${origin + i * unit} 332v${i === 0 ? 10 : 5}`}
            stroke="#94644f"
            strokeWidth="2"
          />
        ))}
        <g textAnchor="middle" fontSize="20" fontWeight="600" fill="#553342">
          <text x={origin} y="368">
            0
          </text>
          {points.map(({ position, x, lit }) => (
            <g key={position} transform={`translate(${x} ${ground})`}>
              <circle
                r="11"
                fill={lit ? "#ffbb36" : "#3f274c"}
                stroke="#fffdf3"
                strokeWidth="4"
              />
              <text y="42" fill={lit ? "#963914" : "#432b4a"}>
                {position} · {lit ? "sole" : "ombra"}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <label>
        <span>Minuto {minute}</span>
        <input
          aria-label="Minuto dell’esempio"
          aria-valuetext={`Minuto ${minute}. ${description}.`}
          type="range"
          min="0"
          max="60"
          value={minute}
          onChange={(e) => onMinuteChange(+e.target.value)}
        />
      </label>
    </figure>
  )
}
