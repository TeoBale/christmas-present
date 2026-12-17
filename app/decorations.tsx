import styles from "./opening.module.css"

const red = "#d64a3b"
const green = "#357563"
const ornaments = [
  { x: 48, scale: 1, heights: [83, 157] },
  { x: 148, scale: 1, heights: [165, 83], color: red },
  { x: 258, scale: 0.74, heights: [96, 145] },
  { x: 365, scale: 0.65, heights: [28, 86], color: green },
  { x: 1104, scale: 0.76, heights: [59, 122] },
  { x: 1213, scale: 0.86, heights: [134, 58], color: green },
  { x: 1310, scale: 1, heights: [194, 102] },
  { x: 1400, scale: 0.83, heights: [70, 177], color: red },
]

export function Ornaments({ scene }: { scene: number }) {
  return (
    <svg
      className={styles.ornaments}
      viewBox="0 0 1440 260"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <g id="ball">
          <path d="M0 -400V-39" stroke="#b89961" strokeWidth="2" />
          <rect x="-10" y="-48" width="20" height="14" rx="3" fill="#ce9639" />
          <circle r="38" fill="currentColor" />
          <path
            d="M-38 -11H38M-38 11H38M-38 0L-28 -7L-14 7L0 -7L14 7L28 -7L38 0"
            stroke="#fff3cd"
            strokeWidth="3"
          />
          <path
            d="M-23 -20Q-19 -26 -12 -27"
            stroke="white"
            opacity=".55"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
        <g id="star">
          <path d="M0 -400V0" stroke="#bf9550" strokeWidth="1.6" />
          <path
            d="M0 -29L8 -10L29 -8L13 6L18 26L0 15L-18 26L-13 6L-29 -8L-8 -10Z"
            fill="#efb742"
          />
        </g>
      </defs>
      {ornaments.map(({ x, scale, heights, color }, i) => (
        <g
          key={x}
          style={{
            transform: "translateY(" + (heights[scene] ?? -60) + "px)",
            transitionDelay: i * 22 + "ms",
          }}
        >
          <use
            href={color ? "#ball" : "#star"}
            color={color}
            transform={`translate(${x} 0) scale(${scale})`}
          />
        </g>
      ))}
    </svg>
  )
}

export function Confetti() {
  return (
    <div className={styles.confetti} aria-hidden="true">
      {Array.from({ length: 76 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 101) + "%",
            animationDelay: 0.9 + ((i * 67) % 340) / 100 + "s",
            animationDuration: 3.3 + ((i * 31) % 220) / 100 + "s",
          }}
        />
      ))}
    </div>
  )
}
