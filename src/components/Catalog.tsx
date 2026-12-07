import React, { useState, useMemo } from 'react';
import { Car, CarCategory, AppTab, PeruCity } from '../types';
import { PERU_CITIES_INFO, PERU_DEPARTMENTS_LIST } from '../data';
import SidebarFilters from './SidebarFilters';
import trujilloFleetHero from '../assets/images/trujillo_luxury_fleet_huaca_1795213346403.jpg';
import { 
  Star, Shield, SlidersHorizontal, 
  MapPin, ArrowRight, ShieldCheck, Navigation, Clock, Maximize2, X
} from 'lucide-react';

interface CatalogProps {
  cars: Car[];
  selectedCity: PeruCity;
  onChangeCity: (city: PeruCity) => void;
  onSelectCar: (car: Car) => void;
  onNavigateToTab: (tab: AppTab) => void;
  onDetectGpsLocation?: () => void;
  isDetectingGps?: boolean;
  gpsStatusMessage?: string;
}

export default function Catalog({
  cars,
  selectedCity,
  onChangeCity,
  onSelectCar,
  onNavigateToTab,
  onDetectGpsLocation,
  isDetectingGps
}: CatalogProps) {
  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CarCategory | 'Todos'>('Todos');
  const [maxPrice, setMaxPrice] = useState(250);
  const [selectedTransmission, setSelectedTransmission] = useState<'Todos' | 'manual' | 'automático'>('Todos');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<'nearest' | 'recommended' | 'low-high' | 'high-low'>('nearest');
  const [showFleetShowcaseModal, setShowFleetShowcaseModal] = useState(false);
  
  // Mobile drawer visibility toggle
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todos');
    setMaxPrice(250);
    setSelectedTransmission('Todos');
    setOnlyAvailable(false);
    setSortBy('nearest');
  };

  // Filtered and Sorted Cars
  const filteredCars = useMemo(() => {
    let result = [...cars];

    if (selectedCity !== 'Todas') {
      result = result.filter(car => car.city === selectedCity);
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(car => 
        car.name.toLowerCase().includes(query) || 
        car.brand.toLowerCase().includes(query) ||
        car.city.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'Todos') {
      result = result.filter(car => car.category === selectedCategory);
    }

    result = result.filter(car => car.pricePerDay <= maxPrice);

    if (selectedTransmission !== 'Todos') {
      result = result.filter(car => car.transmission === selectedTransmission);
    }

    if (onlyAvailable) {
      result = result.filter(car => car.isAvailable);
    }

    if (sortBy === 'nearest') {
      result.sort((a, b) => (a.distanceKm ?? 2.5) - (b.distanceKm ?? 2.5));
    } else if (sortBy === 'low-high') {
      result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === 'high-low') {
      result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [cars, selectedCity, searchQuery, selectedCategory, maxPrice, selectedTransmission, onlyAvailable, sortBy]);

  const activeCityInfo = selectedCity !== 'Todas' ? PERU_CITIES_INFO[selectedCity] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="catalog-page">
      
      {/* Cinematic Blue/Black Hero Showcase & Command Bar (Huaca del Sol, Trujillo) */}
      <div className="relative rounded-3xl border border-sky-500/35 overflow-hidden mb-6 shadow-xl shadow-blue-950/50 bg-[#050914]">
        {/* Background Cinematic Fleet Photography */}
        <img
          src={trujilloFleetHero}
          alt="Flota de SUVs y Sedanes de lujo de Rentacard Trujillo frente a la Huaca del Sol de noche"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        {/* Electric Blue & Deep Obsidian Atmospheric Gradient Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(95deg, rgba(3,7,18,0.94) 0%, rgba(7,18,46,0.82) 52%, rgba(3,7,18,0.72) 100%)'
          }}
        />

        <div className="relative z-10 p-5 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Left: Clear Title & Active GPS Status */}
          <div className="flex items-start sm:items-center gap-4">
            <div className="bg-blue-600/90 backdrop-blur-xs text-white p-3.5 rounded-2xl shrink-0 shadow-lg shadow-blue-600/40 border border-sky-400/50">
              <Navigation className={`w-6 h-6 ${isDetectingGps ? 'animate-spin' : ''}`} />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-950/80 backdrop-blur-xs border border-sky-400/40 text-sky-300 px-2.5 py-0.5 rounded-md text-[10px] font-mono uppercase font-bold mb-1.5">
                <Shield className="w-3 h-3 text-sky-400" />
                <span>Seguridad Verificada DIPROVE • SUNARP • GPS Activo</span>
              </div>
              <h1 className="font-display font-black italic text-xl md:text-2xl text-white uppercase tracking-tight drop-shadow-sm">
                {selectedCity === 'Todas'
                  ? `Flota Nacional del Perú (${filteredCars.length} Vehículos)`
                  : `Vehículos Cerca de Ti en ${activeCityInfo?.shortName}`}
              </h1>
              <p className="text-xs text-slate-200 mt-0.5 max-w-xl">
                {activeCityInfo
                  ? `Ciudades: ${activeCityInfo.cities} • Entrega en ${activeCityInfo.officeAddress}`
                  : '24 Departamentos y Callao con vehículos verificados y cobertura GPS satelital en tiempo real.'}
              </p>
            </div>
          </div>

          {/* Right: Action Bar (GPS Button + Region Select + Publish CTA + Full Fleet Photo Button) */}
          <div className="flex flex-wrap items-center gap-2.5">
            {onDetectGpsLocation && (
              <button
                type="button"
                onClick={onDetectGpsLocation}
                disabled={isDetectingGps}
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-blue-600/30 border border-sky-400/40 cursor-pointer"
                id="btn-catalog-detect-gps"
              >
                <Navigation className={`w-3.5 h-3.5 ${isDetectingGps ? 'animate-spin' : ''}`} />
                {isDetectingGps ? 'Ubicando...' : 'Mi Ubicación GPS'}
              </button>
            )}

            <select
              value={selectedCity}
              onChange={(e) => onChangeCity(e.target.value as PeruCity)}
              className="bg-[#050914]/90 backdrop-blur-xs border border-sky-400/40 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white focus:outline-none cursor-pointer"
              id="select-department-catalog"
            >
              <option value="Todas">🇵🇪 Todo el Perú ({cars.length} autos)</option>
              {PERU_DEPARTMENTS_LIST.map((dept) => {
                const count = cars.filter((c) => c.city === dept.name).length;
                return (
                  <option key={dept.name} value={dept.name}>
                    📍 {dept.name} ({count} autos)
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              onClick={() => onNavigateToTab('owner')}
              className="bg-[#050914]/90 backdrop-blur-xs hover:bg-blue-950 text-sky-300 border border-sky-500/40 font-bold px-3.5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Publicar Auto</span>
            </button>

            <button
              type="button"
              onClick={() => setShowFleetShowcaseModal(true)}
              title="Ver exhibición nocturna Flota Huaca del Sol"
              className="bg-sky-500/15 hover:bg-sky-500/25 backdrop-blur-xs text-sky-200 border border-sky-400/40 font-bold px-3 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              id="btn-view-trujillo-fleet-showcase"
            >
              <Maximize2 className="w-3.5 h-3.5 text-sky-300" />
              <span className="hidden sm:inline">Flota Trujillo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal for the Trujillo Huaca del Sol Fleet Image */}
      {showFleetShowcaseModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setShowFleetShowcaseModal(false)}
        >
          <div
            className="relative max-w-5xl w-full rounded-3xl overflow-hidden border border-sky-400/40 bg-[#040918] shadow-[0_0_60px_rgba(37,99,235,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowFleetShowcaseModal(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-black/70 hover:bg-blue-900 text-sky-300 border border-sky-400/40 transition-colors cursor-pointer"
              aria-label="Cerrar vista de flota"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={trujilloFleetHero}
              alt="Flota Premium Rentacard Trujillo frente a la Huaca del Sol"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[78vh] object-cover"
            />
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#050a18] via-[#0a1638] to-[#050a18] border-t border-sky-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-sky-400 block">
                  Edición Nocturna • Huaca del Sol, Moche — Trujillo
                </span>
                <h3 className="font-display font-black italic text-lg uppercase">
                  Flota Élite SUV & Sedanes Rentacard Trujillo
                </h3>
              </div>
              <span className="text-xs font-mono text-sky-300 bg-blue-950/90 px-3 py-1.5 rounded-xl border border-sky-400/30 self-start sm:self-auto">
                Telemetría GPS 24/7 Activa
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Desktop Sidebar Filters (3/12 cols) */}
        <div className="hidden lg:block lg:col-span-3">
          <SidebarFilters 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            selectedTransmission={selectedTransmission}
            setSelectedTransmission={setSelectedTransmission}
            onlyAvailable={onlyAvailable}
            setOnlyAvailable={setOnlyAvailable}
            onReset={handleResetFilters}
          />
        </div>

        {/* Catalog grid body (9/12 cols) */}
        <div className="lg:col-span-9 flex flex-col gap-5" id="catalog-listing-body">
          
          {/* Clean Quick Category Pills + Sort Controller */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#0b1222] p-3.5 rounded-2xl border border-sky-500/20">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(['Todos', 'Económico', 'Familiar', 'SUV', 'Premium'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-[#060a14] text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2">
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden bg-[#060a14] text-xs font-bold text-white px-3.5 py-1.5 border border-sky-500/30 rounded-xl flex items-center gap-1.5"
                id="btn-toggle-mobile-filters"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
                Filtros
              </button>

              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#060a14] border border-sky-500/30 rounded-xl px-3 py-1.5 text-xs text-white font-bold focus:outline-none cursor-pointer"
                id="sort-select-catalog"
              >
                <option value="nearest">📍 Más cercanos a ti (GPS)</option>
                <option value="recommended">⭐ Mejor calificados</option>
                <option value="low-high">💰 Menor precio</option>
                <option value="high-low">💎 Mayor precio</option>
              </select>
            </div>
          </div>

          {/* Mobile Filters Drawer Overlay */}
          {showMobileFilters && (
            <div className="lg:hidden bg-[#0b1222] p-4 rounded-2xl border border-sky-500/30 flex flex-col gap-4">
              <SidebarFilters 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                selectedTransmission={selectedTransmission}
                setSelectedTransmission={setSelectedTransmission}
                onlyAvailable={onlyAvailable}
                setOnlyAvailable={setOnlyAvailable}
                onReset={handleResetFilters}
              />
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="bg-blue-600 text-white py-2.5 rounded-xl text-xs font-bold"
              >
                Ver {filteredCars.length} Vehículos
              </button>
            </div>
          )}

          {/* Empty state when no cars match */}
          {filteredCars.length === 0 && (
            <div className="bg-[#0b1222] rounded-3xl p-10 border border-sky-500/20 text-center flex flex-col items-center justify-center min-h-[260px]">
              <h3 className="font-display font-bold text-lg text-white">No encontramos vehículos con esos filtros</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs">
                Restablece los filtros o selecciona otro departamento del Perú.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-4 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Restablecer Filtros
              </button>
            </div>
          )}

          {/* Clean & Organized Vehicle Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5" id="cars-grid">
            {filteredCars.map((car) => {
              const deptShort = PERU_CITIES_INFO[car.city]?.shortName || car.city;
              return (
                <div 
                  key={car.id}
                  onClick={() => onSelectCar(car)}
                  className="bg-[#0b1222] rounded-3xl border border-sky-500/20 hover:border-sky-400/60 overflow-hidden cursor-pointer flex flex-col justify-between shadow-lg hover:shadow-blue-900/30 transition-all duration-300 hover:-translate-y-1 group"
                  id={`car-card-${car.id}`}
                >
                  {/* Top Photo Showcase with Floating Badges */}
                  <div className="relative h-44 w-full bg-[#060a14] overflow-hidden">
                    <img 
                      src={car.image} 
                      alt={`${car.brand} ${car.name}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1222] via-transparent to-black/40" />

                    {/* Top Left: Category + Location */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#050811]/85 backdrop-blur-md border border-sky-400/30 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">
                      <MapPin className="w-3 h-3 text-sky-400" />
                      <span>{car.neighborhood || deptShort}</span>
                      <span className="text-sky-400">• {car.category}</span>
                    </div>

                    {/* Top Right: Rating */}
                    <div className="absolute top-3 right-3 bg-[#050811]/85 backdrop-blur-md border border-white/10 px-2 py-1 rounded-lg flex items-center gap-1 text-[11px] font-mono font-bold text-white">
                      <Star className="w-3 h-3 text-sky-400 fill-sky-400" />
                      <span>{car.rating}</span>
                    </div>

                    {/* Bottom Overlay: GPS Distance & Arrival Time */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-bold text-sky-300 bg-[#050811]/90 backdrop-blur-md border border-sky-500/30 px-2.5 py-1 rounded-lg">
                      <span className="flex items-center gap-1">
                        <Navigation className="w-3 h-3 text-sky-400" />
                        A {car.distanceKm ?? 1.2} km de ti
                      </span>
                      <span className="flex items-center gap-1 font-mono text-white">
                        <Clock className="w-3 h-3 text-sky-400" />
                        ~{car.pickupTimeMinutes ?? 5} min
                      </span>
                    </div>
                  </div>

                  {/* Card Body: Clean Title, Owner & Specs */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-display font-black text-base text-white uppercase tracking-tight group-hover:text-sky-400 transition-colors truncate">
                          {car.brand} {car.name}
                        </h3>
                        <span className="text-[10px] font-mono font-bold text-sky-400 bg-blue-950/80 border border-sky-500/30 px-2 py-0.5 rounded shrink-0">
                          {car.plateNumber}
                        </span>
                      </div>

                      {/* Compact Specs Line */}
                      <p className="text-[11px] text-slate-400 font-medium mb-3">
                        Año {car.year} • <span className="capitalize">{car.transmission}</span> • {car.capacity} Pasajeros • {car.fuelType}
                      </p>

                      {/* Verified Owner Row */}
                      {car.ownerName && (
                        <div className="flex items-center gap-2.5 bg-[#060a14] px-3 py-2 rounded-xl border border-sky-500/15 mb-3">
                          {car.ownerPhoto && (
                            <img
                              src={car.ownerPhoto}
                              alt={car.ownerName}
                              className="w-7 h-7 rounded-full object-cover border border-sky-400 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <div className="min-w-0 flex-1 leading-tight">
                            <span className="text-[10px] font-bold text-white block truncate">
                              Titular: {car.ownerName}
                            </span>
                            <span className="text-[9px] text-sky-400 block truncate">
                              ✓ SUNARP & DIPROVE OK
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Price and Action Button */}
                    <div className="flex items-center justify-between border-t border-sky-500/15 pt-3 mt-1">
                      <div>
                        <span className="font-display font-black text-lg text-white">S/ {car.pricePerDay}</span>
                        <span className="text-[10px] text-slate-400 ml-1 font-semibold">/ día</span>
                      </div>
                      <div className="bg-blue-600 group-hover:bg-sky-500 text-white px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 text-[11px] font-bold uppercase shadow-md shadow-blue-600/25">
                        <span>Alquilar</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}
