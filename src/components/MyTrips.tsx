import React, { useState, useEffect, useMemo } from 'react';
import { ActiveRentalTrip, AppTab } from '../types';
import {
  Navigation,
  Clock,
  ShieldCheck,
  MapPin,
  Gauge,
  Fuel,
  Phone,
  CheckCircle,
  AlertTriangle,
  Car,
  Plus,
  Play,
  Pause,
  RotateCcw,
  Radio,
  ArrowRight,
  UserCheck,
  Calendar,
  FileText,
  QrCode,
  X,
  Lock,
  Download
} from 'lucide-react';

interface MyTripsProps {
  trips: ActiveRentalTrip[];
  onExtendTrip: (tripId: string, extraHours: number, extraCost: number) => void;
  onCompleteTrip: (tripId: string) => void;
  onNavigateToTab: (tab: AppTab) => void;
}

export default function MyTrips({
  trips,
  onExtendTrip,
  onCompleteTrip,
  onNavigateToTab
}: MyTripsProps) {
  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id || '');
  const [nowMs, setNowMs] = useState<number>(Date.now());
  const [liveTrackingActive, setLiveTrackingActive] = useState<boolean>(true);
  const [waypointCursor, setWaypointCursor] = useState<number>(0.35); // 0 to waypoints.length - 1
  const [extendSuccessBanner, setExtendSuccessBanner] = useState<string | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);

  const selectedTrip = useMemo(
    () => trips.find((t) => t.id === selectedTripId) || trips[0] || null,
    [trips, selectedTripId]
  );

  // 1-second real-time clock for expected return time countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Smooth GPS position interpolation along trip route
  useEffect(() => {
    if (!liveTrackingActive || !selectedTrip || selectedTrip.status === 'finalizado') return;
    const maxIndex = Math.max(1, selectedTrip.waypoints.length - 1);
    const interval = setInterval(() => {
      setWaypointCursor((prev) => {
        const next = prev + 0.04;
        return next > maxIndex ? 0 : next;
      });
    }, 900);
    return () => clearInterval(interval);
  }, [liveTrackingActive, selectedTrip]);

  // Compute live interpolated GPS coordinates & map position
  const liveGpsState = useMemo(() => {
    if (!selectedTrip || selectedTrip.waypoints.length === 0) {
      return {
        lat: -8.1116,
        lng: -79.0288,
        mapX: 50,
        mapY: 50,
        segmentLabel: 'En ruta autorizada',
        speed: 52
      };
    }

    const wps = selectedTrip.waypoints;
    if (wps.length === 1) {
      return {
        lat: wps[0].lat,
        lng: wps[0].lng,
        mapX: wps[0].mapX,
        mapY: wps[0].mapY,
        segmentLabel: wps[0].name,
        speed: selectedTrip.currentSpeedKmh
      };
    }

    const idx = Math.min(Math.floor(waypointCursor), wps.length - 2);
    const frac = waypointCursor - idx;
    const p1 = wps[idx];
    const p2 = wps[idx + 1];

    const lat = p1.lat + (p2.lat - p1.lat) * frac;
    const lng = p1.lng + (p2.lng - p1.lng) * frac;
    const mapX = p1.mapX + (p2.mapX - p1.mapX) * frac;
    const mapY = p1.mapY + (p2.mapY - p1.mapY) * frac;
    const speedVariation = Math.round(Math.sin(waypointCursor * 4) * 6);

    return {
      lat,
      lng,
      mapX,
      mapY,
      segmentLabel: `${p1.name} → ${p2.name}`,
      speed: Math.max(0, selectedTrip.currentSpeedKmh + speedVariation)
    };
  }, [selectedTrip, waypointCursor]);

  const formatCountdown = (targetMs: number, status: ActiveRentalTrip['status']) => {
    if (status === 'finalizado') {
      return { days: '00', hours: '00', minutes: '00', seconds: '00', expired: false, totalHoursLeft: 0 };
    }
    const diff = Math.max(0, targetMs - nowMs);
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      expired: diff === 0,
      totalHoursLeft: totalSeconds / 3600
    };
  };

  const handleQuickExtend = (hours: number, cost: number) => {
    if (!selectedTrip) return;
    onExtendTrip(selectedTrip.id, hours, cost);
    setExtendSuccessBanner(
      `Se agregaron +${hours} horas al contrato ${selectedTrip.contractCode}. Nuevo tiempo sincronizado con GPS y propietario.`
    );
    setTimeout(() => setExtendSuccessBanner(null), 4500);
  };

  if (trips.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12" id="my-trips-empty">
        <div className="bg-white rounded-3xl border border-[#ebdcd0] p-10 text-center flex flex-col items-center">
          <div className="bg-[#ff4d00]/10 text-[#ff4d00] p-4 rounded-2xl mb-4">
            <Navigation className="w-10 h-10" />
          </div>
          <h2 className="font-display font-black text-2xl text-[#1e1b18] uppercase">
            Aún no tienes viajes activos
          </h2>
          <p className="text-xs text-[#7c7267] max-w-md mt-2 mb-6">
            Reserva un vehículo verificado en cualquiera de los 24 departamentos del Perú y el Callao para seguir tu ruta por GPS en tiempo real y controlar tu cuenta regresiva de entrega.
          </p>
          <button
            type="button"
            onClick={() => onNavigateToTab('catalog')}
            className="bg-[#ff4d00] hover:bg-[#e03e00] text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Explorar Catálogo de Vehículos
          </button>
        </div>
      </div>
    );
  }

  const countdown = selectedTrip
    ? formatCountdown(selectedTrip.returnTimestamp, selectedTrip.status)
    : { days: '00', hours: '00', minutes: '00', seconds: '00', expired: false, totalHoursLeft: 0 };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8" id="my-trips-dashboard">
      {/* Top Header Banner */}
      <div className="bg-[#1e1b18] text-white rounded-3xl p-6 md:p-8 mb-6 border border-white/10 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full text-[10px] font-mono uppercase font-bold mb-2">
              <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
              Monitoreo GPS Satelital en Vivo • Telemetría & Cuenta Regresiva
            </div>
            <h1 className="font-display font-black italic text-2xl md:text-4xl uppercase tracking-tight">
              Mis Viajes y Alquileres en Curso (My Trips)
            </h1>
            <p className="text-xs md:text-sm text-white/75 mt-1 max-w-2xl">
              Sigue el progreso en tiempo real de tus alquileres activos, la ubicación GPS exacta del vehículo durante el viaje, geocerca antirrobo DIPROVE y el cronómetro regresivo de devolución.
            </p>
          </div>

          {/* Active Rental Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {trips.map((trip) => {
              const isSelected = selectedTrip?.id === trip.id;
              return (
                <button
                  key={trip.id}
                  type="button"
                  onClick={() => {
                    setSelectedTripId(trip.id);
                    setWaypointCursor(0.25);
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-left transition-all cursor-pointer border flex items-center gap-3 ${
                    isSelected
                      ? 'bg-[#ff4d00] border-[#ff4d00] text-white shadow-lg shadow-[#ff4d00]/25'
                      : 'bg-white/10 border-white/15 text-white/80 hover:bg-white/15'
                  }`}
                  id={`select-trip-${trip.id}`}
                >
                  <Car className="w-4 h-4 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono uppercase block opacity-85">
                      {trip.contractCode} • {trip.plateNumber}
                    </span>
                    <span className="font-display font-black text-xs uppercase block">
                      {trip.carBrand} {trip.carName}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {extendSuccessBanner && (
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-2xl mb-6 flex items-center justify-between text-xs font-bold shadow-md">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>{extendSuccessBanner}</span>
          </div>
        </div>
      )}

      {selectedTrip && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN (7/12): Live GPS Car Map & Telemetry */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Live Interactive GPS Map Container */}
            <div
              className="bg-[#14181d] text-white rounded-3xl border border-[#ebdcd0]/30 p-5 md:p-6 shadow-lg relative overflow-hidden"
              id="trip-live-gps-map-card"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 tracking-wider">
                      GPS VEHICULAR CONECTADO • PLACA {selectedTrip.plateNumber}
                    </span>
                  </div>
                  <h2 className="font-display font-black text-lg uppercase tracking-tight mt-0.5">
                    {selectedTrip.city}
                  </h2>
                  <p className="text-xs text-white/70 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ff4d00] shrink-0" />
                    <span>Tramo actual: {liveGpsState.segmentLabel}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLiveTrackingActive(!liveTrackingActive)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      liveTrackingActive
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-white/10 text-white/80'
                    }`}
                    id="btn-toggle-gps-simulation"
                  >
                    {liveTrackingActive ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        GPS en Movimiento
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Reanudar Radar
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWaypointCursor(0)}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 cursor-pointer"
                    title="Centrar inicio de ruta"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Custom SVG Road & Satellite Radar Canvas */}
              <div className="relative w-full h-72 md:h-80 rounded-2xl bg-[#0e1318] border border-white/10 overflow-hidden select-none">
                {/* Radar grid lines */}
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <pattern id="gpsGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path
                        d="M 10 0 L 0 0 0 10"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="0.3"
                      />
                    </pattern>
                    <linearGradient id="routeLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="50%" stopColor="#ffaa00" />
                      <stop offset="100%" stopColor="#ff4d00" />
                    </linearGradient>
                  </defs>

                  <rect width="100" height="100" fill="url(#gpsGrid)" />

                  {/* Authorized Geofence Perimeter Circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="rgba(16, 185, 129, 0.04)"
                    stroke="rgba(16, 185, 129, 0.25)"
                    strokeWidth="0.5"
                    strokeDasharray="2 1.5"
                  />

                  {/* Route Polyline connecting waypoints */}
                  {selectedTrip.waypoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="url(#routeLineGrad)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={selectedTrip.waypoints.map((w) => `${w.mapX},${w.mapY}`).join(' ')}
                    />
                  )}

                  {/* Waypoint pins */}
                  {selectedTrip.waypoints.map((wp, idx) => (
                    <g key={wp.name}>
                      <circle
                        cx={wp.mapX}
                        cy={wp.mapY}
                        r="2.1"
                        fill={idx === 0 ? '#10b981' : idx === selectedTrip.waypoints.length - 1 ? '#ff4d00' : '#ffaa00'}
                        stroke="#0e1318"
                        strokeWidth="0.6"
                      />
                    </g>
                  ))}

                  {/* Live Moving Car Marker Pulse */}
                  <circle
                    cx={liveGpsState.mapX}
                    cy={liveGpsState.mapY}
                    r="5.5"
                    fill="rgba(255, 77, 0, 0.25)"
                  />
                  <circle
                    cx={liveGpsState.mapX}
                    cy={liveGpsState.mapY}
                    r="2.8"
                    fill="#ff4d00"
                    stroke="#ffffff"
                    strokeWidth="0.9"
                  />
                </svg>

                {/* Waypoint Labels Overlay */}
                {selectedTrip.waypoints.map((wp, idx) => (
                  <div
                    key={wp.name}
                    style={{ left: `${wp.mapX}%`, top: `${wp.mapY}%` }}
                    className="absolute -translate-x-1/2 -translate-y-7 pointer-events-none"
                  >
                    <span className="px-2 py-0.5 rounded-md bg-[#1e1b18]/90 border border-white/15 text-[9px] font-mono text-white/90 whitespace-nowrap shadow-xs">
                      {idx === 0 ? '🏁 ' : idx === selectedTrip.waypoints.length - 1 ? '📍 ' : '• '}
                      {wp.name}
                    </span>
                  </div>
                ))}

                {/* Floating Live Car Badge */}
                <div
                  style={{ left: `${liveGpsState.mapX}%`, top: `${liveGpsState.mapY}%` }}
                  className="absolute -translate-x-1/2 translate-y-3 transition-all duration-700 pointer-events-none"
                >
                  <div className="bg-[#ff4d00] text-white px-2.5 py-1 rounded-xl text-[10px] font-bold shadow-lg flex items-center gap-1.5 whitespace-nowrap border border-white/40">
                    <Car className="w-3 h-3" />
                    <span>
                      {selectedTrip.carBrand} ({selectedTrip.plateNumber}) • {liveGpsState.speed} km/h
                    </span>
                  </div>
                </div>

                {/* Bottom Coordinates & Geofence Status Bar */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#1e1b18]/90 backdrop-blur-xs border border-white/10 rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>GEOCERCA ANTIRROBO ACTIVA: DENTRO DE ZONA AUTORIZADA</span>
                  </div>
                  <div className="text-white/80">
                    LAT: {liveGpsState.lat.toFixed(4)} • LNG: {liveGpsState.lng.toFixed(4)}
                  </div>
                </div>
              </div>

              {/* Manual Waypoint Scrubber */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] text-white/70 mb-1.5">
                  <span>Simular avance del vehículo en la ruta autorizada:</span>
                  <span className="font-mono text-[#ffaa00] font-bold">
                    Progreso de Ruta: {selectedTrip.progressPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, selectedTrip.waypoints.length - 1)}
                  step={0.05}
                  value={waypointCursor}
                  onChange={(e) => {
                    setLiveTrackingActive(false);
                    setWaypointCursor( parseFloat(e.target.value) );
                  }}
                  className="w-full accent-[#ff4d00] cursor-pointer h-1.5 bg-white/15 rounded-lg"
                />
              </div>

              {/* Live Vehicle Telemetry Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-white/60 flex items-center gap-1">
                    <Gauge className="w-3.5 h-3.5 text-[#ff4d00]" />
                    Velocidad Actual
                  </span>
                  <span className="font-mono font-black text-base text-white block mt-0.5">
                    {selectedTrip.status === 'finalizado' ? '0 km/h' : `${liveGpsState.speed} km/h`}
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-white/60 flex items-center gap-1">
                    <Fuel className="w-3.5 h-3.5 text-amber-400" />
                    Nivel Combustible
                  </span>
                  <span className="font-mono font-black text-base text-white block mt-0.5">
                    {selectedTrip.fuelLevelPercent}% Tanque
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-white/60 flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                    Odómetro GPS
                  </span>
                  <span className="font-mono font-black text-base text-white block mt-0.5">
                    {selectedTrip.odometerKm.toLocaleString()} km
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-white/60 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Estado DIPROVE
                  </span>
                  <span className="font-mono font-black text-xs text-emerald-400 block mt-1 uppercase">
                    Sin Alertas • OK
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5/12): Expected Return Countdown & Rental Progress Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Live Expected Return Time Countdown Card */}
            <div
              className="bg-white rounded-3xl border border-[#ebdcd0] p-6 shadow-sm"
              id="trip-return-countdown-card"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Cuenta Regresiva de Devolución
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    selectedTrip.status === 'finalizado'
                      ? 'bg-stone-200 text-stone-700'
                      : countdown.totalHoursLeft < 6
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {selectedTrip.status === 'finalizado'
                    ? 'Viaje Concluido'
                    : countdown.totalHoursLeft < 6
                    ? 'Próximo a Devolver'
                    : 'Alquiler en Curso'}
                </span>
              </div>

              <h3 className="font-display font-black text-lg text-[#1e1b18] uppercase">
                Tiempo Restante para Entrega del Vehículo
              </h3>
              <p className="text-xs text-[#7c7267] mt-0.5 mb-4">
                Sede de devolución: <strong className="text-[#1e1b18]">{selectedTrip.pickupOffice}</strong>
              </p>

              {/* 4-Box Digital Countdown Display */}
              <div className="grid grid-cols-4 gap-2.5 bg-[#1e1b18] text-white p-4 rounded-2xl mb-4 text-center">
                <div className="bg-white/10 rounded-xl py-2.5 px-1">
                  <span className="font-mono font-black text-2xl md:text-3xl text-[#ffaa00] block leading-none">
                    {countdown.days}
                  </span>
                  <span className="text-[9px] font-mono uppercase text-white/70 mt-1 block">Días</span>
                </div>
                <div className="bg-white/10 rounded-xl py-2.5 px-1">
                  <span className="font-mono font-black text-2xl md:text-3xl text-white block leading-none">
                    {countdown.hours}
                  </span>
                  <span className="text-[9px] font-mono uppercase text-white/70 mt-1 block">Horas</span>
                </div>
                <div className="bg-white/10 rounded-xl py-2.5 px-1">
                  <span className="font-mono font-black text-2xl md:text-3xl text-white block leading-none">
                    {countdown.minutes}
                  </span>
                  <span className="text-[9px] font-mono uppercase text-white/70 mt-1 block">Minutos</span>
                </div>
                <div className="bg-white/10 rounded-xl py-2.5 px-1">
                  <span className="font-mono font-black text-2xl md:text-3xl text-emerald-400 block leading-none">
                    {countdown.seconds}
                  </span>
                  <span className="text-[9px] font-mono uppercase text-white/70 mt-1 block">Segundos</span>
                </div>
              </div>

              {/* Overall Trip Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs font-bold text-[#1e1b18] mb-1.5">
                  <span>Progreso del Alquiler ({selectedTrip.totalDays} días)</span>
                  <span className="font-mono text-[#ff4d00]">{selectedTrip.progressPercent}% completado</span>
                </div>
                <div className="w-full h-2.5 bg-[#f1ede6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 via-[#ffaa00] to-[#ff4d00] transition-all duration-500"
                    style={{ width: `${selectedTrip.progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-[#7c7267] mt-1 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#ff4d00]" />
                    Inicio: {selectedTrip.startDate}
                  </span>
                  <span>Retorno programado: {selectedTrip.endDate}</span>
                </div>
              </div>

              {/* Quick Actions: Extend Time or Complete Return */}
              {selectedTrip.status !== 'finalizado' ? (
                <div className="flex flex-col gap-2 pt-3 border-t border-[#f1ede6]">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#7c7267]">
                    ¿Necesitas más tiempo con el vehículo? Extensión inmediata:
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickExtend(6, 65)}
                      className="bg-[#fdfaf6] hover:bg-[#ff4d00]/10 border border-[#ebdcd0] hover:border-[#ff4d00] text-[#1e1b18] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      id="btn-extend-6h"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#ff4d00]" />
                      +6 Horas (S/ 65)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickExtend(24, 160)}
                      className="bg-[#fdfaf6] hover:bg-[#ff4d00]/10 border border-[#ebdcd0] hover:border-[#ff4d00] text-[#1e1b18] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      id="btn-extend-24h"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#ff4d00]" />
                      +1 Día Extra (S/ 160)
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCompleteTrip(selectedTrip.id)}
                    className="mt-1 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    id="btn-complete-trip-return"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Registrar Devolución Conforme en Sede
                  </button>
                </div>
              ) : (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-900 font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Vehículo devuelto y verificado sin observaciones. Garantía liberada.</span>
                </div>
              )}
            </div>

            {/* Vehicle, Verified Owner & Renter Dossier Card */}
            <div className="bg-white rounded-3xl border border-[#ebdcd0] p-6 shadow-sm">
              <div className="flex items-center gap-4 pb-4 border-b border-[#f1ede6]">
                <img
                  src={selectedTrip.carImage}
                  alt={selectedTrip.carName}
                  className="w-24 h-16 object-cover rounded-2xl border border-[#ebdcd0] shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] block">
                    Contrato {selectedTrip.contractCode} • Placa {selectedTrip.plateNumber}
                  </span>
                  <h4 className="font-display font-black text-base text-[#1e1b18] uppercase truncate">
                    {selectedTrip.carBrand} {selectedTrip.carName}
                  </h4>
                  <p className="text-xs text-[#7c7267] truncate">
                    Total contrato: <strong className="text-[#1e1b18]">S/ {selectedTrip.totalPrice}</strong>
                  </p>
                </div>
              </div>

              {/* Verified Owner Info */}
              <div className="py-3.5 border-b border-[#f1ede6] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {selectedTrip.ownerPhoto && (
                    <img
                      src={selectedTrip.ownerPhoto}
                      alt={selectedTrip.ownerName}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#ff4d00] shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-[#7c7267] block">
                      Propietario Titular (SUNARP)
                    </span>
                    <span className="text-xs font-bold text-[#1e1b18] block truncate">
                      {selectedTrip.ownerName}
                    </span>
                    <span className="text-[11px] text-[#7c7267] block">{selectedTrip.ownerPhone}</span>
                  </div>
                </div>
                <a
                  href={`tel:${selectedTrip.ownerPhone}`}
                  className="bg-[#f7f1eb] hover:bg-[#ff4d00] text-[#1e1b18] hover:text-white p-2.5 rounded-xl transition-colors shrink-0"
                  title="Llamar al propietario / soporte"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>

              {/* Verified Renter & Declared Route Info */}
              <div className="pt-3.5 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <UserCheck className="w-4 h-4" />
                  <span>Conductor Evaluado: {selectedTrip.renterName}</span>
                </div>
                {selectedTrip.renterOccupation && (
                  <p className="text-[11px] text-[#7c7267]">
                    <strong>Ocupación:</strong> {selectedTrip.renterOccupation}
                  </p>
                )}
                <p className="text-[11px] text-[#7c7267]">
                  <strong>Motivo del Viaje:</strong> {selectedTrip.tripPurpose}
                </p>
                <p className="text-[11px] text-[#7c7267]">
                  <strong>Ruta Declarada en Geocerca:</strong> {selectedTrip.tripDestination}
                </p>

                {/* Validated Payment Badge & Voucher Trigger */}
                <div className="mt-3 pt-3 border-t border-[#f1ede6] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono font-bold text-emerald-800">
                      PAGO VALIDADO EN CCE
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowReceiptModal(true)}
                    className="bg-blue-900/10 hover:bg-blue-900/20 text-blue-900 border border-blue-400/40 text-[10px] font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-blue-700" />
                    <span>Ver Comprobante Electrónico</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Route History Section ('Historial de Rutas') Below Active Trips */}
      <div className="mt-10 pt-8 border-t border-sky-500/20" id="route-history-section">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-[10px] font-mono uppercase font-bold text-sky-400 tracking-wider block">
              Registro GPS Verificado • Destinos Anteriores
            </span>
            <h2 className="font-display font-black italic text-xl md:text-2xl text-white uppercase tracking-tight">
              Historial de Rutas y Destinos Visitados
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Resumen de recorridos finalizados con trazado de puntos conectados por GPS y entrega conforme.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-[#0b1222] border border-sky-500/25 px-3.5 py-2 rounded-2xl text-xs font-mono text-sky-300">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>
              {3 + trips.filter((t) => t.status === 'finalizado').length} Rutas Completadas sin Incidencias
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ...trips
              .filter((t) => t.status === 'finalizado')
              .map((t) => ({
                id: `hist-${t.id}`,
                title: t.tripDestination,
                department: t.city.split('(')[0].trim(),
                dateRange: `${t.startDate} — ${t.endDate}`,
                carLabel: `${t.carBrand} ${t.carName}`,
                plate: t.plateNumber,
                distanceTotal: '148 km',
                durationLabel: `${t.totalDays} días`,
                stops: t.waypoints.map((w) => ({
                  name: w.name,
                  x: w.mapX,
                  y: w.mapY
                }))
              })),
            {
              id: 'hist-trujillo-norte',
              title: 'Circuito Costero Trujillo — Huanchaco — Pacasmayo',
              department: 'La Libertad',
              dateRange: '18 Sep 2026 — 20 Sep 2026',
              carLabel: 'Toyota Corolla Híbrido SEG',
              plate: 'T2B-419',
              distanceTotal: '215 km',
              durationLabel: '3 días',
              stops: [
                { name: 'Trujillo Centro', x: 18, y: 72 },
                { name: 'Chan Chan', x: 42, y: 54 },
                { name: 'Huanchaco', x: 64, y: 38 },
                { name: 'Faro Pacasmayo', x: 86, y: 22 }
              ]
            },
            {
              id: 'hist-arequipa-colca',
              title: 'Ruta Blanca Arequipa — Pampa Cañahuas — Chivay (Colca)',
              department: 'Arequipa',
              dateRange: '05 Sep 2026 — 08 Sep 2026',
              carLabel: 'Toyota Fortuner 4x4 SRV',
              plate: 'V8K-902',
              distanceTotal: '310 km',
              durationLabel: '3 días',
              stops: [
                { name: 'Yanahuara', x: 16, y: 68 },
                { name: 'Reserva Salinas', x: 44, y: 34 },
                { name: 'Mirador Volcanes', x: 68, y: 48 },
                { name: 'Chivay / Colca', x: 88, y: 26 }
              ]
            },
            {
              id: 'hist-ica-paracas',
              title: 'Travesía Sur: Chincha — Reserva de Paracas — Huacachina',
              department: 'Ica',
              dateRange: '22 Ago 2026 — 24 Ago 2026',
              carLabel: 'Kia Sportage X-Line SUV',
              plate: 'Y3M-611',
              distanceTotal: '185 km',
              durationLabel: '2 días',
              stops: [
                { name: 'Pisco / El Chaco', x: 18, y: 30 },
                { name: 'Playa Roja Paracas', x: 43, y: 62 },
                { name: 'Bodega Tacama', x: 67, y: 40 },
                { name: 'Oasis Huacachina', x: 86, y: 70 }
              ]
            }
          ].map((item) => (
            <div
              key={item.id}
              className="bg-[#0b1222] rounded-3xl border border-sky-500/20 p-5 flex flex-col justify-between shadow-lg hover:border-sky-400/50 transition-all"
            >
              <div>
                {/* Card Top Meta */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-sky-400 bg-blue-950/80 border border-sky-500/30 px-2.5 py-0.5 rounded-md">
                    📍 {item.department}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{item.dateRange}</span>
                </div>

                <h3 className="font-display font-black text-sm text-white uppercase tracking-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-400 mb-3">
                  {item.carLabel} • <span className="font-mono text-sky-300">{item.plate}</span>
                </p>

                {/* Simple Connected-Points Map Visualization */}
                <div className="relative h-36 w-full rounded-2xl bg-[#050811] border border-sky-500/20 overflow-hidden mb-3 p-2">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`grad-${item.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                    </defs>

                    {/* Subtle coordinate grid */}
                    <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(56,189,248,0.06)" strokeWidth="0.5" />
                    <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(56,189,248,0.06)" strokeWidth="0.5" />
                    <line x1="0" y1="75" x2="100" y2="75" stroke="rgba(56,189,248,0.06)" strokeWidth="0.5" />
                    <line x1="25" y1="0" x2="25" y2="100" stroke="rgba(56,189,248,0.06)" strokeWidth="0.5" />
                    <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(56,189,248,0.06)" strokeWidth="0.5" />
                    <line x1="75" y1="0" x2="75" y2="100" stroke="rgba(56,189,248,0.06)" strokeWidth="0.5" />

                    {/* Dashed glow path */}
                    <polyline
                      fill="none"
                      stroke="rgba(56, 189, 248, 0.25)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={item.stops.map((s) => `${s.x},${s.y}`).join(' ')}
                    />

                    {/* Connected route line */}
                    <polyline
                      fill="none"
                      stroke={`url(#grad-${item.id})`}
                      strokeWidth="1.6"
                      strokeDasharray="3 1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={item.stops.map((s) => `${s.x},${s.y}`).join(' ')}
                    />

                    {/* Destination nodes */}
                    {item.stops.map((stop, idx) => (
                      <g key={stop.name}>
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r="4.2"
                          fill="rgba(56, 189, 248, 0.2)"
                        />
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r="2.4"
                          fill={idx === 0 ? '#10B981' : idx === item.stops.length - 1 ? '#38BDF8' : '#2563EB'}
                          stroke="#ffffff"
                          strokeWidth="0.8"
                        />
                      </g>
                    ))}
                  </svg>

                  {/* Node Labels */}
                  {item.stops.map((stop, idx) => (
                    <div
                      key={stop.name}
                      style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-6 pointer-events-none"
                    >
                      <span className="px-1.5 py-0.5 rounded bg-[#0b1222]/90 border border-sky-400/30 text-[8px] font-mono text-white whitespace-nowrap">
                        {idx + 1}. {stop.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Ordered Stop Chips */}
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  {item.stops.map((stop, idx) => (
                    <React.Fragment key={stop.name}>
                      <span className="text-[10px] font-semibold text-slate-300 bg-[#060a14] border border-sky-500/15 px-2 py-0.5 rounded-md">
                        {stop.name}
                      </span>
                      {idx < item.stops.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-sky-400 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Footer Summary Metrics */}
              <div className="pt-3 border-t border-sky-500/15 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">
                  Recorrido: <strong className="text-white">{item.distanceTotal}</strong> ({item.durationLabel})
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Completado
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Electronic Invoice Voucher Modal */}
      {showReceiptModal && selectedTrip && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0b1329] border border-blue-500/40 rounded-3xl max-w-md w-full p-6 text-white shadow-2xl relative my-auto animate-in fade-in">
            <button
              onClick={() => setShowReceiptModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-blue-950/60 hover:bg-blue-900 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center pb-4 border-b border-blue-900/60">
              <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold block">
                Comprobante de Pago Electrónico SUNAT
              </span>
              <h3 className="font-display font-black text-xl text-white uppercase italic mt-0.5">
                RENTACARD PERÚ S.A.C.
              </h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                RUC: 20608912341 • Av. Larco 1124, Trujillo - La Libertad
              </p>
            </div>

            <div className="py-4 space-y-3 text-xs">
              <div className="flex justify-between items-center bg-[#060c20] p-3 rounded-xl border border-blue-900/40 font-mono">
                <div>
                  <span className="text-[9px] text-slate-400 block">BOLETA ELECTRÓNICA:</span>
                  <span className="font-bold text-sky-300">B001-0004912</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-slate-400 block">CÓD. AUTORIZACIÓN:</span>
                  <span className="font-bold text-emerald-400">AUTH-CCE-892147</span>
                </div>
              </div>

              <div className="space-y-1.5 text-[11px] text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Contrato:</span>
                  <span className="font-mono font-bold text-white">{selectedTrip.contractCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Arrendatario:</span>
                  <span className="font-bold text-white">{selectedTrip.renterName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Vehículo:</span>
                  <span className="font-bold text-white uppercase">{selectedTrip.carBrand} {selectedTrip.carName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Placa:</span>
                  <span className="font-mono text-white">{selectedTrip.plateNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Período:</span>
                  <span>{selectedTrip.startDate} al {selectedTrip.endDate} ({selectedTrip.totalDays}d)</span>
                </div>
              </div>

              {/* Tax breakdown */}
              <div className="pt-3 border-t border-blue-900/40 space-y-1 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal Alquiler:</span>
                  <span className="font-mono">S/ {(selectedTrip.totalPrice / 1.18).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>I.G.V. (18%):</span>
                  <span className="font-mono">S/ {(selectedTrip.totalPrice - selectedTrip.totalPrice / 1.18).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-white pt-2 border-t border-blue-900/60">
                  <span>TOTAL PAGADO:</span>
                  <span className="font-display font-black text-lg text-sky-300 font-mono">
                    S/ {selectedTrip.totalPrice} Soles
                  </span>
                </div>
              </div>

              {/* Status and QR */}
              <div className="flex items-center gap-3 bg-[#060c20] p-3 rounded-xl border border-blue-900/40 mt-3">
                <div className="bg-white p-1 rounded-lg shrink-0">
                  <QrCode className="w-12 h-12 text-slate-900" />
                </div>
                <div className="text-[10px] space-y-0.5">
                  <div className="text-emerald-400 font-bold flex items-center gap-1 font-mono">
                    <CheckCircle className="w-3 h-3" /> Pago Conciliado CCE / BCP
                  </div>
                  <div className="text-slate-400 font-mono text-[9px] truncate">
                    Hash: a7f8e91d82b4c59021...
                  </div>
                  <div className="text-sky-300 text-[9px]">
                    Telemetría GPS activada en tiempo real
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowReceiptModal(false)}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
            >
              Cerrar Comprobante
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
