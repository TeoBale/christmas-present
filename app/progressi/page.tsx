"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, Circle, RefreshCw } from "lucide-react"
import type { Progress } from "@/lib/progress"
import { challenges, screens } from "@/lib/screens"

const entries = Object.entries(screens)
const trials = challenges.map(
  (id) => [id, screens[id + "-problem"].replace("Prova · ", "")] as const
)

function Checklist({
  title,
  items,
  done,
  current,
}: {
  title: string
  items: readonly (readonly [string, string])[]
  done: string[]
  current?: string
}) {
  return (
    <section className="mt-6 rounded-2xl border border-[#e6dfce] bg-white p-5 shadow-sm">
      <h2 className="mb-3 flex justify-between text-lg font-semibold">
        {title}
        <span>
          {done.length} / {items.length}
        </span>
      </h2>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full bg-emerald-700"
          style={{ width: (100 * done.length) / items.length + "%" }}
        />
      </div>
      <ol className="divide-y divide-stone-100">
        {items.map(([id, label]) => (
          <li key={id} className="flex items-center gap-3 py-2.5 text-sm">
            {done.includes(id) ? (
              <CheckCircle2
                size={18}
                className="shrink-0 text-emerald-700"
                aria-label="Completata"
              />
            ) : (
              <Circle
                size={18}
                className="shrink-0 text-stone-300"
                aria-label="Da completare"
              />
            )}
            <span
              className={done.includes(id) ? "font-medium" : "text-stone-500"}
            >
              {label}
            </span>
            {current === id && (
              <span className="ml-auto rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-800">
                Ultima vista
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function ProgressPage() {
  const [password, setPassword] = useState("")
  const [data, setData] = useState<Progress[] | null>(null)
  const [selected, setSelected] = useState("")
  const [error, setError] = useState("")
  const [refresh, setRefresh] = useState(0)
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState(false)
  const [actionError, setActionError] = useState("")
  useEffect(() => {
    if (!password || busy) return
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch("/api/progress", {
          headers: { Authorization: "Bearer " + password },
          cache: "no-store",
          signal: controller.signal,
        })
        if (response.status === 401) {
          setPassword("")
          setData(null)
          setError("Password non valida.")
          return
        }
        if (!response.ok) throw Error()
        const rows: Progress[] = await response.json()
        setData(rows)
        setSelected((previous) =>
          rows.some((row) => row.visitor === previous)
            ? previous
            : (rows[0]?.visitor ?? "")
        )
        setError("")
      } catch {
        if (!controller.signal.aborted)
          setError("Impossibile aggiornare i progressi. Riprova tra poco.")
      }
    }
    void load()
    const timer = setInterval(() => {
      if (!document.hidden) void load()
    }, 30000)
    return () => {
      controller.abort()
      clearInterval(timer)
    }
  }, [password, refresh, busy])

  async function update(
    change:
      | { action: "rename"; visitor: string; name: string }
      | { action: "hide"; visitors: string[] }
  ) {
    setBusy(true)
    setActionError("")
    try {
      const response = await fetch("/api/progress", {
        method: "PATCH",
        headers: {
          Authorization: "Bearer " + password,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(change),
      })
      if (!response.ok) throw Error()
      setEditing(false)
      setData(
        (rows) =>
          rows &&
          (change.action === "hide"
            ? rows.filter((row) => !change.visitors.includes(row.visitor))
            : rows.map((row) =>
                row.visitor === change.visitor
                  ? { ...row, name: change.name.trim() }
                  : row
              ))
      )
    } catch {
      setActionError("Modifica non riuscita. Controlla l’elenco e riprova.")
    } finally {
      setBusy(false)
    }
  }

  function hide(visitors: string[], all = false) {
    if (
      window.confirm(
        (all
          ? "Nascondere tutti i client dalla dashboard?"
          : "Nascondere questo client dalla dashboard?") +
          " I progressi e i nomi resteranno salvati. Ogni client ricomparirà alla prossima attività."
      )
    ) {
      void update({ action: "hide", visitors })
    }
  }
  const active = data?.find((row) => row.visitor === selected)
  const input =
    "min-w-0 rounded-xl border border-stone-300 bg-white px-3 py-2 text-base"
  return (
    <main className="min-h-svh bg-[#fffcf3] px-4 py-12 text-[#193f37]">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-bold tracking-widest text-[#9b3836] uppercase">
          Momoavventura
        </p>
        <h1 className="mt-2 mb-6 font-[family-name:var(--font-display)] text-4xl">
          Progressi
        </h1>
        {data === null ? (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              setPassword(
                String(new FormData(event.currentTarget).get("password")).trim()
              )
              setRefresh((n) => n + 1)
            }}
          >
            <label htmlFor="password" className="text-sm font-medium">
              Password di accesso
            </label>
            <div className="mt-2 flex gap-2">
              <input
                className={input + " flex-1"}
                type="password"
                name="password"
                id="password"
                required
                autoComplete="current-password"
              />
              <button className="rounded-xl bg-[#193f37] px-5 py-2 font-semibold text-white">
                Accedi
              </button>
            </div>
          </form>
        ) : (
          <>
            <fieldset disabled={busy} className="min-w-0 disabled:opacity-60">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {active && (
                  <select
                    aria-label="Browser"
                    className={input}
                    value={selected}
                    onChange={(event) => {
                      setEditing(false)
                      setSelected(event.target.value)
                    }}
                  >
                    {data.map((row) => (
                      <option key={row.visitor} value={row.visitor}>
                        {row.name || "Browser"} · {row.visitor.slice(0, 8)}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  className="ml-auto flex items-center gap-1"
                  onClick={() => setRefresh((n) => n + 1)}
                >
                  <RefreshCw size={15} /> Aggiorna
                </button>
                <button
                  className="underline"
                  onClick={() => {
                    setEditing(false)
                    setActionError("")
                    setData(null)
                    setPassword("")
                    setError("")
                  }}
                >
                  Esci
                </button>
              </div>
              {active &&
                (editing ? (
                  <form
                    key={active.visitor}
                    className="mt-3 flex flex-wrap items-center gap-3 text-sm"
                    onSubmit={(event) => {
                      event.preventDefault()
                      void update({
                        action: "rename",
                        visitor: active.visitor,
                        name: String(
                          new FormData(event.currentTarget).get("name") ?? ""
                        ),
                      })
                    }}
                  >
                    <input
                      autoFocus
                      aria-label="Nome del client"
                      name="name"
                      className={input + " flex-1 basis-48"}
                      maxLength={40}
                      defaultValue={active.name}
                      placeholder="Nome del client"
                    />
                    <button className="rounded-xl bg-[#193f37] px-4 py-2 text-white">
                      Salva
                    </button>
                    <button type="button" onClick={() => setEditing(false)}>
                      Annulla
                    </button>
                    <p className="w-full text-xs text-stone-500">
                      Lascia vuoto per ripristinare il nome originale.
                    </p>
                  </form>
                ) : (
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <button onClick={() => setEditing(true)}>Rinomina</button>
                    <button onClick={() => hide([active.visitor])}>
                      Nascondi client
                    </button>
                    <button
                      className="ml-auto text-[#9b3836]"
                      onClick={() =>
                        hide(
                          data.map((row) => row.visitor),
                          true
                        )
                      }
                    >
                      Nascondi tutti
                    </button>
                  </div>
                ))}
            </fieldset>
            {actionError && (
              <p role="alert" className="mt-3 text-red-800">
                {actionError}
              </p>
            )}
            {active?.updated ? (
              <p className="mt-3 text-sm">
                Ultima schermata registrata il{" "}
                {new Date(active.updated).toLocaleString("it-IT", {
                  timeZone: "Europe/Rome",
                })}
              </p>
            ) : null}
            <p className="mt-2 text-xs text-stone-500">
              Aggiornamento automatico ogni 30 secondi.
            </p>
            {active ? (
              <>
                <Checklist
                  title="Prove risolte"
                  items={trials}
                  done={active.solved}
                />
                <Checklist
                  title="Schermate viste"
                  items={entries}
                  done={active.seen}
                  current={active.lastScreen}
                />
              </>
            ) : (
              <p className="mt-8">
                Nessun client visibile. I client nascosti ricompariranno alla
                prossima attività.
              </p>
            )}
          </>
        )}
        {error && (
          <p role="alert" className="mt-4 text-red-800">
            {error}
          </p>
        )}
      </div>
    </main>
  )
}
