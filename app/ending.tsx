import Image from "next/image"
import { Download, Heart } from "lucide-react"
import { useState, type CSSProperties } from "react"
import ticket from "@/assets/ticket.jpg"
import { albums, memories } from "./memories"
import s from "./ending.module.css"

const pageNames = memories.map((_, i) => "memories-" + i)
export const endingScenes = [...pageNames, "ticket", "dinner", "photos"]

function pegPosition(index: number, count: number) {
  const x = 0.5 + (index - (count - 1) / 2) * Math.min(0.33, 0.94 / count)
  // Follow the quadratic curve of the cord.
  return {
    "--x": x * 100 + "vw",
    "--y": 36 + 4 * x * (1 - x) * 8 + "svh",
  } as CSSProperties
}

function PostcardLine({
  cards,
  active,
  initial,
  last,
}: {
  cards: (typeof memories)[number]
  active: boolean
  initial: boolean
  last: boolean
}) {
  const count = cards.length + (last ? 1 : 0)
  return (
    <div
      className={s.line}
      data-count={count}
      data-initial={initial}
      aria-hidden={!active}
      style={pegPosition(count - 1, count)}
    >
      <div className={s.postcards}>
        <svg
          className={s.cord}
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0 Q500 200 1000 0" />
          <path d="M0 0 Q500 200 1000 0" strokeDasharray="3 5" />
        </svg>
        {Array.from({ length: 22 }, (_, i) => (
          <i
            className={s.light}
            aria-hidden="true"
            key={i}
            style={pegPosition(i, 22)}
          />
        ))}
        {cards.map((card, i) => (
          <figure
            key={card.photo}
            data-portrait={card.portrait}
            className={s.card}
            style={{
              ...pegPosition(i, count),
              rotate: [-5, 3, -3, 5][i] + "deg",
              animationDelay: 0.28 + i * 0.15 + "s",
            }}
          >
            <div className={s.print}>
              <Image
                src={card.photo}
                style={{ objectPosition: card.position }}
                alt=""
                fill
                unoptimized
                loading="eager"
                draggable={false}
              />
            </div>
            <figcaption>
              {card.place}
              <span>{card.date}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {last && (
        <div className={s.ticket}>
          <Image
            src={ticket}
            alt="Il biglietto dell’anno scorso"
            loading="eager"
            unoptimized
            draggable={false}
          />
        </div>
      )}
    </div>
  )
}

function Timeline({ scene }: { scene: string }) {
  const focused = scene === "ticket"
  const last = memories.length - 1
  const page = focused ? last : pageNames.indexOf(scene)
  // Only the first visible batch needs to swing into place.
  const [initialPage] = useState(focused ? -1 : page)
  return (
    <section className={s.timeline} data-focused={focused}>
      <div className={s.stars} aria-hidden="true" />
      <header className={s.intro} aria-hidden={focused}>
        <h1>
          <em>Amore,</em> quest’anno con te è volato velocissimo!
        </h1>
        <p>
          Siamo stati molto impegnati, ma siamo comunque riusciti a fare delle
          gite molto carine!
        </p>
      </header>
      <div
        className={s.strip}
        style={{ transform: `translate3d(-${page * 100}%, 0, 0)` }}
      >
        {memories.map((cards, i) => (
          <PostcardLine
            key={pageNames[i]}
            cards={cards}
            active={page === i}
            initial={initialPage === i}
            last={i === last}
          />
        ))}
      </div>
      {focused && (
        <div className={s.invitation}>
          <p>Non hai ancora riscattato il biglietto dell’anno scorso…</p>
          <h1>Direi che è il momento di una nuova avventura insieme!</h1>
          <p>Ne abbiamo bisogno e ce lo meritiamo!</p>
        </div>
      )}
    </section>
  )
}

function Dinner({ revealed }: { revealed: boolean }) {
  return (
    <section className={s.dinner} inert={revealed}>
      <Image
        src="/stickers/camel_gentleman.avif"
        alt="Momo in giacca e cravatta"
        width={1122}
        height={1402}
        unoptimized
        loading="eager"
        draggable={false}
      />
      <h1>Abbiamo un po’ di tempo per pensarci…</h1>
      <p>
        E chissà, magari la nostra <em>cena di Natale</em> potremmo già farla in
        viaggio :)
      </p>
    </section>
  )
}

function Photos({ revealed }: { revealed: boolean }) {
  return (
    <section className={s.photos} inert={!revealed}>
      <h1>
        Comunque, non volevo mica <em>riciclare</em> il regalo dell’anno scorso!
      </h1>
      <p>
        Ho scattato <strong>1.800 foto</strong>! Mi sono messo d’impegno e, un
        ritaglio di tempo alla volta, le ho riguardate tutte e ti ho preparato
        queste…
      </p>
      <div className={s.albums}>
        {albums.map(({ title, url, cover, size }, i) => (
          <a
            key={title}
            className={s.album}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className={s.stack}>
              <div className={s.print}>
                <Image
                  src={cover}
                  alt=""
                  fill
                  unoptimized
                  loading="eager"
                  draggable={false}
                />
              </div>
              <span>
                {title} <Download aria-hidden="true" />
              </span>
              {i === 0 && <Heart className={s.heart} aria-hidden="true" />}
            </div>
            <small>ZIP · {size}</small>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Ending({ scene }: { scene: string }) {
  const revealed = scene === "photos"
  if (scene !== "dinner" && !revealed) return <Timeline scene={scene} />

  // Keep the covers loaded and let Momo leave before the photos come in.
  return (
    <div className={s.gift}>
      <Dinner revealed={revealed} />
      <Photos revealed={revealed} />
    </div>
  )
}
