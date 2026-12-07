import React from 'react';
import { CarCategory } from '../types';
import { Search, SlidersHorizontal, RefreshCw } from 'lucide-react';

interface SidebarFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: CarCategory | 'Todos';
  setSelectedCategory: (category: CarCategory | 'Todos') => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  selectedTransmission: 'Todos' | 'manual' | 'automático';
  setSelectedTransmission: (transmission: 'Todos' | 'manual' | 'automático') => void;
  onlyAvailable: boolean;
  setOnlyAvailable: (available: boolean) => void;
  onReset: () => void;
}

export default function SidebarFilters({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  selectedTransmission,
  setSelectedTransmission,
  onlyAvailable,
  setOnlyAvailable,
  onReset
}: SidebarFiltersProps) {
  const categories: (CarCategory | 'Todos')[] = ['Todos', 'Económico', 'Familiar', 'SUV', 'Premium'];

  return (
    <div className="bg-[#f7f1eb] p-5 rounded-2xl border border-[#ebdcd0]/60 flex flex-col gap-5 sticky top-24" id="sidebar-filters">
      <div className="flex items-center justify-between border-b border-[#ebdcd0]/80 pb-3">
        <div className="flex items-center gap-2 text-[#1e1b18]">
          <SlidersHorizontal className="w-4 h-4 text-[#ff4d00]" />
          <h3 className="font-display font-black text-sm tracking-wide uppercase">Filtros Avanzados</h3>
        </div>
        <button 
          onClick={onReset}
          className="text-xs font-semibold text-[#7c7267] hover:text-[#ff4d00] transition-colors flex items-center gap-1.5"
          title="Reiniciar filtros"
          id="btn-reset-filters"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Limpiar
        </button>
      </div>

      {/* Search Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] uppercase font-bold text-[#7c7267] tracking-wider">Buscar por modelo o marca</label>
        <div className="relative">
          <input 
            type="text"
            placeholder="Ej. Corolla, Hyundai..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#ebdcd0]/80 rounded-xl px-3.5 py-2 pl-9 text-xs focus:outline-none focus:border-[#ff4d00] focus:ring-1 focus:ring-[#ff4d00]/30 text-[#1e1b18]"
            id="filter-search-input"
          />
          <Search className="w-3.5 h-3.5 text-[#7c7267] absolute left-3 top-3" />
        </div>
      </div>

      {/* Category Select Badges */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase font-bold text-[#7c7267] tracking-wider">Categorías de Vehículo</label>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === cat 
                  ? 'bg-[#ff4d00] text-white shadow-xs' 
                  : 'bg-white border border-[#ebdcd0]/80 text-[#7c7267] hover:bg-[#ebdcd0]/20'
              }`}
              id={`filter-cat-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Per Day Range Slider */}
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between items-center text-[10px] uppercase font-bold text-[#7c7267]">
          <span>Precio Máximo por Día</span>
          <span className="font-mono text-sm font-bold text-[#ff4d00]">S/ {maxPrice}</span>
        </div>
        <input 
          type="range"
          min="70"
          max="250"
          step="5"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#ff4d00] h-1.5 bg-white rounded-lg appearance-none cursor-pointer"
          id="filter-price-slider"
        />
        <div className="flex justify-between text-[9px] text-[#7c7267] font-mono">
          <span>S/ 70 (Económico)</span>
          <span>S/ 250</span>
        </div>
      </div>

      {/* Transmission selection */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] uppercase font-bold text-[#7c7267] tracking-wider">Transmisión</label>
        <div className="grid grid-cols-3 gap-1 bg-white p-0.5 rounded-lg border border-[#ebdcd0]/80">
          {(['Todos', 'manual', 'automático'] as const).map((trans) => (
            <button
              key={trans}
              onClick={() => setSelectedTransmission(trans)}
              className={`py-1 rounded text-[10px] font-bold transition-all capitalize ${
                selectedTransmission === trans 
                  ? 'bg-[#ff4d00] text-white' 
                  : 'text-[#7c7267] hover:text-[#1e1b18]'
              }`}
              id={`filter-trans-${trans}`}
            >
              {trans}
            </button>
          ))}
        </div>
      </div>

      {/* Availability Toggle */}
      <label className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#ebdcd0]/80 cursor-pointer select-none">
        <input 
          type="checkbox"
          checked={onlyAvailable}
          onChange={(e) => setOnlyAvailable(e.target.checked)}
          className="w-4 h-4 rounded text-[#ff4d00] accent-[#ff4d00] focus:ring-[#ff4d00]"
          id="filter-avail-toggle"
        />
        <div className="flex flex-col">
          <span className="text-xs font-bold text-[#1e1b18]">Disponibles Ahora</span>
          <span className="text-[9px] text-[#7c7267]">Ocultar vehículos alquilados</span>
        </div>
      </label>
    </div>
  );
}
