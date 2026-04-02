// components/BestThirds.tsx
"use client";

import { groupsData } from "@/lib/data";
import { useTournamentStore } from "@/store/useTournamentStore";

export default function BestThirds() {
  const { scores } = useTournamentStore();

  const thirds = groupsData.map((group) => {
    const standings = group.teams.map((team) => {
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

      return { ...team, pj, pts, dg: gf - gc, gf, groupLetter: group.letter };
    });

    standings.sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.dg !== a.dg) return b.dg - a.dg;
      return b.gf - a.gf;
    });

    return standings[2]; 
  });

  thirds.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.dg !== a.dg) return b.dg - a.dg;
    return b.gf - a.gf;
  });

  return (
    <div className="mt-12 bg-white rounded-xl shadow-sm border-t-8 border-t-blue-600 p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Tabla de Mejores Terceros</h2>
      <p className="text-gray-500 mb-6">Solo los 8 mejores terceros lugares avanzan a Dieciseisavos de Final.</p>

      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-sm text-left text-gray-600">
          <thead className="bg-gray-100 text-gray-700 font-bold text-xs uppercase">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Selección</th>
              <th className="px-4 py-3 text-center">Grupo</th>
              <th className="px-2 py-3 text-center">PJ</th>
              <th className="px-2 py-3 text-center">DG</th>
              <th className="px-4 py-3 text-center text-blue-600">Pts</th>
            </tr>
          </thead>
          <tbody>
            {thirds.map((team, index) => {
              const isQualified = index < 8; 
              return (
                <tr 
                  key={team.id} 
                  className={`border-b border-gray-100 last:border-0 ${
                    isQualified ? 'bg-blue-50' : 'bg-red-50 opacity-75'
                  }`}
                >
                  <td className="px-4 py-3 font-bold">{index + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800 flex items-center gap-3">
                    <img 
                      src={`https://flagcdn.com/w40/${team.id.toLowerCase()}.png`} 
                      alt={team.name}
                      className="w-7 h-auto shadow-sm rounded-sm"
                    />
                    {team.name}
                  </td>
                  <td className="px-4 py-3 text-center font-bold text-gray-500">{team.groupLetter}</td>
                  <td className="px-2 py-3 text-center font-mono">{team.pj}</td>
                  <td className="px-2 py-3 text-center font-mono">{team.dg > 0 ? `+${team.dg}` : team.dg}</td>
                  <td className="px-4 py-3 text-center font-bold text-blue-600 text-lg">{team.pts}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}