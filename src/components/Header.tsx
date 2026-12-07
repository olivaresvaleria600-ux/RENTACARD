import React from 'react';
import { Car, MapPin, Sparkles, Compass, ShieldCheck, Navigation } from 'lucide-react';
import { AppTab, PeruCity } from '../types';
import { PERU_CITIES_INFO } from '../data';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  selectedCity: PeruCity;
  onOpenCitySelector: () => void;
  onLogoClick: () => void;
  activeTripsCount?: number;
}

export default function Header({
  activeTab,
  setActiveTab,
  selectedCity,
  onOpenCitySelector,
  onLogoClick,
  activeTripsCount = 0
}: HeaderProps) {
  const shortCityName =
    selectedCity === 'Todas'
      ? 'Todo el Perú'
      : PERU_CITIES_INFO[selectedCity]?.shortName || selectedCity;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#ebdcd0]/60 px-4 lg:px-8 py-3.5 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Zone 1: Innovative Custom Brand Logo */}
        <BrandLogo size="md" theme="light" onClick={onLogoClick} />

        {/* Zone 2: Clean Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#f7f1eb] p-1.5 rounded-2xl border border-[#ebdcd0]/50" id="desktop-nav">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'catalog'
                ? 'bg-[#1e1b18] text-white shadow-xs'
                : 'text-[#7c7267] hover:text-[#1e1b18] hover:bg-white/60'
            }`}
            id="nav-catalog"
          >
            <Car className="w-4 h-4 text-[#ff4d00]" />
            Vehículos
          </button>

          <button
            onClick={() => setActiveTab('trips')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'trips'
                ? 'bg-[#1e1b18] text-white shadow-xs'
                : 'text-[#7c7267] hover:text-[#1e1b18] hover:bg-white/60'
            }`}
            id="nav-trips"
          >
            <Navigation className="w-4 h-4 text-emerald-500" />
            <span>Mis Viajes</span>
            {activeTripsCount > 0 && (
              <span className="bg-emerald-600 text-white text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full leading-none">
                {activeTripsCount}
              </span>
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('routes')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'routes'
                ? 'bg-[#1e1b18] text-white shadow-xs'
                : 'text-[#7c7267] hover:text-[#1e1b18] hover:bg-white/60'
            }`}
            id="nav-routes"
          >
            <Compass className="w-4 h-4 text-[#ffaa00]" />
            Rutas
          </button>

          <button
            onClick={() => setActiveTab('owner')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'owner'
                ? 'bg-[#1e1b18] text-white shadow-xs'
                : 'text-[#7c7267] hover:text-[#1e1b18] hover:bg-white/60'
            }`}
            id="nav-owner"
          >
            <ShieldCheck className="w-4 h-4 text-[#ff4d00]" />
            Publicar mi Auto
          </button>

          <button
            onClick={() => setActiveTab('benefits')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'benefits'
                ? 'bg-[#1e1b18] text-white shadow-xs'
                : 'text-[#7c7267] hover:text-[#1e1b18] hover:bg-white/60'
            }`}
            id="nav-benefits"
          >
            <Sparkles className="w-4 h-4 text-[#ffaa00]" />
            Beneficios
          </button>

          <button
            onClick={() => setActiveTab('office')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'office'
                ? 'bg-[#1e1b18] text-white shadow-xs'
                : 'text-[#7c7267] hover:text-[#1e1b18] hover:bg-white/60'
            }`}
            id="nav-office"
          >
            <MapPin className="w-4 h-4 text-[#ff4d00]" />
            Sedes
          </button>
        </nav>

        {/* Zone 3: Compact GPS Location Pill */}
        <div className="flex items-center gap-2 shrink-0" id="header-contact">
          <button
            type="button"
            onClick={onOpenCitySelector}
            className="bg-[#fdfaf6] hover:bg-[#f7f1eb] border-2 border-[#ff4d00]/80 text-[#1e1b18] px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shadow-xs"
            title="Cambiar o detectar tu ubicación en el Perú"
            id="btn-change-peru-city"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <MapPin className="w-3.5 h-3.5 text-[#ff4d00]" />
            <span>{shortCityName}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
