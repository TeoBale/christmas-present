import solutions from "./solutions.json"

export async function POST(request: Request) {
  const data = await request.json().catch(() => null)
  if (
    !Number.isInteger(data?.step) ||
    !/^\d{1,12}$/.test(data?.answer) ||
    typeof data.answer !== "string"
  )
    return Response.json({ correct: false }, { status: 400 })
  const solution = solutions[data.step]
  if (!solution || solution.answer !== Number(data.answer))
    return Response.json({ correct: false })
  let note = ""
  if (solution.route) note = "Il nostro giro · " + solution.route.join(" → ")
  else if (solution.plates)
    note =
      "Ristorante " +
      solution.restaurant +
      " · Piatti " +
      solution.plates.join(" e ") +
      " · " +
      ((solution.cost ?? 0) / 100).toFixed(2).replace(".", ",") +
      " €"
  else note = "Scatto al minuto " + solution.t + " · Posizione " + solution.pos
  return Response.json({ correct: true, note })
}
