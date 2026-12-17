import Image from "next/image"
import { Confetti } from "./decorations"
import styles from "./opening.module.css"

export const opening = [
  "gift",
  "tradition",
  "party",
  "worry",
  "promise",
] as const

const art = {
  gift: ["/gift.svg", "Il pacchetto dell’anno scorso"],
  tradition: ["/stickers/camel_gentleman.avif", "Momo"],
  worry: ["/stickers/worried_snake.avif", "Pitoncino preoccupato"],
  promise: ["/stickers/romantic_camel.avif", "Momo romantico"],
}

function Words({ text, delay }: { text: string; delay: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i} style={{ animationDelay: delay + i * 95 + "ms" }}>
      {word}{" "}
    </span>
  ))
}

export function Opening({ scene }: { scene: (typeof opening)[number] }) {
  if (scene === "party")
    return (
      <>
        <Confetti />
        <h1 className={styles.title}>
          <span>Benvenuto in una nuova</span> <strong>MOMOAVVENTURA</strong>{" "}
          <span className={styles.edition}>natalizia</span>
        </h1>
        <Image
          className={styles.party}
          src="/stickers/camel_snake_party.avif"
          alt="Momo e Pythonik festeggiano insieme"
          width={1448}
          height={1086}
          loading="eager"
          unoptimized
          draggable={false}
        />
      </>
    )

  const [src, alt] = art[scene]
  return (
    <div className={styles.scene} data-opening={scene}>
      <div className={styles.art}>
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          loading="eager"
          draggable={false}
        />
        {scene !== "worry" && (
          <>
            <i />
            <i />
            <i />
            <i />
          </>
        )}
      </div>
      {scene === "gift" && (
        <>
          <h1>
            <Words text="Ciau, Pythonik!" delay={220} />
          </h1>
          <p>
            <Words text="Ti ricordi il regalo dell’anno scorso?" delay={780} />
          </p>
        </>
      )}
      {scene === "tradition" && (
        <>
          <h1>
            <Words text="Quest’anno ho pensato…" delay={220} />
          </h1>
          <p>
            <Words text="Sarebbe carino farne una nuova" delay={940} />
            <strong className={styles.tradition}>momotradizione.</strong>
          </p>
        </>
      )}
      {scene === "worry" && (
        <h1>
          <Words text="Pitoncino preoccupato?" delay={350} />
        </h1>
      )}
      {scene === "promise" && (
        <>
          <h1>Non ti preoccupare, słoneczko…</h1>
          <p>
            Ti prometto che sarà carino e ne vale la pena per il regalo finale!
          </p>
          <p>
            Lo so che in questo periodo per te è particolarmente importante
            stare dentro ai tempi. Ti prometto che questa Momoavventura non ti
            ruberà troppo tempo ;D
          </p>
        </>
      )}
    </div>
  )
}
