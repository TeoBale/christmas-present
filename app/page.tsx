"use client"

import Image from "next/image"
import { CornerDownLeft, Monitor, RotateCcw } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Ornaments, ChristmasLights } from "./decorations"
import styles from "./opening.module.css"

const readingTimeMs = 3000

const scenes = [
  ["Ciau, Pythonik!", "Ti ricordi il regalo dell’anno scorso?"],
  [
    "Beh, quest’anno ho pensato…",
    "Sarebbe carino rispettare questa nuova tradizione.",
  ],
]

function Words({ text, delay }: { text: string; delay: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i} style={{ animationDelay: delay + i * 95 + "ms" }}>
      {word}{" "}
    </span>
  ))
}

export default function Page() {
  const [index, setIndex] = useState(0)
  const [canAdvance, setCanAdvance] = useState(false)
  const control = useRef<HTMLButtonElement>(null)
  const scene = scenes[index]
  const last = index === scenes.length

  useEffect(() => {
    const timer = window.setTimeout(() => setCanAdvance(true), readingTimeMs)
    return () => window.clearTimeout(timer)
  }, [index])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        event.key !== "Enter" ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        !control.current?.getClientRects().length
      )
        return
      event.preventDefault()
      if (!event.repeat) control.current.click()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <main className={styles.stage} data-finale={last}>
      <Ornaments scene={index} />
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.mobile}>
        <Monitor size={40} strokeWidth={1.5} />
        <h1>Ciau, Pythonik!</h1>
        <p>
          Per goderti il regalo che ti ho preparato, apri questo link dal
          computer.
        </p>
        <p>Ti aspetto lì ❤️</p>
      </div>
      <div className={styles.desktop}>
        <div aria-live="polite" aria-atomic="true">
          {last ? (
            <h1 className={styles.title}>
              <span>Benvenuto in una nuova</span> <strong>MOMOAVVENTURA</strong>{" "}
              <span className={styles.edition}>
                <ChristmasLights />
                natalizia
              </span>
            </h1>
          ) : (
            <div className={styles.scene} key={index}>
              <div className={styles.art}>
                <Image
                  src={index === 0 ? "/gift.svg" : "/stickers/camel.avif"}
                  alt={index === 0 ? "Il pacchetto dell’anno scorso" : "Momo"}
                  fill
                  unoptimized
                  priority
                  draggable={false}
                />
                <i />
                <i />
                <i />
                <i />
              </div>
              <h1>
                <Words text={scene[0]} delay={220} />
              </h1>
              <p>
                <Words text={scene[1]} delay={index === 0 ? 780 : 1040} />
              </p>
            </div>
          )}
        </div>
        <button
          ref={control}
          type="button"
          className={styles.advance}
          disabled={!canAdvance}
          onClick={() => {
            setCanAdvance(false)
            setIndex(last ? 0 : index + 1)
          }}
        >
          <svg
            width="20"
            height="27"
            viewBox="0 0 20 27"
            aria-label="Clic sinistro"
            role="img"
          >
            <rect
              x="1"
              y="1"
              width="18"
              height="25"
              rx="9"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
            />
            <path d="M3 11V9A7 7 0 0 1 9 3V11Z" fill="currentColor" />
            <path d="M10 1V12H1M10 12H19" fill="none" stroke="currentColor" />
          </svg>
          <span>o</span>
          <kbd>
            Invio <CornerDownLeft size={14} />
          </kbd>
          {last ? (
            <>
              <RotateCcw size={15} />
              Rivedi
            </>
          ) : (
            "Continua"
          )}
        </button>
      </div>
    </main>
  )
}
