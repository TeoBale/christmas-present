import { del, get, list, put } from "@vercel/blob"
import { after } from "next/server"

const prefix = "momo/v1/"
export function validVisitor(id: unknown): id is string {
  return (
    typeof id === "string" &&
    /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)
  )
}

const privateWrite = {
  access: "private",
  addRandomSuffix: false,
  allowOverwrite: true,
} as const

export async function renameVisitor(visitor: string, name: string) {
  const path = prefix + visitor + "/name"
  if (name) await put(path, name, privateWrite)
  else await del(path)
}

export async function hideVisitors(visitors: string[]) {
  await Promise.all(
    visitors.map((id) => put(prefix + id + "/hidden", "1", privateWrite))
  )
}

// Independent keys keep concurrent views and answers from overwriting one another.
export function recordProgress(
  visitor: unknown,
  kind: "seen" | "solved",
  key: string
) {
  if (!process.env.BLOB_READ_WRITE_TOKEN || !validVisitor(visitor) || !key)
    return
  after(async () => {
    try {
      await put(prefix + visitor + "/" + kind + "/" + key, "1", privateWrite)
      // Only remove the dashboard flag. Previous visits and answers stay intact.
      await del(prefix + visitor + "/hidden")
    } catch {
      console.error("Salvataggio progressi non riuscito")
    }
  })
}

export type Progress = {
  visitor: string
  name?: string
  seen: string[]
  solved: string[]
  updated: number
  lastScreen: string
}

export async function readProgress() {
  const visitors = new Map<string, Progress>()
  const hidden = new Set<string>()
  const names = new Map<string, string>()
  let cursor: string | undefined
  do {
    const result = await list({ prefix, cursor })
    for (const blob of result.blobs) {
      const [visitor, kind, key] = blob.pathname.slice(prefix.length).split("/")
      if (!validVisitor(visitor)) continue
      if (kind === "hidden") hidden.add(visitor)
      if (kind === "name") names.set(visitor, blob.pathname)
      if (kind !== "seen" && kind !== "solved") continue
      const entry: Progress = visitors.get(visitor) ?? {
        visitor,
        seen: [],
        solved: [],
        updated: 0,
        lastScreen: "",
      }
      entry[kind].push(key)
      if (kind === "seen" && blob.uploadedAt.getTime() > entry.updated) {
        entry.updated = blob.uploadedAt.getTime()
        entry.lastScreen = key
      }
      visitors.set(visitor, entry)
    }
    cursor = result.cursor
  } while (cursor)
  const visible = [...visitors.values()].filter(
    (row) => !hidden.has(row.visitor)
  )
  await Promise.all(
    visible.map(async (row) => {
      const path = names.get(row.visitor)
      if (!path) return
      const blob = await get(path, { access: "private", useCache: false })
      if (blob?.stream) row.name = await new Response(blob.stream).text()
    })
  )
  return visible.sort((a, b) => b.updated - a.updated)
}
