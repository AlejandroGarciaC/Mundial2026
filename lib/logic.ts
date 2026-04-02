// lib/logic.ts
import { groupsData, Team } from "./data";

export type TeamStats = Team & {
  pj: number; pg: number; pe: number; pp: number;
  gf: number; gc: number; dg: number; pts: number;
  groupLetter: string;
};

// Función para determinar quién avanza a la siguiente ronda
function getWinner(matchId: string, home: Team | null, away: Team | null, scores: Record<string, {home: number; away: number}>): Team | null {
  if (!home || !away) return null;
  const score = scores[matchId];
  if (!score) return null;
  if (score.home > score.away) return home;
  if (score.away > score.home) return away;
  return null;
}

export function getBracket(scores: Record<string, {home: number; away: number}>) {
  // 1. Extraer posiciones de grupos
  const allGroups = groupsData.map(group => {
    const standings: TeamStats[] = group.teams.map(team => {
      let pj = 0, pg = 0, pe = 0, pp = 0, gf = 0, gc = 0, pts = 0;
      Object.entries(scores).forEach(([matchId, score]) => {
        const [homeId, awayId] = matchId.split("_");
        if (homeId === team.id || awayId === team.id) {
          const isHome = homeId === team.id;
          const teamGoles = isHome ? score.home : score.away;
          const rivalGoles = isHome ? score.away : score.home;
          pj++; gf += teamGoles; gc += rivalGoles;
          if (teamGoles > rivalGoles) { pg++; pts += 3; }
          else if (teamGoles === rivalGoles) { pe++; pts += 1; }
          else { pp++; }
        }
      });
      return { ...team, pj, pg, pe, pp, gf, gc, dg: gf - gc, pts, groupLetter: group.letter };
    });
    standings.sort((a, b) => (b.pts - a.pts) || (b.dg - a.dg) || (b.gf - a.gf));
    return standings;
  });

  const firsts = allGroups.map(g => g[0]);
  const seconds = allGroups.map(g => g[1]);
  const thirds = allGroups.map(g => g[2]);
  
  // Extraemos a los 8 mejores terceros
  thirds.sort((a, b) => (b.pts - a.pts) || (b.dg - a.dg) || (b.gf - a.gf));
  const bestThirds = thirds.slice(0, 8);

  // --- REGLAS OFICIALES FIFA 2026 (Partidos 73 a 104) ---

  // 2. Partidos Fijos según reglamento (1ros vs 2dos y 2dos vs 2dos)
  const fixedMatches = [
    { id: "R32-73", home: seconds[0], away: seconds[1], label: "2A vs 2B" },
    { id: "R32-75", home: firsts[5], away: seconds[2], label: "1F vs 2C" },
    { id: "R32-76", home: firsts[2], away: seconds[5], label: "1C vs 2F" },
    { id: "R32-78", home: seconds[4], away: seconds[8], label: "2E vs 2I" },
    { id: "R32-83", home: seconds[10], away: seconds[11], label: "2K vs 2L" },
    { id: "R32-84", home: firsts[7], away: seconds[9], label: "1H vs 2J" },
    { id: "R32-86", home: firsts[9], away: seconds[7], label: "1J vs 2H" },
    { id: "R32-88", home: seconds[3], away: seconds[6], label: "2D vs 2G" },
  ];

  // 3. Partidos Dinámicos (1ros vs Mejores 3ros)
  const winnersForThirds = [
    { winner: firsts[4], label: "1E vs 3ro", id: "R32-74" },
    { winner: firsts[8], label: "1I vs 3ro", id: "R32-77" },
    { winner: firsts[0], label: "1A vs 3ro", id: "R32-79" },
    { winner: firsts[11], label: "1L vs 3ro", id: "R32-80" },
    { winner: firsts[3], label: "1D vs 3ro", id: "R32-81" },
    { winner: firsts[6], label: "1G vs 3ro", id: "R32-82" },
    { winner: firsts[1], label: "1B vs 3ro", id: "R32-85" },
    { winner: firsts[10], label: "1K vs 3ro", id: "R32-87" },
  ];

  // Algoritmo de Backtracking para asignar los 3ros lugares esquivando a equipos de su propio grupo
  let assignedThirds: TeamStats[] = new Array(8).fill(null);
  const usedThirds = new Set<string>();

  const assignThirds = (index: number): boolean => {
    if (index === 8) return true; // Caso base: Todos asignados
    for (const third of bestThirds) {
      // Regla vital: No repetir equipo y no jugar contra el líder de tu propio grupo
      if (third && !usedThirds.has(third.id) && third.groupLetter !== winnersForThirds[index].winner.groupLetter) {
        assignedThirds[index] = third;
        usedThirds.add(third.id);
        
        if (assignThirds(index + 1)) return true;
        
        // Si la rama no funciona, deshacemos y probamos con el siguiente (Backtracking)
        usedThirds.delete(third.id);
        assignedThirds[index] = null as any;
      }
    }
    return false;
  };
  assignThirds(0);

  const dynamicMatches = winnersForThirds.map((w, i) => ({
    id: w.id,
    home: w.winner,
    away: assignedThirds[i],
    label: w.label
  }));

  const allR32Matches = [...fixedMatches, ...dynamicMatches];
  
  // Función auxiliar para buscar partidos y dibujarlos en el orden oficial de la FIFA
  const getMatch = (num: string) => allR32Matches.find(m => m.id === `R32-${num}`)!;

  // 4. DIECISEISAVOS (Divididos Izquierda y Derecha para el componente visual)
  const r32 = {
    left: [
      getMatch("73"), getMatch("75"), getMatch("74"), getMatch("78"),
      getMatch("76"), getMatch("77"), getMatch("79"), getMatch("80")
    ],
    right: [
      getMatch("83"), getMatch("81"), getMatch("82"), getMatch("84"),
      getMatch("86"), getMatch("85"), getMatch("88"), getMatch("87")
    ]
  };

  // 5. OCTAVOS
  const r16 = {
    left: [
      { id: "R16-89", home: getWinner(r32.left[0].id, r32.left[0].home, r32.left[0].away, scores), away: getWinner(r32.left[1].id, r32.left[1].home, r32.left[1].away, scores), label: "W73 vs W75" },
      { id: "R16-90", home: getWinner(r32.left[2].id, r32.left[2].home, r32.left[2].away, scores), away: getWinner(r32.left[3].id, r32.left[3].home, r32.left[3].away, scores), label: "W74 vs W78" },
      { id: "R16-91", home: getWinner(r32.left[4].id, r32.left[4].home, r32.left[4].away, scores), away: getWinner(r32.left[5].id, r32.left[5].home, r32.left[5].away, scores), label: "W76 vs W77" },
      { id: "R16-92", home: getWinner(r32.left[6].id, r32.left[6].home, r32.left[6].away, scores), away: getWinner(r32.left[7].id, r32.left[7].home, r32.left[7].away, scores), label: "W79 vs W80" },
    ],
    right: [
      { id: "R16-93", home: getWinner(r32.right[0].id, r32.right[0].home, r32.right[0].away, scores), away: getWinner(r32.right[1].id, r32.right[1].home, r32.right[1].away, scores), label: "W83 vs W81" },
      { id: "R16-94", home: getWinner(r32.right[2].id, r32.right[2].home, r32.right[2].away, scores), away: getWinner(r32.right[3].id, r32.right[3].home, r32.right[3].away, scores), label: "W82 vs W84" },
      { id: "R16-95", home: getWinner(r32.right[4].id, r32.right[4].home, r32.right[4].away, scores), away: getWinner(r32.right[5].id, r32.right[5].home, r32.right[5].away, scores), label: "W86 vs W85" },
      { id: "R16-96", home: getWinner(r32.right[6].id, r32.right[6].home, r32.right[6].away, scores), away: getWinner(r32.right[7].id, r32.right[7].home, r32.right[7].away, scores), label: "W88 vs W87" },
    ]
  };

  // 6. CUARTOS
  const qf = {
    left: [
      { id: "QF-97", home: getWinner(r16.left[0].id, r16.left[0].home, r16.left[0].away, scores), away: getWinner(r16.left[1].id, r16.left[1].home, r16.left[1].away, scores), label: "Cuartos 1" },
      { id: "QF-98", home: getWinner(r16.left[2].id, r16.left[2].home, r16.left[2].away, scores), away: getWinner(r16.left[3].id, r16.left[3].home, r16.left[3].away, scores), label: "Cuartos 2" },
    ],
    right: [
      { id: "QF-99", home: getWinner(r16.right[0].id, r16.right[0].home, r16.right[0].away, scores), away: getWinner(r16.right[1].id, r16.right[1].home, r16.right[1].away, scores), label: "Cuartos 3" },
      { id: "QF-100", home: getWinner(r16.right[2].id, r16.right[2].home, r16.right[2].away, scores), away: getWinner(r16.right[3].id, r16.right[3].home, r16.right[3].away, scores), label: "Cuartos 4" },
    ]
  };

  // 7. SEMIFINALES
  const sf = {
    left: [{ id: "SF-101", home: getWinner(qf.left[0].id, qf.left[0].home, qf.left[0].away, scores), away: getWinner(qf.left[1].id, qf.left[1].home, qf.left[1].away, scores), label: "Semifinal 1" }],
    right: [{ id: "SF-102", home: getWinner(qf.right[0].id, qf.right[0].home, qf.right[0].away, scores), away: getWinner(qf.right[1].id, qf.right[1].home, qf.right[1].away, scores), label: "Semifinal 2" }]
  };

  // 8. FINAL
  const final = [
    { id: "F-104", home: getWinner(sf.left[0].id, sf.left[0].home, sf.left[0].away, scores), away: getWinner(sf.right[0].id, sf.right[0].home, sf.right[0].away, scores), label: "Final" }
  ];
  
  const champion = getWinner(final[0].id, final[0].home, final[0].away, scores);

  return { r32, r16, qf, sf, final, champion };
}