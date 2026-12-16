import Image from "next/image"
import { useState, type FormEvent } from "react"
import { ExternalLink, CornerDownLeft } from "lucide-react"
import { Input, InputGroup } from "@ui-sdk/react/input"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Button } from "@/components/ui/button"
import { stops } from "./problems"
import { Sunset } from "./sunset"
import { Tasting } from "./tasting"
import s from "./trip.module.css"

export function Story({
  step,
  note,
  followUp,
}: {
  step: number
  note: string
  followUp: boolean
}) {
  const current = stops[step]
  const stop = note
    ? current.closing
    : followUp && current.followUp
      ? current.followUp
      : current
  return (
    <section className={s.story} data-panel="true">
      {note && <div className={s.receipt}>✓ {note}</div>}
      <Image
        unoptimized
        priority
        src={"/stickers/" + stop.sticker + ".avif"}
        width={280}
        height={220}
        alt=""
        draggable={false}
      />
      <h1>
        {stop === current ? (current.greeting ?? current.title) : stop.title}
      </h1>
      <p>{stop.story}</p>
    </section>
  )
}

export function Problem({
  step,
  minute,
  onMinuteChange,
  onSolved,
}: {
  step: number
  minute: number
  onMinuteChange: (minute: number) => void
  onSolved: (note: string, shot?: number) => void
}) {
  const stop = stops[step]
  const expectsName = typeof stop.sample === "string"
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  async function check(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const answer = String(new FormData(e.currentTarget).get("answer")).trim()
    if (
      expectsName ? !/^[a-z ]{1,64}$/i.test(answer) : !/^\d{1,12}$/.test(answer)
    ) {
      setError(
        expectsName
          ? "Scrivi il nome del ristorante."
          : "Scrivi un numero intero senza separatori."
      )
      return
    }
    setBusy(true)
    try {
      const response = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step, answer }),
      })
      if (!response.ok) throw Error()
      const result = await response.json()
      if (result.correct) onSolved(result.note, result.shot)
      else setError("Non mi tornano i conti. Riproviamo?")
    } catch {
      setError("Non riesco a verificare la risposta. Riprova tra poco.")
    } finally {
      setBusy(false)
    }
  }
  return (
    <article className={s.book} data-panel="true">
      <section>
        <h1>{stop.title}</h1>
        <p className={s.intro}>{stop.intro}</p>
        {stop.rules}
      </section>
      <section>
        <h2>Esempio</h2>
        {stop.file === "tramonto" && (
          <Sunset minute={minute} onMinuteChange={onMinuteChange} />
        )}
        {stop.file === "pranzo" ? (
          <>
            <Tasting />
            <details>
              <summary>Input di esempio</summary>
              <pre>{stop.example}</pre>
            </details>
          </>
        ) : (
          <pre>{stop.example}</pre>
        )}
        <ol className={s.steps}>
          {stop.explanation.map(({ icon: Icon, label, calculation, text }) => (
            <li key={label}>
              <Icon size={21} aria-hidden="true" />
              <div className={s.stepHeading}>
                <strong>{label}</strong>
                <span>{calculation}</span>
              </div>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className={s.answer}>
          <span>Risposta</span>
          <span>
            {stop.formula && stop.formula + " = "}
            <strong>{stop.sample}</strong>
          </span>
        </div>
        <form onSubmit={check}>
          <Field>
            <FieldLabel className={s.question}>{stop.question}</FieldLabel>
            <InputGroup className={s.response}>
              <Input
                name="answer"
                placeholder={expectsName ? "Nome del ristorante" : "Risposta"}
                inputMode={expectsName ? "text" : "numeric"}
                spellCheck={false}
                autoComplete="off"
                required
                onValueChange={() => setError("")}
              />
              <Button size="lg" type="submit" disabled={busy}>
                {busy ? "Verifico…" : "Verifica"}
                <CornerDownLeft aria-hidden="true" data-icon="inline-end" />
              </Button>
            </InputGroup>
          </Field>
          <span role="alert">{error}</span>
        </form>
        <a
          className={s.inputLink}
          href={"/inputs/" + stop.file + ".txt"}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get your puzzle input
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </section>
    </article>
  )
}
