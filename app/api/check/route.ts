import { challenges } from "@/lib/screens"
import { recordProgress } from "@/lib/progress"
import solutions from "./solutions.json"

export async function POST(request: Request) {
  const data = await request.json().catch(() => null)
  if (
    !Number.isInteger(data?.step) ||
    typeof data.answer !== "string" ||
    data.answer.length > 64
  )
    return Response.json({ correct: false }, { status: 400 })
  const solution = solutions[data.step]
  if (!solution) return Response.json({ correct: false })
  const answer = data.answer.trim()
  const correct =
    typeof solution.answer === "string"
      ? answer.replaceAll(" ", "").toLowerCase() ===
        solution.answer.toLowerCase()
      : /^\d{1,12}$/.test(answer) && Number(answer) === solution.answer
  if (!correct) return Response.json({ correct: false })
  recordProgress(data.visitor, "solved", challenges[data.step])
  let note = ""
  if (solution.route) note = "Il nostro giro · " + solution.route.join(" → ")
  else if (solution.courses)
    note =
      solution.answer +
      " · " +
      solution.courses +
      " portate diverse · 15 € a testa"
  else note = "Scatto al minuto " + solution.t + " · Posizione " + solution.pos
  return Response.json({ correct: true, note, shot: solution.t })
}
