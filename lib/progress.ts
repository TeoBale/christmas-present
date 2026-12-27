import { list, put } from "@vercel/blob"
import { after } from "next/server"

const prefix = "momo/v1/"
export function validVisitor(id: unknown): id is string {
  return typeof id === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id)
}

// Independent keys keep concurrent views and answers from overwriting one another.
export function recordProgress(visitor: unknown, kind: "seen" | "solved", key: string) {
  if (!process.env.BLOB_READ_WRITE_TOKEN || !validVisitor(visitor) || !key) return
  after(async () => {
    try {
      await put(prefix + visitor + "/" + kind + "/" + key, "1", {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
      })
    } catch {
      console.error("Salvataggio progressi non riuscito")
    }
  })
}

export type Progress = {
  visitor: string
  seen: string[]
  solved: string[]
  updated: number
  lastScreen: string
}

export async function readProgress() {
  const visitors = new Map<string,Progress>()
  let cursor: string | undefined
  do {
    const result = await list({prefix, cursor})
    for (const blob of result.blobs) {
      const [visitor,kind,key] = blob.pathname.slice(prefix.length).split("/")
      if (!validVisitor(visitor) || (kind !== "seen" && kind !== "solved")) continue
      const entry: Progress = visitors.get(visitor) ?? {visitor,seen:[],solved:[],updated:0,lastScreen:""}
      entry[kind].push(key)
      if (kind === "seen" && blob.uploadedAt.getTime() > entry.updated) {
        entry.updated = blob.uploadedAt.getTime()
        entry.lastScreen = key
      }
      visitors.set(visitor,entry)
    }
    cursor = result.cursor
  } while (cursor)
  return [...visitors.values()].sort((a,b)=>b.updated-a.updated)
}
