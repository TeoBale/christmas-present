import { Camera, Store, Sunrise, Sunset, Utensils, Sun } from "lucide-react"

export const exampleMenus = [
  {
    name: "DaBepi",
    courses: [
      [1, 2],
      [2, 3],
      [3, 1],
      [1, 4],
    ],
  },
  {
    name: "OsteriaDelPonte",
    courses: [
      [1, 2],
      [2, 3],
      [3, 1],
      [2, 1],
      [4, 5],
    ],
  },
]

export const stops = [
  {
    title: "Ci serve un bel PIANO!",
    file: "mattina",
    closing: {
      sticker: "snake_camel_agree",
      title: "Mi piace un sacco questo piano!",
      story:
        "Fanstastico! Mi piace molto il tuo piano, penso che questa sarà uan fantastica momo avventura :D",
    },
    sticker: "camel",
    story:
      "Dobbiamo scegliere che giro fare e quindi mi serve un tui aiutino a prepare un piano della nostra giornata.",
    intro:
      "Non ti preoccupare, è tutto calcolato, abbiamo tutto il viaggio in treno per decidere il nostro percorso.",
    rules: (
      <>
        <p>
          Io ho già iniziato a segnarmi tutti i posti carini che potremmo vedere,
          mi sono scritto a fianco quanto sembrano interessanti.
          Ora ci manca solo capire quali riusciamo a visitare e in che ordine.
        </p>
        <p>
          Noi scendiamo alla stazione <b>SF</b> alle 08:30. Per le 13:00 vorrei
          essere nelle vie del centro <b>C</b>. Dicono che lì si mangi bene, si
          spenda poco e non sia troppo turistico. Tranquilla, l’ho visto su
          Instagram, mica me l’ha detto Verze.
        </p>
        <p>
          So che sei tentata di guardare già in quale posto andare a mangiare ma
          per ora devi resistere... Deve pur esserci qualcosa di non pianificato,
          altrimenti non sarebbe una vera momo avventura :P
        </p>
        <p>
          Dopo pranzo ripartiamo da <b>C</b> alle 14:00. Alle 18:45 abbiamo il treno di
          ritorno da <b>SF</b>.
        </p>
        <h2>Il giro</h2>
        <p>
          Hai <b>A minuti da SF a C</b> e <b>P minuti da C a SF</b>. Puoi
          arrivare in anticipo e aspettare. I minuti avanzati al mattino non si
          trasferiscono al pomeriggio. Il pranzo è già escluso dai due tempi.
        </p>
        <p>
          Puoi attraversare qualsiasi nodo più volte, anche SF e C. Paghi sempre
          il tempo delle strade. Solo se ti fermi per la visita aggiungi i suoi
          minuti e guadagni i punti del posto,{" "}
          <b>una volta sola in tutta la giornata</b>.
        </p>
        <h2>La mia lista</h2>
        <p>
          <code>N M K A P</code> indica nodi, strade, posti visitabili e i due
          limiti in minuti. I nodi vanno da 0 a N − 1. <b>SF = 0</b> e{" "}
          <b>C = N − 1</b>.
        </p>
        <p>
          Seguono K righe <code>id minuti punti</code> per i posti, tutti
          diversi da SF e C, poi M righe <code>da a minuti</code> per le strade
          a doppio senso.
        </p>
        <p>
          N ≤ 200, M ≤ 2 000, K ≤ 14, A e P ≤ 300. Tempi e punti sono interi
          positivi. Il giro senza visite è sempre possibile.
        </p>
      </>
    ),
    question:
      "Quanti punti possiamo raccogliere al massimo in tutta la giornata?",
    example:
      "5 6 3 12 16\n1 5 12\n2 8 15\n3 6 11\n0 1 3\n1 4 4\n0 2 2\n2 4 6\n0 3 4\n3 4 4",
    explanation: [
      {
        icon: Sunrise,
        label: "SF → 1 → C",
        calculation: "3 + 5 + 4 = 12 min",
        text: (
          <>
            Dalla stazione camminiamo per 3 minuti, ne passiamo 5 al posto 1 e
            in altri 4 siamo in centro. Giusto in tempo per pranzo!{" "}
            <b>+12 punti</b>
          </>
        ),
      },
      {
        icon: Sunset,
        label: "C → 2 → SF",
        calculation: "6 + 8 + 2 = 16 min",
        text: (
          <>
            In 6 minuti arriviamo al posto 2. Ne abbiamo 8 per le foto e 2 per
            tornare al treno. <b>+15 punti</b>
          </>
        ),
      },
    ],
    formula: "12 + 15",
    sample: 27,
  },
  {
    title: "L’imbarazzo della scelta",
    file: "pranzo",
    greeting: "Eccoci!",
    sticker: "snake_slurping_spaghetti",
    story:
      "Vedi quei tavolini in piazzetta? Da quello che leggevo online qui i tavoli sono in comune tra tutti i ristoranti che vedi qui intorno, ci possiamo sedere dove vogliamo e il menu ha un prezzo fisso di 15€ a testa indipendentemente dal ristorante da cui ordiniamo. La cosa bellissima è che tutti i menu sono dei menu degustazione!",
    followUp: {
      title: "Mmmm wow...",
      sticker: "surprised_camel",
      story:
        "I piatti che passano sembra tutti veramente molto buoni, dobbiamo guardare i menu dei vari ristoranti per capire quale ci conviene sceglliere per assaggiare più piatti possibili !",
    },
    closing: {
      sticker: "camel_snake_cuddle",
      title: "Pitone pieno, pitone felice!",
      story:
        "Alla fine è proprio vero, siamo sempre fortunati con il cibo, anche se a dire la verità.. questa volta il nome era un po' una garanzia.",
    },
    intro:
      "Sarebbe bellissimo poter ordinare da due ristoranti diversi ma sul menu c'è scritto che dobbiamo ordinare dallo stesso T.T",
    rules: (
      <>
        <p>
          Ordiniamo da <b>un solo ristorante</b>. Per ogni portata dobbiamo
          scegliere <b>uno dei due piatti</b> proposti. Non possiamo saltare
          portate e lo stesso piatto può comparire più volte nel menù.
        </p>
        <p>
          Vorrei assaggiare ogni volta qualcosa di nuovo. Tra i ristoranti in
          cui possiamo completare il menù <b>senza mai ripetere un piatto</b>,
          scegliamo quello con <b>più portate</b>.
        </p>
        <h2>I menù sul tavolo</h2>
        <p>
          La prima riga contiene il numero di ristoranti <code>R</code>. Per
          ciascuno trovi una riga <code>nome N</code> con il nome del locale e
          il numero di portate. Seguono N righe <code>A B</code>, una per
          portata. A e B sono i codici di due piatti diversi.
        </p>
        <p>
          Nello stesso menù, lo stesso codice indica sempre lo stesso piatto.
          Ogni locale ha un nome unico di sole lettere, senza spazi. C’è un
          unico vincitore. Scrivi il suo <b>nome</b> come compare nel file.
        </p>
        <p>
          1 ≤ R ≤ 1 000. Ogni menù ha almeno una portata. In tutto ci sono al
          massimo 100 000 portate. I codici sono interi da 1 a 100 000.
        </p>
      </>
    ),
    example: [
      exampleMenus.length,
      ...exampleMenus.flatMap(({ name, courses }) => [
        name + " " + courses.length,
        ...courses.map((pair) => pair.join(" ")),
      ]),
    ].join("\n"),
    question: "Allora, amore, da chi ordiniamo?",
    sample: "DaBepi",
    explanation: [
      {
        icon: Utensils,
        label: "Da Bepi",
        calculation: "4 portate",
        text: (
          <>
            Carbonara, pizza, ravioli e sushi. Quattro assaggi, tutti diversi!
          </>
        ),
      },
      {
        icon: Store,
        label: "Osteria del Ponte",
        calculation: "5 portate",
        text: (
          <>
            Ci sono cinque piatti diversi, ma nelle prime quattro portate
            possiamo scegliere solo tra carbonara, pizza e ravioli. Per forza di
            cose dovremmo mangiare qualcosa due volte!
          </>
        ),
      },
    ],
  },
  {
    title: "Ancora una foto",
    file: "tramonto",
    closing: {
      sticker: "camel_snake_cuddle",
      title: "Questa la tengo.",
      story:
        "Hai trovato l’ultimo minuto di luce buona. E io, mentre ti facevo la foto, pensavo già di chiederti di rimanere lì ancora un po’. Mi piace da morire andare in giro con te.",
    },
    sticker: "romantic_camel",
    greeting: "Fermaaa! Ferma così… Che figata! Che bella la luce così!",
    followUp: {
      title: "Dobbiamo sbrigarci!",
      sticker: "worried_camel",
      story: "C’è poco tempo per scattare le ultime foto!",
    },
    story:
      "A volte sono un po’ pesante con tutte le mie foto, ma con questa luce sei bellissima.",
    intro:
      "Mi sono girato un secondo per prendere la macchina fotografica e il punto dove ti avevo chiesto di fermarti è già all’ombra. Giuro che un attimo fa lì c’era il sole!",
    rules: (
      <>
        <p>
          Ho segnato i punti della calle da cui vorrei farti una foto. In alcuni
          lo sfondo è più bello, in altri ci mettiamo meno ad arrivare. E più il
          sole scende, più mi piace la luce. Finché non sparisce dietro un
          palazzo…
        </p>
        <h2>Una questione di luce</h2>
        <p>
          Immagina la calle come una linea, con il sole a sinistra. Scegli{" "}
          <b>un punto p</b> e <b>un minuto intero t tra 0 e 60</b>, estremi
          inclusi. Possiamo aspettare quanto vogliamo, ma al momento dello
          scatto dobbiamo essere pronti e ancora al sole.
        </p>
        <p>
          Un palazzo in posizione x, alto h, fa ombra sul nostro punto se si
          trova alla sua sinistra (<b>x &lt; p</b>) e vale questa condizione
        </p>
        <p>
          <code>60 × h ≥ (p − x) × (61 − t)</code>
        </p>
        <p>
          Basta l’ombra di un solo palazzo per rovinarmi la foto. Anche il bordo
          conta come ombra. Se invece siamo al sole, lo scatto vale{" "}
          <b>valore × (t + 1)</b> punti.
        </p>
        <h2>I miei appunti</h2>
        <p>
          La prima riga <code>N M</code> indica il numero di palazzi e di punti
          per le foto. Seguono N righe <code>x h</code> per i palazzi e M righe{" "}
          <code>p pronto valore</code> per i punti. Le due liste sono ordinate
          per posizione crescente.
        </p>
        <p>
          <b>pronto</b> è il primo minuto in cui posso scattare in quel punto.
          Ho già contato sia la camminata che il tempo che ci metto a sistemare
          la macchina fotografica.
        </p>
        <p>
          N, M ≤ 20 000. Coordinate distinte tra 0 e 2 000 000, altezze e valori
          da 1 a 10 000, pronto tra 0 e 60. Tutti i dati sono interi. Se non
          puoi scattare, rispondi 0.
        </p>
      </>
    ),
    question: "Quanto vale la foto migliore che posso farti?",
    example: "1 2\n0 4\n6 0 8\n10 5 5",
    sample: 185,
    explanation: [
      {
        icon: Sun,
        label: "Posizione 6",
        calculation: "8 × 21 = 168 punti",
        text: (
          <>
            Al minuto 21 l’ombra ci raggiunge. L’ultimo scatto al sole è al{" "}
            <b>minuto 20</b>, quando la luce vale 20 + 1.
          </>
        ),
      },
      {
        icon: Camera,
        label: "Posizione 10",
        calculation: "5 × 37 = 185 punti",
        text: (
          <>
            Qui riesco a fotografarti fino al <b>minuto 36</b>. Prova a spostare
            il cursore su 37 e guarda dove arriva l’ombra!
          </>
        ),
      },
    ],
    formula: "max(168, 185)",
  },
]
