import { useState } from "react"
import { exampleMenus } from "./problems"
import s from "./trip.module.css"

function Menu({ name, courses }: (typeof exampleMenus)[number]) {
  const [choices, setChoices] = useState<string[]>([])
  const repeated = choices.find(
    (dish, i) => dish && choices.indexOf(dish) !== i
  )
  const remaining = courses.length - choices.filter(Boolean).length
  return (
    <fieldset className={s.menu}>
      <legend>{name}</legend>
      {courses.map((pair, i) => (
        <div key={i} role="group" aria-label={"Portata " + (i + 1)}>
          {i + 1}.
          {pair.map((dish) => {
            const selected = choices[i] === dish
            const duplicate =
              selected && choices.indexOf(dish) !== choices.lastIndexOf(dish)
            return (
              <button
                type="button"
                key={dish}
                aria-pressed={selected}
                data-duplicate={duplicate}
                onClick={() => {
                  const next = [...choices]
                  next[i] = selected ? "" : dish
                  setChoices(next)
                }}
              >
                {duplicate ? "× " : selected ? "✓ " : ""}
                {dish}
              </button>
            )
          })}
        </div>
      ))}
      <output aria-live="polite">
        {repeated
          ? "Piatto ripetuto · " + repeated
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
