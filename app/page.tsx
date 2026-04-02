// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { groupsData, Team } from "@/lib/data";
import MatchInput from "@/components/MatchInput";
import GroupTable from "@/components/GroupTable";
import BestThirds from "@/components/BestThirds";
import KnockoutStage from "@/components/KnockoutStage";
import LoadingScreen from "@/components/LoadingScreen";

/**
 * Genera los 6 enfrentamientos oficiales por grupo (todos contra todos)
 */
const getGroupMatches = (teams: Team[]) => [
  [teams[0], teams[1]], [teams[2], teams[3]], [teams[0], teams[2]],
  [teams[1], teams[3]], [teams[0], teams[3]], [teams[1], teams[2]],
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Efecto de carga inicial (Splash Screen)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <main className="min-h-screen p-4 md:p-12 font-sans animate-fadeIn relative overflow-x-hidden">
      
      {/* Decoración de fondo: Círculos desenfocados (Blur) */}
      <div className="fixed top-[-5%] left-[-5%] w-[50%] h-[50%] bg-green-200/20 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-5%] right-[-5%] w-[50%] h-[50%] bg-blue-200/20 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="fixed top-[30%] right-[10%] w-[30%] h-[30%] bg-red-200/10 rounded-full blur-[80px] pointer-events-none -z-10"></div>

      {/* Header Estilo FIFA 2026 */}
      <header className="mb-20 text-center relative">
        <div className="inline-block relative">
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter uppercase leading-none">
            WORLD CUP <span className="text-red-600 drop-shadow-sm">2026</span>
          </h1>
          {/* Barra tricolor decorativa */}
          <div className="flex h-2 w-full mt-4 rounded-full overflow-hidden shadow-sm">
            <div className="w-1/3 bg-green-600"></div>
            <div className="w-1/3 bg-white border-x border-gray-100"></div>
            <div className="w-1/3 bg-blue-700"></div>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="text-gray-600 text-lg md:text-xl font-bold italic uppercase tracking-[0.3em] bg-white/40 backdrop-blur-md px-6 py-2 rounded-2xl border border-white/50 shadow-sm">
            Canadá • Estados Unidos • México
          </p>
        </div>
      </header>

      {/* Sección 1: Fase de Grupos */}
      <section className="relative z-10 mb-24">
        <div className="max-w-7xl mx-auto px-2">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-4xl font-black text-gray-800 uppercase italic">Fase de Grupos</h2>
            <div className="h-1 flex-grow bg-gradient-to-r from-gray-300 to-transparent rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {groupsData.map((group) => {
              const matches = getGroupMatches(group.teams);

              return (
                <div 
                  key={group.letter} 
                  className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/60 p-8 flex flex-col transition-all duration-300 hover:scale-[1.02] hover:bg-white/80"
                >
                  <div className="flex justify-between items-center mb-8 border-b border-gray-100/50 pb-6">
                    <h3 className="text-4xl font-black text-gray-900 tracking-tight">
                      <span className="text-red-600">G</span>RUPO {group.letter}
                    </h3>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                      <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse delay-75"></div>
                      <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse delay-150"></div>
                    </div>
                  </div>
                  
                  {/* Tabla del Grupo */}
                  <GroupTable teams={group.teams} />

                  {/* Partidos */}
                  <div className="mt-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1.5 h-4 bg-red-600 rounded-full"></div>
                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.25em]">Calendario Oficial</h4>
                    </div>
                    <div className="flex flex-col gap-3">
                      {matches.map((match, index) => (
                        <MatchInput 
                          key={index} 
                          homeTeam={match[0]} 
                          awayTeam={match[1]} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sección 2: Mejores Terceros */}
      <section className="relative z-10 mb-32">
        <div className="max-w-5xl mx-auto">
          <BestThirds />
        </div>
      </section>

      {/* Sección 3: Fase Final (La Llave) */}
      <section className="relative z-10 pb-40">
        <div className="max-w-[1600px] mx-auto">
          <KnockoutStage />
        </div>
      </section>

      {/* Footer Estilizado */}
      <footer className="text-center py-20 border-t border-gray-900/5 mt-20 relative overflow-hidden">
        <div className="relative z-10">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/FIFA_World_Cup_2026_logo.svg/512px-FIFA_World_Cup_2026_logo.svg.png" 
            alt="FIFA 2026" 
            className="w-16 h-auto mx-auto mb-6 opacity-40 hover:opacity-100 transition-opacity duration-500"
          />
          <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.5em] mb-2">
            Proyecto de Simulación • United 2026
          </p>
          <div className="flex justify-center gap-4 text-gray-300 font-bold text-[9px] uppercase tracking-widest">
            <span>México</span>
            <span>•</span>
            <span>Canadá</span>
            <span>•</span>
            <span>USA</span>
          </div>
        </div>
      </footer>

    </main>
  );
}