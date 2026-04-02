// components/KnockoutStage.tsx
"use client";

import { useTournamentStore } from "@/store/useTournamentStore";
import { getBracket } from "@/lib/logic";
import MatchInput from "./MatchInput";

// Sub-componente para dibujar cada columna (Dieciseisavos, Octavos, etc.)
const MatchColumn = ({ matches }: { matches: any[] }) => (
  <div className="flex flex-col justify-around min-w-[280px] px-2 space-y-4">
    {matches.map(m => (
      <div key={m.id} className="relative">
        {m.label && (
          <span className="absolute -top-3 left-2 bg-green-600 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow z-10">
            {m.label}
          </span>
        )}
        <MatchInput homeTeam={m.home} awayTeam={m.away} matchId={m.id} />
      </div>
    ))}
  </div>
);

export default function KnockoutStage() {
  const { scores } = useTournamentStore();
  const bracket = getBracket(scores);

  return (
    <div className="mt-16 bg-white rounded-2xl shadow-lg border-t-8 border-t-green-600 p-6 w-full mx-auto overflow-hidden">
      
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black text-gray-800 uppercase tracking-tight">Fase Final</h2>
        <p className="text-gray-500 mt-2 font-medium">Llave del torneo hacia el Campeonato</p>
      </div>

      {/* Contenedor escrolleable hacia los lados */}
      <div className="overflow-x-auto pb-8 scrollbar-hide">
        <div className="flex justify-center min-w-max gap-4">
          
          {/* LADO IZQUIERDO */}
          <MatchColumn matches={bracket.r32.left} />
          <MatchColumn matches={bracket.r16.left} />
          <MatchColumn matches={bracket.qf.left} />
          <MatchColumn matches={bracket.sf.left} />

          {/* LA GRAN FINAL EN EL CENTRO */}
          <div className="flex flex-col justify-center min-w-[320px] px-4 mx-4 bg-gradient-to-b from-yellow-50 to-amber-100 rounded-xl border border-yellow-300 shadow-inner py-8">
            <h3 className="text-center text-xl font-black text-amber-600 uppercase mb-4 tracking-widest">
              🏆 La Gran Final 🏆
            </h3>
            
            <MatchInput homeTeam={bracket.final[0].home} awayTeam={bracket.final[0].away} matchId={bracket.final[0].id} />
            
            {/* Espacio reservado para celebrar al campeón */}
            <div className="mt-8 h-32 flex flex-col items-center justify-center">
              {bracket.champion ? (
                <div className="text-center animate-bounce">
                  <span className="text-sm font-bold text-yellow-600 uppercase block mb-2">Campeón del Mundo</span>
                  <img src={`https://flagcdn.com/w80/${bracket.champion.id.toLowerCase()}.png`} alt="Campeón" className="mx-auto shadow-lg rounded-md mb-2"/>
                  <span className="text-2xl font-black text-gray-800 uppercase">{bracket.champion.name}</span>
                </div>
              ) : (
                <span className="text-gray-400 font-medium text-sm italic">Esperando al monarca...</span>
              )}
            </div>
          </div>

          {/* LADO DERECHO */}
          <MatchColumn matches={bracket.sf.right} />
          <MatchColumn matches={bracket.qf.right} />
          <MatchColumn matches={bracket.r16.right} />
          <MatchColumn matches={bracket.r32.right} />

        </div>
      </div>
      
    </div>
  );
}