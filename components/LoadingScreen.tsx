// components/LoadingScreen.tsx
"use client";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      
      {/* Logo con animación de pulso */}
      <div className="animate-pulse mb-8 px-4">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/FIFA_World_Cup_2026_logo.svg/512px-FIFA_World_Cup_2026_logo.svg.png" 
          alt="FIFA World Cup 2026 Logo" 
          className="w-48 md:w-64 h-auto mx-auto"
          onError={(e) => {
            // Si el enlace falla, mostramos un texto elegante para no dejar el hueco vacío
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      {/* Indicador de carga circular */}
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 border-4 border-red-100 border-t-red-600 rounded-full animate-spin"></div>
        <span className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest">
          Iniciando Simulador
        </span>
      </div>

    </div>
  );
}