import { memories } from "@/app/memories"

export const opening = [
  "gift",
  "tradition",
  "party",
  "worry",
  "promise",
] as const
export const pageNames = memories.map((_, i) => "memories-" + i)
export const endingScenes = [...pageNames, "ticket", "dinner", "photos"]
export const challenges = ["mattina", "pranzo", "tramonto"] as const

export const screens: Record<string, string> = {
  gift: "Il pacchetto",
  tradition: "La tradizione",
  party: "Benvenuta nella Momoavventura",
  worry: "Pitoncino preoccupato",
  promise: "La promessa",
  mattina: "Ci serve un bel piano!",
  "mattina-problem": "Prova · Il percorso",
  "mattina-closing": "Il giro organizzato",
  city: "Siamo arrivati!",
  pranzo: "L’imbarazzo della scelta",
  "pranzo-follow": "Al tavolo",
  "pranzo-problem": "Prova · I menù",
  "pranzo-closing": "Pitone pieno, pitone felice!",
  tramonto: "Ancora una foto",
  "tramonto-follow": "Dobbiamo sbrigarci!",
  "tramonto-problem": "Prova · Lo scatto",
  "tramonto-closing": "Buonanotte",
  ...Object.fromEntries(pageNames.map((id, i) => [id, "Ricordi · " + (i + 1)])),
  ticket: "Il biglietto",
  dinner: "La cena",
  photos: "Le foto",
}
