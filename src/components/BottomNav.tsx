import React from 'react';
import { Car, MapPin, Sparkles, Compass, ShieldCheck, Navigation } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  activeTripsCount?: number;
}

export default function BottomNav({ activeTab, setActiveTab, activeTripsCount = 0 }: BottomNavProps) {
  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#fdfaf6]/95 backdrop-blur-md border-t border-[#ebdcd0]/40 px-2 py-2 flex justify-between items-center pb-safe"
      id="mobile-bottom-navigation"
    >
      {/* Catalog Button */}
      <button
        onClick={() => setActiveTab('catalog')}
        className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all ${
          activeTab === 'catalog' 
            ? 'text-[#ff4d00] scale-105' 
            : 'text-[#7c7267] hover:text-[#1e1b18]'
        }`}
        id="btn-nav-mob-catalog"
      >
        <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'catalog' ? 'bg-[#ff4d00]/10 text-[#ff4d00]' : ''}`}>
          <Car className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">Catálogo</span>
      </button>

      {/* My Trips Button */}
      <button
        onClick={() => setActiveTab('trips')}
        className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all relative ${
          activeTab === 'trips' 
            ? 'text-[#ff4d00] scale-105' 
            : 'text-[#7c7267] hover:text-[#1e1b18]'
        }`}
        id="btn-nav-mob-trips"
      >
        <div className={`p-1.5 rounded-xl transition-all relative ${activeTab === 'trips' ? 'bg-[#ff4d00]/10 text-[#ff4d00]' : ''}`}>
          <Navigation className="w-5 h-5 stroke-[2.2]" />
          {activeTripsCount > 0 && (
            <span className="absolute -top-1 -right-1.5 bg-emerald-600 text-white text-[8px] font-mono font-bold px-1 rounded-full">
              {activeTripsCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">Mis Viajes</span>
      </button>

      {/* Routes Button */}
      <button
        onClick={() => setActiveTab('routes')}
        className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all ${
          activeTab === 'routes' 
            ? 'text-[#ff4d00] scale-105' 
            : 'text-[#7c7267] hover:text-[#1e1b18]'
        }`}
        id="btn-nav-mob-routes"
      >
        <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'routes' ? 'bg-[#ff4d00]/10 text-[#ff4d00]' : ''}`}>
          <Compass className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">Rutas</span>
      </button>

      {/* Benefits Button */}
      <button
        onClick={() => setActiveTab('benefits')}
        className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all ${
          activeTab === 'benefits' 
            ? 'text-[#ff4d00] scale-105' 
            : 'text-[#7c7267] hover:text-[#1e1b18]'
        }`}
        id="btn-nav-mob-benefits"
      >
        <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'benefits' ? 'bg-[#ff4d00]/10 text-[#ff4d00]' : ''}`}>
          <Sparkles className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">Beneficios</span>
      </button>

      {/* Owner Portal Button */}
      <button
        onClick={() => setActiveTab('owner')}
        className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all ${
          activeTab === 'owner' 
            ? 'text-[#ff4d00] scale-105' 
            : 'text-[#7c7267] hover:text-[#1e1b18]'
        }`}
        id="btn-nav-mob-owner"
      >
        <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'owner' ? 'bg-[#ff4d00]/10 text-[#ff4d00]' : ''}`}>
          <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">Publicar</span>
      </button>

      {/* Office/Contact Button */}
      <button
        onClick={() => setActiveTab('office')}
        className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all ${
          activeTab === 'office' 
            ? 'text-[#ff4d00] scale-105' 
            : 'text-[#7c7267] hover:text-[#1e1b18]'
        }`}
        id="btn-nav-mob-office"
      >
        <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'office' ? 'bg-[#ff4d00]/10 text-[#ff4d00]' : ''}`}>
          <MapPin className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">Oficina</span>
      </button>
    </div>
  );
}
