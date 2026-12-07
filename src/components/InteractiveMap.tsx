import React, { useState } from 'react';
import { DESTINATIONS } from '../data';
import { RouteDestination } from '../types';
import { MapPin, Info, Car, Clock, ShieldAlert } from 'lucide-react';

interface InteractiveMapProps {
  onSelectDestination?: (dest: RouteDestination) => void;
}

export default function InteractiveMap({ onSelectDestination }: InteractiveMapProps) {
  const [hoveredDest, setHoveredDest] = useState<RouteDestination | null>(null);
  const [selectedDest, setSelectedDest] = useState<RouteDestination>(DESTINATIONS[0]);

  const handlePinClick = (dest: RouteDestination) => {
    setSelectedDest(dest);
    if (onSelectDestination) {
      onSelectDestination(dest);
    }
  };

  return (
    <div className="bg-[#f7f1eb] rounded-3xl p-6 border border-[#ebdcd0]/60 shadow-xs" id="interactive-map-section">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* SVG Interactive Map Container */}
        <div className="flex-1 relative bg-white/65 rounded-2xl p-4 border border-[#e5dacd] overflow-hidden min-h-[350px] lg:min-h-[450px]">
          <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold text-[#7c7267] uppercase tracking-wider border border-[#e5dacd] shadow-2xs">
            🗺️ MAPA TURÍSTICO DE LA LIBERTAD
          </div>

          {/* Interactive SVG Canvas */}
          <svg 
            viewBox="0 0 500 400" 
            className="w-full h-full min-h-[300px] select-none"
            id="trujillo-svg-canvas"
          >
            {/* Grids / Lat/Long decorations to look like a high-end travel map */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1ede6" strokeWidth="0.5" />
              </pattern>
              <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e3f2fd" />
                <stop offset="100%" stopColor="#bbdefb" />
              </linearGradient>
              <linearGradient id="sandGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fdf6e2" />
                <stop offset="100%" stopColor="#f7e1b5" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Ocean Area (Left Side) */}
            <path 
              d="M 0,0 C 80,40 60,120 70,180 C 80,240 40,320 0,400 Z" 
              fill="#e6f3f5" 
              stroke="#cce2e6" 
              strokeWidth="1.5"
            />
            {/* Waves Decorative Lines */}
            <path d="M 20,80 Q 25,75 30,80" fill="none" stroke="#aed5db" strokeWidth="1" />
            <path d="M 15,160 Q 20,155 25,160" fill="none" stroke="#aed5db" strokeWidth="1" />
            <path d="M 10,240 Q 15,235 20,240" fill="none" stroke="#aed5db" strokeWidth="1" />
            
            {/* Shoreline / Beach line */}
            <path 
              d="M 0,0 C 80,40 60,120 70,180 C 80,240 40,320 0,400" 
              fill="none" 
              stroke="#ffebad" 
              strokeWidth="6" 
              strokeLinecap="round" 
              opacity="0.6"
            />

            {/* Main Road Lines (Panamericana Norte & Av. Larco/Mansiche) */}
            {/* Panamericana Highway */}
            <path 
              d="M 120,0 Q 200,100 250,200 T 350,400" 
              fill="none" 
              stroke="#ebdcd0" 
              strokeWidth="4" 
              strokeLinecap="round" 
              opacity="0.8"
            />
            <path 
              d="M 120,0 Q 200,100 250,200 T 350,400" 
              fill="none" 
              stroke="#9e8a78" 
              strokeWidth="1.5" 
              strokeDasharray="4,4" 
              strokeLinecap="round"
            />

            {/* Mansiche Highway to Huanchaco */}
            <path 
              d="M 250,200 Q 180,180 75,140" 
              fill="none" 
              stroke="#e9dfd5" 
              strokeWidth="3" 
              opacity="0.9"
            />
            <path 
              d="M 250,200 Q 180,180 75,140" 
              fill="none" 
              stroke="#a39081" 
              strokeWidth="1" 
              strokeDasharray="3,3"
            />

            {/* Av Larco to Office */}
            <path 
              d="M 250,200 Q 260,240 250,260" 
              fill="none" 
              stroke="#ebdcd0" 
              strokeWidth="3.5"
            />
            
            {/* Desert / Dune landscape indicators (Right Side) */}
            <path d="M 380,120 Q 420,100 460,130" fill="none" stroke="#e6d9cb" strokeWidth="1.5" />
            <path d="M 400,280 Q 430,260 470,290" fill="none" stroke="#e6d9cb" strokeWidth="1.5" />

            {/* Cities/Districts boundaries (soft label) */}
            <text x="280" y="180" fill="#c3b4a5" fontSize="11" fontFamily="var(--font-mono)" fontWeight="bold">TRUJILLO</text>
            <text x="35" y="105" fill="#91b0b5" fontSize="9" fontFamily="var(--font-mono)" fontWeight="bold" transform="rotate(-15, 35, 105)">PACÍFICO</text>

            {/* Base Central Rentacard Office Pin */}
            <g transform="translate(250, 260)" className="cursor-pointer">
              <circle r="12" fill="#ff4d00" opacity="0.15" />
              <circle r="6" fill="#ff4d00" />
              <circle r="2.5" fill="white" />
              <text x="10" y="4" fill="#ff4d00" fontSize="8" fontWeight="bold" fontFamily="var(--font-mono)">OFICINA CENTRAL</text>
            </g>

            {/* Interactive Pins from Destinations Data */}
            {DESTINATIONS.map((dest) => {
              const xPos = (dest.coordinates.x / 100) * 500;
              const yPos = (dest.coordinates.y / 100) * 400;
              const isSelected = selectedDest.id === dest.id;
              const isHovered = hoveredDest?.id === dest.id;

              return (
                <g 
                  key={dest.id}
                  transform={`translate(${xPos}, ${yPos})`}
                  className="cursor-pointer group"
                  onClick={() => handlePinClick(dest)}
                  onMouseEnter={() => setHoveredDest(dest)}
                  onMouseLeave={() => setHoveredDest(null)}
                >
                  {/* Ripple Effect for selected pin */}
                  {isSelected && (
                    <circle r="18" fill="#ff4d00" className="animate-ping" opacity="0.25" />
                  )}
                  
                  {/* Pin Background Shape */}
                  <circle 
                    r={isSelected || isHovered ? "14" : "10"} 
                    fill={isSelected ? "#ff4d00" : "#ffaa00"} 
                    className="transition-all duration-300 shadow-md"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  
                  {/* Pin Core Star or Icon symbol */}
                  <path 
                    d="M0,-4 L1.2,-1 L4.5,-1 L1.8,1 L2.8,4 L0,2 L-2.8,4 L-1.8,1 L-4.5,-1 L-1.2,-1 Z" 
                    fill="white" 
                    transform="scale(0.8)" 
                  />

                  {/* Dynamic Tooltip Label */}
                  <g transform="translate(0, -22)" className={`transition-all duration-300 ${isSelected || isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                    <rect 
                      x="-55" 
                      y="-12" 
                      width="110" 
                      height="18" 
                      rx="4" 
                      fill="#1e1b18" 
                    />
                    <text 
                      x="0" 
                      y="0" 
                      fill="white" 
                      fontSize="7.5" 
                      textAnchor="middle" 
                      fontWeight="bold"
                      fontFamily="var(--font-sans)"
                    >
                      {dest.name.split(' (')[0].substring(0, 18)}...
                    </text>
                    <polygon points="0,6 -4,0 4,0" fill="#1e1b18" />
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Destination Card Side-panel */}
        <div className="w-full lg:w-[260px] flex flex-col justify-between bg-white rounded-2xl border border-[#ebdcd0]/60 p-4 shadow-sm" id="map-detail-card">
          <div>
            <div className="relative aspect-video rounded-xl overflow-hidden mb-3">
              <img 
                src={selectedDest.image} 
                alt={selectedDest.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-md text-[9px] font-bold text-white tracking-wide uppercase ${
                selectedDest.difficulty === 'Fácil' 
                  ? 'bg-emerald-500' 
                  : selectedDest.difficulty === 'Moderado' 
                    ? 'bg-amber-500' 
                    : 'bg-[#ff4d00]'
              }`}>
                {selectedDest.difficulty}
              </span>
            </div>

            <h3 className="font-display font-bold text-base text-[#1e1b18] mb-1 leading-tight">
              {selectedDest.name}
            </h3>

            {/* Travel stats */}
            <div className="grid grid-cols-2 gap-2 bg-[#fdfaf6] p-2 rounded-xl border border-[#ebdcd0]/30 mb-3 text-xs">
              <div className="flex items-center gap-1.5 text-[#7c7267]">
                <Car className="w-3.5 h-3.5 text-[#ff4d00]" />
                <div>
                  <span className="block text-[8px] uppercase tracking-wider font-bold">Distancia</span>
                  <span className="font-bold text-[#1e1b18]">{selectedDest.distance}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[#7c7267]">
                <Clock className="w-3.5 h-3.5 text-[#ff4d00]" />
                <div>
                  <span className="block text-[8px] uppercase tracking-wider font-bold">Duración</span>
                  <span className="font-bold text-[#1e1b18]">{selectedDest.time}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#7c7267] leading-relaxed mb-4">
              {selectedDest.description}
            </p>

            {/* Action tags */}
            <div className="flex flex-wrap gap-1 mb-2">
              {selectedDest.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="bg-[#f7f1eb] text-[#7c7267] text-[9px] px-2 py-0.5 rounded-sm font-semibold border border-[#ebdcd0]/30"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Road Tips */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5 flex items-start gap-2 text-[11px] text-[#7b5500]">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>
              {selectedDest.difficulty === 'Aventura' 
                ? 'Se recomienda alquilar una camioneta SUV/Premium para esta ruta.' 
                : 'Esta ruta es apta para todo tipo de autos.'}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
