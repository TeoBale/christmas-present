// Run with bun scripts/challenges.mjs to rebuild the input files and server key.
import { writeFileSync } from "node:fs"
let seed = 25122026
function roll(n) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return Math.floor((seed / 2 ** 32) * n)
}
function save(name, lines) {
  writeFileSync(
    "public/inputs/" + name + ".txt",
    lines.map((r) => r.join(" ")).join("\n") + "\n"
  )
}

const n = 110,
  k = 14,
  morning = 270,
  afternoon = 285
const roads = []
const distances = Array.from({ length: n }, (_, i) =>
  Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))
)
for (let i = 0; i < n; i++)
  for (let j = i + 1; j < n; j++) {
    if (j !== i + 1 && roll(100) >= 4) continue
    const time = 4 + roll(27)
    roads.push([i, j, time])
    distances[i][j] = distances[j][i] = time
  }
const visits = Array.from({ length: k }, (_, i) => [
  i + 1,
  20 + roll(41),
  20 + roll(81),
])
save("mattina", [[n, roads.length, k, morning, afternoon], ...visits, ...roads])
for (let via = 0; via < n; via++)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      distances[i][j] = Math.min(
        distances[i][j],
        distances[i][via] + distances[via][j]
      )
// A route SF -> C is also a valid afternoon route in reverse.
// For each set of visits, keep the fastest way to finish at each node.
const size = 1 << k
const paths = Array.from({ length: size }, () => new Map())
paths[0].set(0, { time: 0, previous: -1 })
const legs = []
for (let mask = 0; mask < size; mask++) {
  let finish = Infinity,
    end = 0,
    score = 0
  for (const [id, , value] of visits) if (mask & (1 << (id - 1))) score += value
  for (const [node, { time }] of paths[mask]) {
    const arrival = time + distances[node][n - 1]
    if (arrival < finish) {
      finish = arrival
      end = node
    }
    for (const [id, minutes] of visits) {
      const next = mask | (1 << (id - 1))
      if (next === mask) continue
      const cost = time + distances[node][id] + minutes
      if (cost + distances[id][n - 1] > Math.max(morning, afternoon)) continue
      if (cost < (paths[next].get(id)?.time ?? Infinity)) {
        paths[next].set(id, { time: cost, previous: node })
      }
    }
  }
  legs.push({ finish, end, score })
}
function route(mask) {
  const stops = ["C"]
  let node = legs[mask].end
  while (node) {
    stops.push(node)
    const previous = paths[mask].get(node).previous
    mask ^= 1 << (node - 1)
    node = previous
  }
  return [...stops, "SF"]
}
let best = { answer: -1 }
for (let am = 0; am < size; am++) {
  if (legs[am].finish > morning) continue
  const rest = (size - 1) ^ am
  for (let pm = rest; ; pm = (pm - 1) & rest) {
    const answer = legs[am].score + legs[pm].score
    if (legs[pm].finish <= afternoon && answer > best.answer) {
      best = { answer, route: [...route(am).reverse(), ...route(pm).slice(1)] }
    }
    if (!pm) break
  }
}

const owners = `Ada Aldo Amos Anita Anna Argo Artu Bea Bepi Berto
Bice Bobo Bruno Carlo Ciro Cleo Cora Dado Dani Dino
Dora Edo Elio Emma Enzo Eva Fede Filo Gigi Gino
Gio Giorgio Iris Italo Ivan Lara Leo Lia Lino Lisa
Lola Luca Lulu Luna Mara Mario Marta Max Mia Milo
Mimi Mina Miri Remo Misu Momo Nadia Nello Nico Nina
Nino Nora Olga Otto Paco Pia Pino Pippo Poldo Riki
Rino Rita Rocco Rosa Rudy Sara Simo Sole Tato Teo
Tina Tino Tito Tobia Toni Toto Ugo Vale Vera Verze
Vito Zara Zeno Zoe Zorro Nana Rumi Pietro Miki Miro`.split(/\s+/)
const venues =
  `Osteria Trattoria Locanda Bacaro Taverna Hostaria Bottega Cantina Ristoro Terrazza
Pizzeria Enoteca Cucina Caffe Bistrot Friggitoria Tavola Ristorante Corte Giardino`.split(
    /\s+/
  )
const places =
  `DelPonte DelMolo DelPorto DellaLaguna DelFaro DelCanale DelleVele DeiGabbiani DelDoge DellaPiazza
DeiPescatori DellaLuna DelSole DellaRiva DelleBarche DellaCalle DelMercato DelleOnde DelGatto DellaGondola`.split(
    /\s+/
  )
const names = [
  ...owners.map((name) => "Da" + name),
  ...venues.flatMap((venue) => places.map((place) => venue + place)),
]
if (new Set(names.map((name) => name.toLowerCase())).size !== names.length)
  throw Error("Duplicate restaurant names")

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = roll(i + 1)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
}
// Find an assignment by letting earlier courses change their choice.
function canOrder(courses) {
  const assigned = new Map()
  function place(course, seen) {
    for (const dish of course) {
      if (seen.has(dish)) continue
      seen.add(dish)
      if (!assigned.has(dish) || place(assigned.get(dish), seen)) {
        assigned.set(dish, course)
        return true
      }
    }
    return false
  }
  return courses.every((course) => place(course, new Set()))
}

const dishNames = `Carbonara Pizza Ravioli Lasagne Risotto Caponata Polenta
Arancini Parmigiana Ribollita Cacciucco Panzanella Gnocchi Caprese
Tortellini Ossobuco Bruschetta Focaccia Saltimbocca Canederli
Amatriciana Farinata Polpette Frittata Minestrone Pizzoccheri
Piadina Panzerotti Agnolotti FrittoMisto VitelloTonnato
SardeInSaor PastaEFagioli SpaghettiAlleVongole RisiEBisi`.split(/\s+/)
if (new Set(dishNames).size !== dishNames.length)
  throw Error("Duplicate dish names")

seed = 20261225
shuffle(names)
const menus = names.map((name, index) => {
  const count = name === "DaMisu" ? 26 : 8 + roll(25)
  if (count + 1 > dishNames.length) throw Error("Not enough dishes")
  const options = Array.from(
    { length: count + 1 },
    (_, i) => dishNames[(index + i) % dishNames.length]
  )
  // Even the impossible menus have enough distinct dishes overall.
  for (let attempt = 0; attempt < 1000; attempt++) {
    const dishes = [...options]
    while (dishes.length < 2 * count) dishes.push(options[roll(options.length)])
    shuffle(dishes)
    const courses = Array.from({ length: count }, (_, i) =>
      dishes.slice(2 * i, 2 * i + 2)
    )
    if (courses.some(([a, b]) => a === b)) continue
    const possible = canOrder(courses)
    if (count >= 26 && possible !== (name === "DaMisu")) continue
    return { name, courses, possible }
  }
  throw Error("Could not generate menu for " + name)
})
const [winner, runnerUp] = menus
  .filter((menu) => menu.possible)
  .sort((a, b) => b.courses.length - a.courses.length)
if (
  winner.name !== "DaMisu" ||
  winner.courses.length === runnerUp.courses.length
)
  throw Error("Lunch needs one winning restaurant")
const lunch = { answer: winner.name, courses: winner.courses.length }
save("pranzo", [
  [menus.length],
  ...menus.flatMap(({ name, courses }) => [[name, courses.length], ...courses]),
])

// Keep the sunset input independent of the two preceding stops.
seed = 2269707962
const buildings = [],
  spots = []
let x = 0
for (let i = 0; i < 18000; i++) {
  x += 1 + roll(70)
  buildings.push([x, 3 + roll(68)])
  x += 1 + roll(100)
  spots.push([x, 5 + roll(50), 100 + roll(9901)])
}
save("tramonto", [[buildings.length, spots.length], ...buildings, ...spots])
let sunset = { answer: 0 }
for (let t = 0; t <= 60; t++) {
  let edge = -Infinity,
    i = 0
  const slope = 61 - t
  for (const [pos, ready, value] of spots) {
    while (i < buildings.length && buildings[i][0] < pos) {
      const [left, height] = buildings[i++]
      edge = Math.max(edge, left * slope + height * 60)
    }
    const answer = value * (t + 1)
    if (ready <= t && pos * slope > edge && answer > sunset.answer)
      sunset = { answer, pos, t }
  }
}
writeFileSync(
  "app/api/check/solutions.json",
  JSON.stringify([best, lunch, sunset], null, 2) + "\n"
)
