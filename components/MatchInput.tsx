// components/MatchInput.tsx
"use client";

import { Team } from "@/lib/data";
import { useTournamentStore } from "@/store/useTournamentStore";

interface MatchInputProps {
  homeTeam: Team | null;
  awayTeam: Team | null;
  matchId?: string;
}

export default function MatchInput({ homeTeam, awayTeam, matchId: customMatchId }: MatchInputProps) {
  const { scores, setScore } = useTournamentStore();
  
  // USAMOS GUION BAJO _
  const matchId = customMatchId || (homeTeam && awayTeam ? `${homeTeam.id}_${awayTeam.id}` : "");
  const matchScore = matchId ? scores[matchId] : null;
  const isLocked = !homeTeam || !awayTeam; 

  return (
    <div className={`flex items-center justify-between p-2 rounded-lg border mb-2 ${isLocked ? 'bg-gray-100 border-dashed border-gray-300 opacity-60' : 'bg-gray-50 border-gray-200 shadow-sm'}`}>
      <div className="flex items-center gap-2 w-1/3 justify-end text-right">
        <span className="font-semibold text-gray-700 text-xs md:text-sm truncate">{homeTeam ? homeTeam.name : "Por definir"}</span>
        {homeTeam ? (
          <img src={`https://flagcdn.com/w40/${homeTeam.id === 'gbeng' ? 'gb-eng' : homeTeam.id === 'gbsct' ? 'gb-sct' : homeTeam.id.toLowerCase()}.png`} alt={homeTeam.name} className="w-7 h-auto shadow-sm rounded-sm" />
        ) : (
          <div className="w-7 h-5 bg-gray-300 rounded-sm"></div>
        )}
      </div>

      <div className="flex items-center gap-2 px-1">
        <input 
          type="number" min="0" disabled={isLocked}
          value={matchScore?.home ?? ""}
          onChange={(e) => setScore(matchId, parseInt(e.target.value) || 0, matchScore?.away || 0)}
          className="w-8 h-8 md:w-10 md:h-10 text-center font-bold bg-white border border-gray-300 rounded focus:ring-2 focus:ring-red-500 outline-none disabled:bg-gray-200"
        />
        <span className="text-gray-400 font-bold">-</span>
        <input 
          type="number" min="0" disabled={isLocked}
          value={matchScore?.away ?? ""}
          onChange={(e) => setScore(matchId, matchScore?.home || 0, parseInt(e.target.value) || 0)}
          className="w-8 h-8 md:w-10 md:h-10 text-center font-bold bg-white border border-gray-300 rounded focus:ring-2 focus:ring-red-500 outline-none disabled:bg-gray-200"
        />
      </div>

      <div className="flex items-center gap-2 w-1/3 justify-start text-left">
        {awayTeam ? (
          <img src={`https://flagcdn.com/w40/${awayTeam.id === 'gbeng' ? 'gb-eng' : awayTeam.id === 'gbsct' ? 'gb-sct' : awayTeam.id.toLowerCase()}.png`} alt={awayTeam.name} className="w-7 h-auto shadow-sm rounded-sm" />
        ) : (
          <div className="w-7 h-5 bg-gray-300 rounded-sm"></div>
        )}
        <span className="font-semibold text-gray-700 text-xs md:text-sm truncate">{awayTeam ? awayTeam.name : "Por definir"}</span>
      </div>
    </div>
  );
}