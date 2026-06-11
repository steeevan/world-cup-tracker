import type { Team } from "./types";

// ============================================================
// Static reference data: teams, the day's fixtures, player-name
// pools for generated event credits.
// ============================================================

export const TEAMS: Record<string, Team> = {
  BRA: { id: "BRA", name: "Brazil", code: "BRA", flag: "🇧🇷", color: "#fcdf2c" },
  ARG: { id: "ARG", name: "Argentina", code: "ARG", flag: "🇦🇷", color: "#6cb4e4" },
  FRA: { id: "FRA", name: "France", code: "FRA", flag: "🇫🇷", color: "#2b4c9b" },
  ENG: { id: "ENG", name: "England", code: "ENG", flag: "🏴", color: "#e6e6e6" },
  ESP: { id: "ESP", name: "Spain", code: "ESP", flag: "🇪🇸", color: "#d4202a" },
  GER: { id: "GER", name: "Germany", code: "GER", flag: "🇩🇪", color: "#cfcfcf" },
  POR: { id: "POR", name: "Portugal", code: "POR", flag: "🇵🇹", color: "#1f7a4d" },
  NED: { id: "NED", name: "Netherlands", code: "NED", flag: "🇳🇱", color: "#f36c21" },
  CRO: { id: "CRO", name: "Croatia", code: "CRO", flag: "🇭🇷", color: "#d12d36" },
  BEL: { id: "BEL", name: "Belgium", code: "BEL", flag: "🇧🇪", color: "#e4b40c" },
  URU: { id: "URU", name: "Uruguay", code: "URU", flag: "🇺🇾", color: "#5aa9e6" },
  MAR: { id: "MAR", name: "Morocco", code: "MAR", flag: "🇲🇦", color: "#c1272d" },
  JPN: { id: "JPN", name: "Japan", code: "JPN", flag: "🇯🇵", color: "#bc002d" },
  USA: { id: "USA", name: "USA", code: "USA", flag: "🇺🇸", color: "#3c3b6e" },
  SEN: { id: "SEN", name: "Senegal", code: "SEN", flag: "🇸🇳", color: "#0d8a3f" },
  MEX: { id: "MEX", name: "Mexico", code: "MEX", flag: "🇲🇽", color: "#1a7a3c" },
};

export interface FixtureDef {
  home: string;
  away: string;
  stage: string;
  venue: string;
  /** sim-minutes after matchday start that this game kicks off (can be negative
   *  so some games begin already in progress) */
  kickoffOffset: number;
}

// Staggered kickoffs so the grid always shows a believable mix of
// first-half / halftime / second-half / full-time at any moment.
export const FIXTURES: FixtureDef[] = [
  { home: "BRA", away: "POR", stage: "Round of 16", venue: "Lusail Stadium", kickoffOffset: -38 },
  { home: "ARG", away: "NED", stage: "Round of 16", venue: "Estádio Maracanã", kickoffOffset: -52 },
  { home: "FRA", away: "MAR", stage: "Round of 16", venue: "MetLife Stadium", kickoffOffset: -20 },
  { home: "ENG", away: "SEN", stage: "Round of 16", venue: "SoFi Stadium", kickoffOffset: -5 },
  { home: "ESP", away: "CRO", stage: "Round of 16", venue: "Azteca Stadium", kickoffOffset: 0 },
  { home: "GER", away: "JPN", stage: "Round of 16", venue: "Allianz Arena", kickoffOffset: 8 },
  { home: "BEL", away: "USA", stage: "Round of 16", venue: "Wembley Stadium", kickoffOffset: 22 },
  { home: "URU", away: "MEX", stage: "Round of 16", venue: "Camp Nou", kickoffOffset: 40 },
];

// Generic surname pools per team for plausible scorer/booking credits.
export const PLAYER_NAMES: Record<string, string[]> = {
  BRA: ["Silva", "Souza", "Rodrigues", "Vinícius", "Antony", "Pereira"],
  ARG: ["Martínez", "Álvarez", "Fernández", "De Paul", "Mac Allister", "Romero"],
  FRA: ["Mbappé", "Griezmann", "Dembélé", "Tchouaméni", "Saliba", "Koundé"],
  ENG: ["Kane", "Bellingham", "Foden", "Saka", "Rice", "Stones"],
  ESP: ["Morata", "Pedri", "Gavi", "Olmo", "Williams", "Rodri"],
  GER: ["Havertz", "Musiala", "Wirtz", "Gündoğan", "Kimmich", "Rüdiger"],
  POR: ["Ronaldo", "Fernandes", "Leão", "Félix", "Silva", "Dias"],
  NED: ["Depay", "Gakpo", "Simons", "De Jong", "Van Dijk", "Frimpong"],
  CRO: ["Modrić", "Kramarić", "Perišić", "Brozović", "Gvardiol", "Sučić"],
  BEL: ["Lukaku", "De Bruyne", "Doku", "Trossard", "Tielemans", "Carrasco"],
  URU: ["Núñez", "Valverde", "Pellistri", "Araújo", "Bentancur", "Olivera"],
  MAR: ["Ziyech", "En-Nesyri", "Amrabat", "Hakimi", "Ounahi", "Mazraoui"],
  JPN: ["Mitoma", "Kubo", "Doan", "Endo", "Tomiyasu", "Itakura"],
  USA: ["Pulisic", "Weah", "Reyna", "Adams", "McKennie", "Robinson"],
  SEN: ["Sarr", "Dia", "Mané", "Gueye", "Koulibaly", "Jackson"],
  MEX: ["Jiménez", "Lozano", "Álvarez", "Antuna", "Vega", "Sánchez"],
};
