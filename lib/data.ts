// lib/data.ts
export type Team = {
  id: string;
  name: string;
  flag: string;
};

export type Group = {
  letter: string;
  teams: Team[];
};

export const groupsData: Group[] = [
  {
    letter: "A",
    teams: [
      { id: "mx", name: "México", flag: "" },
      { id: "za", name: "Sudáfrica", flag: "" },
      { id: "kr", name: "Corea del Sur", flag: "" },
      { id: "cz", name: "República Checa", flag: "" },
    ],
  },
  {
    letter: "B",
    teams: [
      { id: "ca", name: "Canadá", flag: "" },
      { id: "qa", name: "Catar", flag: "" },
      { id: "ch", name: "Suiza", flag: "" },
      { id: "ba", name: "Bosnia y Herzegovina", flag: "" },
    ],
  },
  {
    letter: "C",
    teams: [
      { id: "br", name: "Brasil", flag: "" },
      { id: "ma", name: "Marruecos", flag: "" },
      { id: "ht", name: "Haití", flag: "" },
      { id: "gbsct", name: "Escocia", flag: "" },
    ],
  },
  {
    letter: "D",
    teams: [
      { id: "us", name: "Estados Unidos", flag: "" },
      { id: "py", name: "Paraguay", flag: "" },
      { id: "au", name: "Australia", flag: "" },
      { id: "tr", name: "Turquía", flag: "" },
    ],
  },
  {
    letter: "E",
    teams: [
      { id: "de", name: "Alemania", flag: "" },
      { id: "cw", name: "Curazao", flag: "" },
      { id: "ci", name: "Costa de Marfil", flag: "" },
      { id: "ec", name: "Ecuador", flag: "" },
    ],
  },
  {
    letter: "F",
    teams: [
      { id: "nl", name: "Países Bajos", flag: "" },
      { id: "jp", name: "Japón", flag: "" },
      { id: "tn", name: "Túnez", flag: "" },
      { id: "se", name: "Suecia", flag: "" },
    ],
  },
  {
    letter: "G",
    teams: [
      { id: "be", name: "Bélgica", flag: "" },
      { id: "eg", name: "Egipto", flag: "" },
      { id: "ir", name: "Irán", flag: "" },
      { id: "nz", name: "Nueva Zelanda", flag: "" },
    ],
  },
  {
    letter: "H",
    teams: [
      { id: "es", name: "España", flag: "" },
      { id: "cv", name: "Cabo Verde", flag: "" },
      { id: "sa", name: "Arabia Saudita", flag: "" },
      { id: "uy", name: "Uruguay", flag: "" },
    ],
  },
  {
    letter: "I",
    teams: [
      { id: "fr", name: "Francia", flag: "" },
      { id: "sn", name: "Senegal", flag: "" },
      { id: "no", name: "Noruega", flag: "" },
      { id: "iq", name: "Irak", flag: "" },
    ],
  },
  {
    letter: "J",
    teams: [
      { id: "ar", name: "Argentina", flag: "" },
      { id: "dz", name: "Argelia", flag: "" },
      { id: "at", name: "Austria", flag: "" },
      { id: "jo", name: "Jordania", flag: "" },
    ],
  },
  {
    letter: "K",
    teams: [
      { id: "pt", name: "Portugal", flag: "" },
      { id: "co", name: "Colombia", flag: "" },
      { id: "uz", name: "Uzbekistán", flag: "" },
      { id: "cd", name: "RD Congo", flag: "" },
    ],
  },
  {
    letter: "L",
    teams: [
      { id: "gbeng", name: "Inglaterra", flag: "" },
      { id: "hr", name: "Croacia", flag: "" },
      { id: "pa", name: "Panamá", flag: "" },
      { id: "gh", name: "Ghana", flag: "" },
    ],
  }
];