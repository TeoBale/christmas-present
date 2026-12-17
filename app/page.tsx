"use client"

import Image from "next/image"
import {
  ChevronLeft,
  ChevronRight,
  CornerDownLeft,
  Monitor,
  RotateCcw,
} from "lucide-react"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { Ornaments } from "./decorations"
import { Problem, Story } from "./trip"
import { Calle } from "./calle"
import { Railway } from "./railway"
import { Osteria } from "./osteria"
import scenery from "./scenery.module.css"
import { stops } from "./problems"
import styles from "./opening.module.css"

declare global {
  interface Window {
    momoDebug?: (enabled?: boolean) => void
  }
}

const readingTimeMs = 3000

const scenes = [
  ["Ciau, Pythonik!", "Ti ricordi il regalo dell’anno scorso?"],
  [
    "Quest’anno ho pensato…",
    "e sarebbe carino trasformare questa in una nuova momotradizione.",
  ],
]

function Words({ text, delay }: { text: string; delay: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i} style={{ animationDelay: delay + i * 95 + "ms" }}>
      {word}{" "}
    </span>
  ))
}

function readPosition() {
  try {
    const saved = JSON.parse(localStorage.getItem("momo-trip") ?? "null")
    // Earlier saves pointed at the next intro and had two lunch problems.
    if (saved && !saved.version && Number.isInteger(saved.next)) {
      const oldStep = saved.next - scenes.length - 1
      if (oldStep >= 2) saved.next--
      if (oldStep === 2) saved.result = ""
      if (saved.result) saved.next--
    }
    if (
      Number.isInteger(saved?.next) &&
      saved.next > scenes.length &&
      saved.next <= scenes.length + stops.length
    ) {
      const { next, problem } = saved
      let result = saved.result
      // Retain completed stops without showing receipts from the old inputs.
      if (result && (saved.version ?? 0) < 4) {
        if (saved.version !== 3 && next === scenes.length + 1)
          result = "Giro organizzato"
        if (next === scenes.length + 2) result = "Pranzo scelto"
      }
      return {
        index: next,
        shot: typeof saved.shot === "number" ? saved.shot : 36,
        followUp:
          saved.followUp === true &&
          !problem &&
          !result &&
          !!stops[next - scenes.length - 1].followUp,
        solving: problem === true,
        note: typeof result === "string" ? result : "",
      }
    }
  } catch {
    // Storage may be unavailable or contain an invalid save.
  }
  return { index: 0, shot: 36, solving: false, note: "", followUp: false }
}

const subscribe = () => () => {}

export default function Page() {
  // The server can't know the saved scene. Mount the trip only on the client.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  return ready ? <Trip /> : <main className={styles.loading} aria-busy="true" />
}

function Trip() {
  const [{ index, solving, note, followUp, shot }, setPosition] =
    useState(readPosition)
  const [canAdvance, setCanAdvance] = useState(false)
  const [showDebug, setShowDebug] = useState(
    process.env.NODE_ENV === "development"
  )

  useEffect(() => {
    window.momoDebug = (enabled = true) => setShowDebug(Boolean(enabled))
    return () => {
      delete window.momoDebug
    }
  }, [])

  const control = useRef<HTMLButtonElement>(null)
  const scene = scenes[index]
  const step = index - scenes.length - 1
  const [minute, setMinute] = useState(36)
  const landscape = step >= 0
  const last = step === stops.length - 1 && !!note
  function navigate(
    next: number,
    { problem = false, result = "", followUp = false, shot = 36 } = {}
  ) {
    setPosition({ index: next, solving: problem, note: result, followUp, shot })
    if (next === 0) setMinute(36)
    setCanAdvance(false)
    window.scrollTo(0, 0)
    try {
      if (next <= scenes.length) localStorage.removeItem("momo-trip")
      else
        localStorage.setItem(
          "momo-trip",
          JSON.stringify({ version: 4, next, problem, result, followUp, shot })
        )
    } catch {
      /* Storage can be disabled. */
    }
  }

  function advance() {
    if (last) navigate(0)
    else if (step >= 0 && !note) {
      if (stops[step].followUp && !followUp) navigate(index, { followUp: true })
      else navigate(index, { problem: true })
    } else navigate(index + 1)
  }

  function previous() {
    if (note) navigate(index, { problem: true })
    else if (solving) navigate(index, { followUp: !!stops[step].followUp })
    else if (followUp) navigate(index)
    else if (step > 0) navigate(index - 1, { result: "Debug" })
    else navigate(index - 1)
  }

  useEffect(() => {
    if (solving) return
    const timer = window.setTimeout(() => setCanAdvance(true), readingTimeMs)
    return () => window.clearTimeout(timer)
  }, [index, solving, followUp])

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
    <main
      className={styles.stage}
      data-finale={index >= scenes.length}
      data-time={stops[step]?.file ?? ""}
    >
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
      <div className={styles.desktop} data-landscape={landscape}>
        {landscape && (
          <div key={step} className={scenery.scene} aria-hidden="true">
            {step === 0 && <Railway />}
            {step === 1 && <Osteria solved={!!note} />}
            {step === 2 && (
              <Calle
                solved={!!note}
                minute={note ? shot : solving ? minute : followUp ? 26 : 12}
              />
            )}
          </div>
        )}
        {solving ? (
          <Problem
            step={step}
            minute={minute}
            onMinuteChange={setMinute}
            onSolved={(result, shot) => navigate(index, { result, shot })}
          />
        ) : (
          <>
            <div aria-live="polite" aria-atomic="true">
              {step >= 0 ? (
                <Story
                  key={followUp ? "follow-up" : index}
                  step={step}
                  note={note}
                  followUp={followUp}
                />
              ) : index === scenes.length ? (
                <>
                  <h1 className={styles.title}>
                    <span>Benvenuto in una nuova</span>{" "}
                    <strong>MOMOAVVENTURA</strong>{" "}
                    <span className={styles.edition}>natalizia</span>
                  </h1>
                  <Image
                    className={styles.party}
                    src="/stickers/camel_snake_party.avif"
                    alt="Momo e Pythonik festeggiano insieme"
                    width={1448}
                    height={1086}
                    priority
                    unoptimized
                    draggable={false}
                  />
                </>
              ) : (
                <div className={styles.scene} key={index}>
                  <div className={styles.art}>
                    <Image
                      src={index === 0 ? "/gift.svg" : "/stickers/camel.avif"}
                      alt={
                        index === 0 ? "Il pacchetto dell’anno scorso" : "Momo"
                      }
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
              onClick={advance}
            >
              <span className={styles.prompt}>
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
                  <path
                    d="M10 1V12H1M10 12H19"
                    fill="none"
                    stroke="currentColor"
                  />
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
                ) : stops[step]?.file === "pranzo" && !note ? (
                  followUp ? (
                    "Sfoglia i menù"
                  ) : (
                    "Sediamoci!"
                  )
                ) : (
                  "Continua"
                )}
              </span>
            </button>
          </>
        )}
        {showDebug && (
          <nav
            className={styles.debug}
            aria-label="Debug"
            onKeyDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              disabled={index === 0}
              onClick={previous}
              title="Precedente"
              aria-label="Precedente"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              disabled={last}
              onClick={() =>
                solving
                  ? navigate(index, { result: "Debug", shot: minute })
                  : advance()
              }
              title="Successivo"
              aria-label="Successivo"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              disabled={index === 0}
              onClick={() => navigate(0)}
              title="Reset"
              aria-label="Reset"
            >
              <RotateCcw size={16} />
            </button>
          </nav>
        )}
      </div>
    </main>
  )
}
