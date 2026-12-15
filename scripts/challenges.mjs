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

const budget = 3200,
  day = 5
const menu = []
let lunch = { answer: 0 }
seed = 20261225
for (let r = 1; r <= 25; r++) {
  const dishes = Array.from({ length: r === 1 ? 40000 : 2500 }, (_, i) => [
    r,
    i + 1,
    650 + roll(2200),
    100 + roll(9000),
  ])
  menu.push(...dishes)
  dishes.sort((a, b) => a[2] - b[2])
  let count = 0,
    top = 0
  const favorites = []
  for (let i = 0; i < dishes.length; i++) {
    if (dishes[i][3] > dishes[top][3]) top = i
    favorites.push(dishes[top])
  }
  const candidates = []
  for (let i = 1; i < dishes.length; i++) {
    const a = dishes[i]
    // Upper bound among cheaper dishes, excluding this dish.
    let lo = 0,
      hi = i
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (dishes[mid][2] + a[2] <= budget) lo = mid + 1
      else hi = mid
    }
    count += lo
    if (lo) candidates.push([a, favorites[lo - 1]])
  }
  if (count % 7 !== day) continue
  for (const [a, b] of candidates) {
    const answer = a[3] + b[3]
    if (answer > lunch.answer)
      lunch = { answer, restaurant: r, plates: [a[1], b[1]], cost: a[2] + b[2] }
  }
}
if (!lunch.answer) throw Error("No open restaurant")
save("pranzo", [[menu.length, budget, day], ...menu])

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
