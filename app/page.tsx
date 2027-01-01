"use client"

import {
  ChevronLeft,
  ChevronRight,
  CornerDownLeft,
  Monitor,
  RotateCcw,
} from "lucide-react"
import { useSearchParams } from "next/navigation"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { Ending } from "./ending"
import { Opening } from "./opening"
import { opening, endingScenes } from "@/lib/screens"
import { visitorId } from "@/lib/visitor"
import { City } from "./city"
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

const scenes = [
  ...opening,
  "mattina",
  "city",
  "pranzo",
  "tramonto",
  ...endingScenes,
]
const firstStop = opening.length

function readPosition() {
  try {
    const saved = JSON.parse(localStorage.getItem("momo-trip") ?? "null")
    // Earlier saves pointed at the next intro and had two lunch problems.
    if (saved && !saved.version && Number.isInteger(saved.next)) {
      const oldStep = saved.next - 3
      if (oldStep >= 2) saved.next--
      if (oldStep === 2) saved.result = ""
      if (saved.result) saved.next--
    }
    // Versions 1–4 stored the three challenges at indices 3, 4 and 5.
    const scene =
      saved?.version === 5 ? saved.scene : stops[saved?.next - 3]?.file
    const index = scenes.indexOf(scene)
    if (index >= firstStop) {
      const stop = stops.find((stop) => stop.file === scene)
      const problem = !!stop && saved.problem === true
      let result = stop ? saved.result : ""
      if (result && (saved.version ?? 0) < 4) {
        if (saved.version !== 3 && scene === "mattina")
          result = "Giro organizzato"
        if (scene === "pranzo") result = "Pranzo scelto"
      }
      return {
        index,
        shot: typeof saved.shot === "number" ? saved.shot : 36,
        followUp:
          saved.followUp === true && !problem && !result && !!stop?.followUp,
        solving: problem,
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
  const searchParams = useSearchParams()
  const [debugOverride, setDebugOverride] = useState<boolean>()
  const showDebug = debugOverride ?? searchParams.has("debug")

  useEffect(() => {
    window.momoDebug = (enabled = true) => setDebugOverride(Boolean(enabled))
    return () => {
      delete window.momoDebug
    }
  }, [])

  const control = useRef<HTMLButtonElement>(null)
  const scene = scenes[index]
  const step = stops.findIndex((stop) => stop.file === scene)
  const stop = stops[step]
  const story =
    (note ? stop?.closing : followUp ? stop?.followUp : undefined) ?? stop
  const [minute, setMinute] = useState(36)
  const ending = endingScenes.includes(scene)
  const landscape = index >= firstStop && !ending
  const night = scene === "tramonto" && !!note
  const last = scene === "photos"
  const readingTimeMs = night ? 6000 : 3000
  const screen =
    scene +
    (solving ? "-problem" : note ? "-closing" : followUp ? "-follow" : "")

  useEffect(() => {
    const mobile = window.matchMedia(
      "(max-width: 767px), (pointer: coarse), (hover: none)"
    )
    let sent = false
    function record() {
      if (sent || mobile.matches || document.visibilityState !== "visible")
        return
      sent = true
      void fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitor: visitorId(), screen }),
        keepalive: true,
      }).catch(() => {})
    }
    record()
    mobile.addEventListener("change", record)
    document.addEventListener("visibilitychange", record)
    return () => {
      mobile.removeEventListener("change", record)
      document.removeEventListener("visibilitychange", record)
    }
  }, [screen])

  function navigate(
    next: number,
    { problem = false, result = "", followUp = false, shot = 36 } = {}
  ) {
    setPosition({ index: next, solving: problem, note: result, followUp, shot })
    if (next === 0) setMinute(36)
    setCanAdvance(false)
    window.scrollTo(0, 0)
    try {
      if (next < firstStop) localStorage.removeItem("momo-trip")
      else
        localStorage.setItem(
          "momo-trip",
          JSON.stringify({
            version: 5,
            scene: scenes[next],
            problem,
            result,
            followUp,
            shot,
          })
        )
    } catch {
      /* Storage can be disabled. */
    }
  }

  function advance() {
    if (last) navigate(0)
    else if (step >= 0 && !note) {
      if (stop.followUp && !followUp) navigate(index, { followUp: true })
      else navigate(index, { problem: true })
    } else navigate(index + 1)
  }

  function previous() {
    if (note) navigate(index, { problem: true })
    else if (solving) navigate(index, { followUp: !!stop.followUp })
    else if (followUp) navigate(index)
    else if (stops.some((stop) => stop.file === scenes[index - 1]))
      navigate(index - 1, { result: "Debug" })
    else navigate(index - 1)
  }

  useEffect(() => {
    if (solving) return
    const timer = window.setTimeout(() => setCanAdvance(true), readingTimeMs)
    return () => window.clearTimeout(timer)
  }, [index, solving, followUp, readingTimeMs])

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
      data-finale={
        index >= opening.indexOf("party") && scene !== "dinner" && !last
      }
      data-time={scene}
    >
      <Ornaments scene={scene === "dinner" ? 0 : index} />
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
      <div
        className={styles.desktop}
        data-landscape={landscape}
        data-night={night}
      >
        {landscape && (
          <div key={scene} className={scenery.scene} aria-hidden="true">
            {scene === "mattina" && <Railway />}
            {scene === "city" && <City />}
            {scene === "pranzo" && <Osteria />}
            {scene === "tramonto" && (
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
              {ending ? (
                <Ending scene={scene} />
              ) : scene === "city" ? (
                <Story
                  sticker="cheeky_tongue_camel"
                  title="Siamo arrivati!"
                  story="Ormai la Momoavventura è iniziata già da un po’ e ti ho promesso che non ti avrei rubato troppo tempo. Quindi faccio giusto un paio di foto e poi andiamo a mangiare!"
                />
              ) : night ? (
                <section className={styles.goodnight}>
                  <h1>
                    <em>Słoneczko</em> è già abbastanza luminoso di suo,
                  </h1>
                  <p>
                    anche senza il sole le tue foto mi piacciono sempre
                    tantissimo.
                  </p>
                  <svg viewBox="0 0 64 48" aria-hidden="true">
                    <path d="M32 43C21 34 3 21 9 10C14 1 27 9 31 18C36 4 54 -1 55 12C56 22 42 36 27 44" />
                  </svg>
                </section>
              ) : landscape ? (
                <Story
                  key={followUp ? "follow-up" : scene}
                  {...story}
                  note={note}
                />
              ) : (
                <Opening key={scene} scene={opening[index]} />
              )}
            </div>
            {(scene === "dinner" || last) && (
              <button
                key="replay"
                type="button"
                className={styles.replay}
                disabled={!last}
                onClick={advance}
              >
                <RotateCcw size={16} /> Rivedi
              </button>
            )}
            {!last && (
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
                  {scene === "pranzo" && !note
                    ? followUp
                      ? "Sfoglia i menù"
                      : "Sediamoci!"
                    : "Continua"}
                </span>
              </button>
            )}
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
