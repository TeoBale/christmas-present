import { useState } from "react"
import { exampleMenus } from "./problems"
import s from "./trip.module.css"

const dishes = ["", "Carbonara", "Pizza", "Ravioli", "Sushi", "Ramen"]

function Menu({ name, courses }: (typeof exampleMenus)[number]) {
  const [choices, setChoices] = useState<number[]>([])
  const repeated = choices.find((id, i) => id && choices.indexOf(id) !== i)
  const remaining = courses.length - choices.filter(Boolean).length
  return (
    <fieldset className={s.menu}>
      <legend>{name}</legend>
      {courses.map((pair, i) => (
        <div key={i} role="group" aria-label={"Portata " + (i + 1)}>
          {i + 1}.
          {pair.map((id) => {
            const selected = choices[i] === id
            const duplicate =
              selected && choices.indexOf(id) !== choices.lastIndexOf(id)
            return (
              <button
                type="button"
                key={id}
                aria-pressed={selected}
                data-duplicate={duplicate}
                onClick={() => {
                  const next = [...choices]
                  next[i] = selected ? 0 : id
                  setChoices(next)
                }}
              >
                {duplicate ? "×" : selected ? "✓" : id} {dishes[id]}
              </button>
            )
          })}
        </div>
      ))}
      <output aria-live="polite">
        {repeated
          ? dishes[repeated] + " compare più volte!"
          : remaining
            ? "Portate da scegliere · " + remaining
            : "Tutti piatti diversi!"}
      </output>
    </fieldset>
  )
}

export function Tasting() {
  return (
    <>
      <p>
        Prova a comporre i due menù. Tocca un piatto per sceglierlo e toccalo di
        nuovo per toglierlo.
      </p>
      {exampleMenus.map((menu) => (
        <Menu key={menu.name} {...menu} />
      ))}
    </>
  )
}
