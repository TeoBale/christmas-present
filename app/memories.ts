type Memory = {
  place: string
  date: string
  photo: string
  portrait?: boolean
  position?: string
}

// Each group fits one view of the same string of postcards.
export const memories: Memory[][] = [
  [
    {
      place: "Arma di Taggia e Nizza",
      date: "29 novembre 2025",
      photo: "/travels/nizza.avif",
      position: "85% center",
    },
    {
      place: "Venezia",
      date: "28 marzo 2026",
      photo: "/travels/venezia.avif",
      position: "25% center",
    },
    {
      place: "Polonia",
      date: "3 aprile 2026",
      photo: "/travels/polonia.avif",
      portrait: true,
    },
    {
      place: "Arma di Taggia e Mentone",
      date: "26 aprile 2026",
      photo: "/travels/mentone.avif",
    },
  ],
  [
    {
      place: "Bibione",
      date: "luglio 2026",
      photo: "/travels/bibione.avif",
      portrait: true,
    },
    {
      place: "Mare e Vicenza",
      date: "luglio 2026",
      photo: "/travels/mare.avif",
    },
    {
      place: "Lucca",
      date: "luglio 2026",
      photo: "/travels/lucca.avif",
    },
  ],
  [
    {
      place: "Bergamo",
      date: "agosto 2026",
      photo: "/travels/bergamo.avif",
      portrait: true,
      position: "center bottom",
    },
    {
      place: "Mare e Vicenza",
      date: "Halloween 2026",
      photo: "/travels/halloween.avif",
    },
  ],
]

export const albums = [
  {
    title: "Scelte da Momo",
    cover: "/travels/scelte_da_momo.avif",
    size: "1,35 GB",
    url: "https://drive.google.com/file/d/13W8Bnp_Yly3q58P1sz02mG6RDvOPrpOE/view?usp=drive_link",
  },
  {
    title: "Tutte le foto",
    cover: "/travels/tutte.avif",
    size: "9,28 GB",
    url: "https://drive.google.com/file/d/1q0Blk1ZtGiBZ315RRLOi2R9qoTtlC9Fg/view?usp=sharing",
  },
]
