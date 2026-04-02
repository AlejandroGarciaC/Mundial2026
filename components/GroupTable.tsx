// components/GroupTable.tsx
"use client";

import { Team } from "@/lib/data";
import { useTournamentStore } from "@/store/useTournamentStore";

interface GroupTableProps {
  teams: Team[];
}

export default function GroupTable({ teams }: GroupTableProps) {
  const { scores } = useTournamentStore();

  const standings = teams.map((team) => {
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

    const dg = gf - gc;
    return { ...team, pj, pg, pe, pp, gf, gc, dg, pts };
  });

  standings.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.dg !== a.dg) return b.dg - a.dg;
    return b.gf - a.gf;
  });

  return (
    <div className="overflow-x-auto mb-4 border border-gray-200 rounded-lg shadow-sm">
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="bg-gray-100 text-gray-700 font-bold text-xs uppercase">
          <tr>
            <th className="px-3 py-2">Selección</th>
            <th className="px-1 py-2 text-center" title="Partidos Jugados">PJ</th>
            <th className="px-1 py-2 text-center" title="Diferencia de Goles">DG</th>
            <th className="px-2 py-2 text-center text-red-600">Pts</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((team, index) => (
            <tr 
              key={team.id} 
              className={`border-b border-gray-100 last:border-0 ${index < 2 ? 'bg-green-50' : 'bg-white'}`}
            >
              <td className="px-3 py-2 font-medium text-gray-800 flex items-center gap-2">
                <img 
                  src={`https://flagcdn.com/w20/${team.id.toLowerCase()}.png`} 
                  alt={team.name}
                  className="w-6 h-auto shadow-sm rounded-sm"
                />
                <span className="truncate w-24" title={team.name}>{team.name}</span>
              </td>
              <td className="px-1 py-2 text-center font-mono">{team.pj}</td>
              <td className="px-1 py-2 text-center font-mono">{team.dg > 0 ? `+${team.dg}` : team.dg}</td>
              <td className="px-2 py-2 text-center font-bold text-red-600 text-base">{team.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}