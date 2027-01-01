import { timingSafeEqual } from "node:crypto"
import { screens } from "@/lib/screens"
import {
  hideVisitors,
  renameVisitor,
  readProgress,
  recordProgress,
  validVisitor,
} from "@/lib/progress"

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 })
  const data = await request.json().catch(() => null)
  if (
    !validVisitor(data?.visitor) ||
    typeof data.screen !== "string" ||
    !Object.hasOwn(screens, data.screen)
  )
    return new Response(null, { status: 400 })
  recordProgress(data.visitor, "seen", data.screen)
  return new Response(null, { status: 204 })
}

function checkAccess(request: Request) {
  const password = process.env.PROGRESS_PASSWORD
  const expected = Buffer.from("Bearer " + password)
  const actual = Buffer.from(request.headers.get("authorization") ?? "")
  if (
    !password ||
    expected.length !== actual.length ||
    !timingSafeEqual(expected, actual)
  )
    return new Response(null, { status: 401 })
  if (!process.env.BLOB_READ_WRITE_TOKEN)
    return new Response(null, { status: 503 })
}

export async function PATCH(request: Request) {
  const denied = checkAccess(request)
  if (denied) return denied
  const data = await request.json().catch(() => null)
  try {
    if (
      data?.action === "rename" &&
      validVisitor(data.visitor) &&
      typeof data.name === "string" &&
      data.name.length <= 40
    ) {
      await renameVisitor(data.visitor, data.name.trim())
    } else if (
      data?.action === "hide" &&
      Array.isArray(data.visitors) &&
      data.visitors.length &&
      data.visitors.every(validVisitor)
    ) {
      await hideVisitors(data.visitors)
    } else return new Response(null, { status: 400 })
    return new Response(null, { status: 204 })
  } catch {
    return new Response(null, { status: 503 })
  }
}

export async function GET(request: Request) {
  const denied = checkAccess(request)
  if (denied) return denied
  try {
    return Response.json(await readProgress(), {
      headers: { "Cache-Control": "private, no-store" },
    })
  } catch {
    return new Response(null, { status: 503 })
  }
}
