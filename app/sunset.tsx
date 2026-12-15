import { useState } from "react"
import styles from "./trip.module.css"

export function Sunset() {
  const [minute, setMinute] = useState(36)
  const slope = (61 - minute) / 60
  const edge = 44 + 96 / slope
  return (
    <figure className={styles.sunset}>
      <svg
        viewBox="0 0 338 192"
        aria-label="Ombra del palazzo sui due punti dell’esempio"
        role="img"
      >
        <defs>
          <linearGradient id="dusk" x2="0" y2="1">
            <stop stopColor="#bf8090" />
            <stop offset="1" stopColor="#ffdc92" />
          </linearGradient>
        </defs>
        <rect width="338" height="192" fill="url(#dusk)" />
        <circle cx="19" cy={55 - 25 * slope} r="15" fill="#fff3ba" />
        <path
          d="M0 151V112H65V95H115V124H146V78L153 56L160 78V126H200V108H233V88H268V121H338V151"
          fill="#954f60"
          opacity=".3"
        />
        <path d="M0 151H338V192H0" fill="#fbe0ad" />
        <path d={`M44 55L${edge} 151H44Z`} fill="#493754" opacity=".55" />
        <path
          d={`M19 ${55 - 25 * slope} L${edge} 151`}
          stroke="#fff4b7"
          strokeDasharray="4 3"
        />
        <path d="M4 151V55H44V151" fill="#874356" />
        <path d="M0 55L11 44H37L48 55" fill="#653144" />
        {[68, 95, 122].map((y) => (
          <path
            key={y}
            d={`M12 ${y}v14m15 -14v14`}
            stroke="#ffce83"
            strokeWidth="8"
          />
        ))}
        {[6, 10].map((pos) => {
          const lit = 240 < pos * (61 - minute)
          return (
            <g key={pos} transform={`translate(${44 + 24 * pos} 151)`}>
              <circle
                r="6"
                fill={lit ? "#fff7b5" : "#493754"}
                stroke="white"
                strokeWidth="2"
              />
              <text y="24" fontSize="12" fill="#44293b" textAnchor="middle">
                {pos} · {lit ? "sole" : "ombra"}
              </text>
            </g>
          )
        })}
      </svg>
      <label>
        Minuto {minute}
        <input
          aria-label="Minuto dell’esempio"
          type="range"
          min="0"
          max="60"
          value={minute}
          onChange={(e) => setMinute(+e.target.value)}
        />
      </label>
    </figure>
  )
}
