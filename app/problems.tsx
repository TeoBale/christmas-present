export const stops = [
  {
    time: "08:30",
    title: "Ci serve un bel piano!",
    file: "mattina",
    closing: {
      sticker: "snake_camel_agree",
      title: "Mi piace un sacco questo piano!",
      story:
        "Grazie, slonedzko! Faccio sempre una fatica tremenda a decidere cosa fare, ma con te no :3 Ti ho promesso che non ti avrei rubato troppo tempo, quindi faccio ancora giusto un paio di foto e poi andiamo a mangiare!",
    },
    sticker: "worried_camel",
    story:
      "Come in ogni Momoavventura che si rispetti, io ho una gran voglia di fare qualcosa e tu mi aiuti a preparare un bel piano! Tranquilla, abbiamo tutto il viaggio in treno per decidere che giro fare.",
    intro:
      "Lo so che in questo periodo per te è particolarmente importante stare dentro ai tempi. Ti prometto che questa Momoavventura non ti ruberà troppo tempo ;)",
    rules: (
      <>
        <p>
          Ho iniziato a segnarmi tutti i posti carini che potremmo vedere, con
          scritto a fianco quanto sono carini. Ora mi manca solo capire quali
          riusciamo a visitare e in che ordine.
        </p>
        <p>
          Scendiamo alla stazione <b>SF</b> alle 08:30. Per le 13:00 vorrei
          essere nelle vie del centro <b>C</b>. Dicono che lì si mangi bene, si
          spenda poco e non sia troppo turistico. Tranquilla, l’ho visto su
          Instagram, mica me l’ha detto Verze.
        </p>
        <p>
          Dopo pranzo ripartiamo da C alle 14:00. Alle 18:45 abbiamo il treno di
          ritorno da SF. Mi raccomando, a quello ci tengo parecchio.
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
    explanation:
      "Qui abbiamo solo 12 minuti prima di pranzo e 16 dopo. All’andata facciamo SF → 1 → C in 3 + 5 + 4 = 12 minuti. Al ritorno C → 2 → SF in 6 + 8 + 2 = 16. Le visite valgono 12 + 15 punti.",
    sample: 27,
  },
  {
    time: "13:00",
    title: "Dove mangiamo?",
    file: "pranzo",
    closing: {
      sticker: "cheeky_tongue_camel",
      title: "Solo un assaggino…",
      story:
        "Volevo dirti che il mio piatto era buonissimo. Poi ho assaggiato il tuo. Amore, facciamo a metà?",
    },
    sticker: "snake_slurping_spaghetti",
    story:
      "Amore, prendiamo due piatti diversi, vero? Cacchio, sembrano tutti buonissimi… Però lo sai come funziona. Ci sono stati i regali di Natale e Momo è un po’ a corto di soldi.",
    intro:
      "Ho guardato tutti i menù della via e ho dato un voto a ogni piatto. Ora dobbiamo solo scegliere dove mangiare bene senza spendere troppo. Facile, no?",
    rules: (
      <>
        <p>
          Scegliamo un solo ristorante e <b>due piatti diversi</b>, uno a testa,
          così li assaggiamo entrambi. La somma dei prezzi non deve superare il
          nostro budget B. Vorrei massimizzare la somma dei voti.
        </p>
        <p>
          Nell’esempio qui sotto, al primo ristorante con 30 € prendiamo il
          piatto da 14 € e quello da 16 €. Fanno 99 + 98 punti. Direi che
          possiamo sederci!
        </p>
        <h2>Un attimo…</h2>
        <p>
          Cacchio, che cosa stupidissima. Su Google Maps c’è scritto che qui
          ogni ristorante apre solo un giorno a settimana. E per capire se oggi
          è aperto bisogna… guardare il menù?!
        </p>
        <p>
          Per ogni locale conta tutte le coppie di piatti diversi che insieme
          costano <b>al massimo B</b>. Scambiarci i piatti non crea una nuova
          coppia. Piatti con ID diversi contano separatamente anche se hanno lo
          stesso prezzo.
        </p>
        <p>
          Il resto della divisione del conteggio per 7 è il giorno di apertura.
          Si parte da <b>0 per domenica</b>, poi 1 per lunedì e così via fino a
          6 per sabato. Possiamo mangiare solo nei locali aperti oggi, giorno{" "}
          <b>G</b>.
        </p>
        <h2>I menù</h2>
        <p>
          Prima riga <code>N B G</code>. Seguono N righe{" "}
          <code>ristorante piatto prezzo voto</code>. I prezzi e il budget sono
          in centesimi. L’ID del piatto è unico all’interno del locale.
        </p>
        <p>
          N ≤ 100 000. Budget, prezzi, ID e voti sono interi da 1 a 1 000 000.
          Se non c’è una coppia valida, rispondi 0.
        </p>
      </>
    ),
    example:
      "7 3000 5\n1 1 1400 99\n1 2 1600 98\n1 3 1200 75\n2 1 1500 93\n2 2 1400 92\n2 3 1600 80\n2 4 1200 70",
    question: "Qual è la somma massima dei voti che possiamo ottenere oggi?",
    sample: 185,
    explanation:
      "È venerdì e abbiamo 30 €. Al primo ristorante tutte e 3 le coppie rientrano nel budget. Peccato che apra il mercoledì! Al secondo vanno bene 5 coppie su 6, tutte tranne quella con i piatti 1 e 3. È aperto e con i piatti 1 e 2 spendiamo 29 € per 93 + 92 punti.",
  },
  {
    time: "17:30",
    title: "Ancora una foto",
    file: "tramonto",
    closing: {
      sticker: "camel_snake_cuddle",
      title: "Questa la tengo.",
      story:
        "Hai trovato l’ultimo minuto di luce buona. E io, mentre ti facevo la foto, pensavo già di chiederti di rimanere lì ancora un po’. Mi piace da morire andare in giro con te.",
    },
    sticker: "romantic_camel",
    story:
      "A Venezia, a marzo, continuavo a dirti «ancora una foto». È che con quella luce sul canale eri così bella che appena abbassavo la macchina fotografica mi veniva voglia di scattarne un’altra.",
    intro:
      "Il sole scende e le ombre dei palazzi si allungano. Più aspetto, più bella diventa la luce. Se aspetto troppo, però, finiamo all’ombra.",
    rules: (
      <>
        <p>
          Il sole è a sinistra. Scegli <b>un punto</b> e un minuto intero{" "}
          <b>t da 0 a 60</b> inclusi. Al minuto t un palazzo in x, alto h, fa
          ombra sul punto p alla sua destra se
        </p>
        <p>
          <code>60 × h ≥ (p − x) × (61 − t)</code>
        </p>
        <p>
          Anche il bordo è in ombra. Per scattare, nessun palazzo a sinistra
          deve coprire p. Puoi aspettare dopo l’arrivo. Lo scatto vale{" "}
          <b>valore × (t + 1)</b>.
        </p>
        <p>
          Prima riga <code>N M</code>. Seguono N palazzi <code>x h</code>, poi M
          punti <code>p pronto valore</code>. “pronto” è il primo minuto in cui
          puoi scattare, viaggio e preparazione inclusi. Ogni lista è ordinata
          per posizione crescente.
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
    explanation:
      "A 6 l’ultimo minuto utile è 20, per 168 punti. A 10 puoi aspettare fino al minuto 36. Al minuto 37 l’ombra arriva esattamente a 10.",
  },
]
