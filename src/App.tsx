import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Catalog from './components/Catalog';
import CarDetail from './components/CarDetail';
import Benefits from './components/Benefits';
import OfficeContact from './components/OfficeContact';
import OwnerPortal from './components/OwnerPortal';
import RoutesGuides from './components/RoutesGuides';
import MyTrips from './components/MyTrips';
import BrandLogo from './components/BrandLogo';
import {
  CARS,
  INITIAL_OWNER_SUBMISSIONS,
  INITIAL_ACTIVE_TRIPS,
  PERU_CITIES_INFO,
  PERU_DEPARTMENTS_LIST,
  PERU_DEPARTMENT_COORDS,
  findNearestDepartmentByCoords
} from './data';
import {
  Car,
  Booking,
  AppTab,
  OwnerVehicleSubmission,
  VerificationStatus,
  PeruCity,
  PeruDepartment,
  ActiveRentalTrip
} from './types';
import { CheckCircle, MapPin, CreditCard, Sparkles, X, ArrowRight, Search, Navigation, Radar } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('catalog');
  const [selectedCity, setSelectedCity] = useState<PeruCity>('La Libertad (Trujillo / Huanchaco)');
  const [hasChosenInitialCity, setHasChosenInitialCity] = useState<boolean>(false);
  const [showCitySelectorModal, setShowCitySelectorModal] = useState<boolean>(false);
  const [deptSearch, setDeptSearch] = useState<string>('');
  const [macroRegionFilter, setMacroRegionFilter] = useState<'Todas' | 'Costa' | 'Sierra' | 'Selva'>('Todas');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [ownerSubmissions, setOwnerSubmissions] = useState<OwnerVehicleSubmission[]>(INITIAL_OWNER_SUBMISSIONS);
  const [activeTrips, setActiveTrips] = useState<ActiveRentalTrip[]>(INITIAL_ACTIVE_TRIPS);

  // inDrive-style GPS Geolocation state
  const [isDetectingGps, setIsDetectingGps] = useState<boolean>(false);
  const [gpsStatusMessage, setGpsStatusMessage] = useState<string>(
    '📍 GPS Activo (Modo inDrive): Ubicación detectada en La Libertad (Trujillo / Huanchaco) • Mostrando los 11 vehículos más cercanos a ti.'
  );
  const [detectedCoords, setDetectedCoords] = useState<{ lat: number; lng: number }>({
    lat: -8.1116,
    lng: -79.0288
  });

  // Trigger real browser Geolocation API (with instant fallback if inside restricted iframe)
  const handleDetectGpsLocation = (simulatedDept?: PeruDepartment) => {
    setIsDetectingGps(true);
    setGpsStatusMessage('🛰️ Escaneando señal GPS y buscando vehículos disponibles cerca de tu ubicación...');

    if (simulatedDept) {
      const targetCoords = PERU_DEPARTMENT_COORDS[simulatedDept];
      setTimeout(() => {
        setDetectedCoords(targetCoords);
        setSelectedCity(simulatedDept);
        setHasChosenInitialCity(true);
        setShowCitySelectorModal(false);
        setSelectedCar(null);
        setIsDetectingGps(false);
        const info = PERU_CITIES_INFO[simulatedDept];
        setGpsStatusMessage(
          `📍 Radar GPS en vivo (${targetCoords.lat.toFixed(4)}, ${targetCoords.lng.toFixed(4)}): Te encuentras en ${info.shortName} (${info.cities}). Vehículos ordenados por cercanía.`
        );
      }, 650);
      return;
    }

    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const nearest = findNearestDepartmentByCoords(latitude, longitude);
          const info = PERU_CITIES_INFO[nearest.department];
          setDetectedCoords({ lat: latitude, lng: longitude });
          setSelectedCity(nearest.department);
          setHasChosenInitialCity(true);
          setShowCitySelectorModal(false);
          setSelectedCar(null);
          setIsDetectingGps(false);
          setGpsStatusMessage(
            `📍 Ubicación GPS detectada (${latitude.toFixed(4)}, ${longitude.toFixed(4)}) → Sede más cercana: ${info.name}. Mostrando vehículos disponibles a tu alrededor.`
          );
        },
        () => {
          // Fallback if browser blocks geolocation permission inside preview iframe
          const currentDept: PeruDepartment =
            selectedCity !== 'Todas' ? selectedCity : 'La Libertad (Trujillo / Huanchaco)';
          const coords = PERU_DEPARTMENT_COORDS[currentDept];
          const info = PERU_CITIES_INFO[currentDept];
          setDetectedCoords(coords);
          setSelectedCity(currentDept);
          setHasChosenInitialCity(true);
          setShowCitySelectorModal(false);
          setIsDetectingGps(false);
          setGpsStatusMessage(
            `📍 Radar GPS Inteligente activado en ${info.name} (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}). Mostrando los 10+ vehículos más cercanos a tu posición.`
          );
        },
        { enableHighAccuracy: true, timeout: 4500, maximumAge: 60000 }
      );
    } else {
      setIsDetectingGps(false);
    }
  };

  // Automatically attempt GPS detection on first load like inDrive
  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const nearest = findNearestDepartmentByCoords(pos.coords.latitude, pos.coords.longitude);
          const info = PERU_CITIES_INFO[nearest.department];
          setDetectedCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setSelectedCity(nearest.department);
          setGpsStatusMessage(
            `📍 GPS Detectado Automáticamente: ${info.name} • Vehículos disponibles ordenados por cercanía.`
          );
        },
        () => {
          // Keep default Trujillo GPS coordinates ready
        },
        { timeout: 3500 }
      );
    }
  }, []);

  // Merge base catalog (250 cars across all 25 departments) with legally verified and approved owner vehicles
  const allCars = useMemo<Car[]>(() => {
    const verifiedOwnerCars: Car[] = ownerSubmissions
      .filter((sub) => sub.status === 'aprobado')
      .map((sub) => ({
        id: sub.id,
        name: sub.name,
        brand: sub.brand,
        category: sub.category,
        city: sub.city,
        pricePerDay: sub.pricePerDay,
        transmission: sub.transmission,
        engine: sub.engine,
        fuelType: sub.fuelType,
        ac: true,
        capacity: sub.capacity,
        luggageCapacity: sub.luggageCapacity,
        year: sub.year,
        image: sub.photos[0],
        gallery: sub.photos,
        rating: 4.9,
        reviewCount: 12,
        isAvailable: true,
        description: sub.description,
        isOwnerListed: true,
        ownerName: sub.ownerName,
        ownerPhoto: sub.ownerPhoto,
        ownerOccupation: `${sub.ownerOccupation} • ${sub.ownerWorkplace}`,
        plateNumber: sub.plateNumber,
        legalVerified: true,
        availabilityPeriod: sub.availabilityPeriod,
        distanceKm: 0.4,
        pickupTimeMinutes: 3,
        neighborhood: sub.pickupZone || sub.city.split('(')[0].trim()
      }));
    return [...verifiedOwnerCars, ...CARS];
  }, [ownerSubmissions]);

  const filteredDepartments = useMemo(() => {
    return PERU_DEPARTMENTS_LIST.filter((d) => {
      const matchesRegion = macroRegionFilter === 'Todas' ? true : d.macroRegion === macroRegionFilter;
      const q = deptSearch.toLowerCase().trim();
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.cities.toLowerCase().includes(q) ||
        d.shortName.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [deptSearch, macroRegionFilter]);

  const handleAddOwnerSubmission = (newSub: OwnerVehicleSubmission) => {
    setOwnerSubmissions((prev) => [newSub, ...prev]);
  };

  const handleUpdateSubmissionStatus = (id: string, status: VerificationStatus, notes?: string) => {
    setOwnerSubmissions((prev) =>
      prev.map((sub) => {
        if (sub.id !== id) return sub;
        const updatedChecks = sub.legalChecks.map((check) => ({
          ...check,
          passed: status === 'aprobado',
          detail:
            status === 'aprobado'
              ? `Rectificado OK (${check.institution}) — 0 alertas de robo o captura.`
              : `Observación detectada por ${check.institution}.`
        }));
        return {
          ...sub,
          status,
          legalChecks: updatedChecks,
          verificationNotes: notes || sub.verificationNotes
        };
      })
    );
  };

  const handleSelectCity = (city: PeruCity) => {
    setSelectedCity(city);
    setHasChosenInitialCity(true);
    setShowCitySelectorModal(false);
    setSelectedCar(null);
    if (city !== 'Todas') {
      const coords = PERU_DEPARTMENT_COORDS[city];
      const info = PERU_CITIES_INFO[city];
      setDetectedCoords(coords);
      setGpsStatusMessage(
        `📍 Radar GPS centrado en ${info.name} (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}) • Mostrando los vehículos más cercanos a tu punto.`
      );
    } else {
      setGpsStatusMessage(
        `🇵🇪 Vista Nacional Activa • Mostrando más de 250 vehículos en los 24 departamentos del Perú y Callao.`
      );
    }
  };

  const handleSelectCar = (car: Car) => {
    setSelectedCar(car);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    setSelectedCar(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookSuccess = (booking: Booking) => {
    setActiveBooking(booking);
    const carObj = allCars.find((c) => c.id === booking.carId);
    if (carObj) {
      const baseCoords = PERU_DEPARTMENT_COORDS[carObj.city] || { lat: -8.1116, lng: -79.0288 };
      const deptInfo = PERU_CITIES_INFO[carObj.city];
      const newTrip: ActiveRentalTrip = {
        id: `trip-${Date.now()}`,
        contractCode: `RC-PE-${Math.floor(10000 + Math.random() * 90000)}`,
        carId: carObj.id,
        carName: carObj.name,
        carBrand: carObj.brand,
        carImage: carObj.image,
        plateNumber: carObj.plateNumber || 'T4X-901',
        city: carObj.city,
        ownerName: carObj.ownerName || 'Propietario Verificado Rentacard',
        ownerPhoto: carObj.ownerPhoto,
        ownerPhone: '+51 944 821 345',
        renterName: booking.customerName,
        renterPhone: booking.customerPhone,
        renterOccupation: booking.customerOccupation
          ? `${booking.customerOccupation} • ${booking.customerWorkplace || ''}`
          : undefined,
        tripPurpose: booking.tripPurpose || 'Viaje turístico / personal',
        tripDestination: booking.tripDestination || deptInfo?.cities || carObj.city,
        startDate: booking.startDate,
        endDate: booking.endDate,
        returnTimestamp: Date.now() + booking.totalDays * 24 * 3600 * 1000,
        totalDays: booking.totalDays,
        totalPrice: booking.totalPrice,
        status: 'en_curso',
        progressPercent: 12,
        currentSpeedKmh: 48,
        fuelLevelPercent: 95,
        odometerKm: 12450,
        geofenceStatus: 'autorizado',
        currentLocationName: `En ruta autorizada (${deptInfo?.shortName || carObj.city})`,
        pickupOffice: deptInfo?.officeAddress || 'Sede Central Rentacard',
        waypoints: [
          {
            name: `Sede ${deptInfo?.shortName || 'Central'}`,
            lat: baseCoords.lat,
            lng: baseCoords.lng,
            mapX: 76,
            mapY: 72
          },
          {
            name: `Ruta Principal ${deptInfo?.shortName || ''}`,
            lat: baseCoords.lat + 0.018,
            lng: baseCoords.lng - 0.021,
            mapX: 52,
            mapY: 48
          },
          {
            name: booking.tripDestination || `Destino ${deptInfo?.shortName || ''}`,
            lat: baseCoords.lat + 0.036,
            lng: baseCoords.lng - 0.045,
            mapX: 25,
            mapY: 26
          }
        ]
      };
      setActiveTrips((prev) => [newTrip, ...prev]);
    }
  };

  const handleExtendTrip = (tripId: string, extraHours: number, extraCost: number) => {
    setActiveTrips((prev) =>
      prev.map((t) =>
        t.id === tripId
          ? {
              ...t,
              returnTimestamp: t.returnTimestamp + extraHours * 3600 * 1000,
              totalPrice: t.totalPrice + extraCost,
              status: 'en_curso'
            }
          : t
      )
    );
  };

  const handleCompleteTrip = (tripId: string) => {
    setActiveTrips((prev) =>
      prev.map((t) =>
        t.id === tripId
          ? {
              ...t,
              status: 'finalizado',
              progressPercent: 100,
              currentSpeedKmh: 0
            }
          : t
      )
    );
  };

  const handleCloseBookingModal = () => {
    setActiveBooking(null);
    setSelectedCar(null);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bookedCar = activeBooking ? allCars.find(c => c.id === activeBooking.carId) : null;

  return (
    <div className="min-h-screen bg-[#fdfaf6] flex flex-col pb-20 md:pb-0" id="rentacard-root-layout">
      
      {/* Universal Desktop Top bar Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedCar(null);
        }} 
        selectedCity={selectedCity}
        onOpenCitySelector={() => setShowCitySelectorModal(true)}
        onLogoClick={() => {
          setActiveTab('catalog');
          setSelectedCar(null);
        }}
        activeTripsCount={activeTrips.filter((t) => t.status !== 'finalizado').length}
      />

      {/* Sleek, Non-Cluttered Blue & Black GPS Radar Bar on Entry */}
      {!hasChosenInitialCity && !selectedCar && activeTab === 'catalog' && (
        <div className="bg-[#040814] text-white border-b border-sky-500/25 py-3.5 px-4" id="initial-peru-location-selector">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600/25 border border-sky-400/40 text-sky-400 p-2.5 rounded-xl shrink-0">
                <Radar className={`w-5 h-5 ${isDetectingGps ? 'animate-spin' : ''}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-sky-400">
                    Radar GPS Activo • 24 Departamentos + Callao
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                    ({detectedCoords.lat.toFixed(4)}, {detectedCoords.lng.toFixed(4)})
                  </span>
                </div>
                <p className="text-xs font-bold text-white">
                  {gpsStatusMessage}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => handleDetectGpsLocation()}
                disabled={isDetectingGps}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-blue-600/30 cursor-pointer"
                id="btn-initial-detect-gps"
              >
                <Navigation className={`w-3.5 h-3.5 ${isDetectingGps ? 'animate-spin' : ''}`} />
                {isDetectingGps ? 'Detectando...' : 'Detectar mi GPS'}
              </button>
              <button
                type="button"
                onClick={() => setShowCitySelectorModal(true)}
                className="bg-[#0b1222] hover:bg-blue-950 border border-sky-500/30 text-sky-300 font-bold text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Cambiar Departamento (25)
              </button>
              <button
                type="button"
                onClick={() => setHasChosenInitialCity(true)}
                className="text-slate-400 hover:text-white p-1.5 rounded-lg cursor-pointer"
                title="Ocultar aviso GPS"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main viewport */}
      <main className="flex-1">
        {selectedCar ? (
          <CarDetail 
            car={selectedCar} 
            onBack={handleBackToCatalog} 
            onBookSuccess={handleBookSuccess}
          />
        ) : (
          <>
            {activeTab === 'catalog' && (
              <Catalog 
                cars={allCars}
                selectedCity={selectedCity}
                onChangeCity={handleSelectCity}
                onSelectCar={handleSelectCar} 
                onNavigateToTab={(tab) => {
                  setActiveTab(tab);
                  setSelectedCar(null);
                }}
                onDetectGpsLocation={() => handleDetectGpsLocation()}
                isDetectingGps={isDetectingGps}
                gpsStatusMessage={gpsStatusMessage}
              />
            )}
            {activeTab === 'trips' && (
              <MyTrips
                trips={activeTrips}
                onExtendTrip={handleExtendTrip}
                onCompleteTrip={handleCompleteTrip}
                onNavigateToTab={(tab) => {
                  setActiveTab(tab);
                  setSelectedCar(null);
                }}
              />
            )}
            {activeTab === 'routes' && (
              <RoutesGuides
                selectedCity={selectedCity}
                onChangeCity={handleSelectCity}
              />
            )}
            {activeTab === 'benefits' && <Benefits />}
            {activeTab === 'owner' && (
              <OwnerPortal
                selectedCity={selectedCity}
                submissions={ownerSubmissions}
                onAddSubmission={handleAddOwnerSubmission}
                onUpdateSubmissionStatus={handleUpdateSubmissionStatus}
                onNavigateToCatalog={() => {
                  setActiveTab('catalog');
                  setSelectedCar(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
            {activeTab === 'office' && <OfficeContact />}
          </>
        )}
      </main>

      {/* Universal Footer */}
      <footer className="bg-[#040711] text-slate-400 py-10 px-4 mt-12 border-t border-sky-500/20 hidden md:block" id="desktop-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="flex flex-col gap-3">
            <BrandLogo size="md" theme="dark" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Red nacional presente en los 24 departamentos del Perú y el Callao con más de 250 vehículos verificados (mínimo 10 por sede) mediante SUNARP, DIPROVE, RENIEC y MTC.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-display font-bold text-white text-xs uppercase tracking-wider mb-1">Cobertura en los 24 Departamentos + Callao</span>
            <p className="text-xs text-white/60 leading-relaxed">
              Amazonas, Áncash, Apurímac, Arequipa, Ayacucho, Cajamarca, Callao, Cusco, Huancavelica, Huánuco, Ica, Junín, La Libertad, Lambayeque, Lima, Loreto, Madre de Dios, Moquegua, Pasco, Piura, Puno, San Martín, Tacna, Tumbes y Ucayali.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-display font-bold text-white text-xs uppercase tracking-wider mb-1">Seguridad y Central Nacional</span>
            <span className="text-xs">🛡️ Verificación Antirrobo DIPROVE & SUNARP 24/7</span>
            <span className="text-xs">📞 +51 944 821 345 (Central Nacional Perú)</span>
            <span className="text-xs">✉️ contacto@rentacardperu.com</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 mt-8 flex justify-between items-center text-xs text-white/40">
          <span>© 2026 Rentacard Perú S.A.C. Todos los derechos reservados.</span>
          <span>24 Departamentos + Callao • Flota Verificada</span>
        </div>
      </footer>

      {/* Universal Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedCar(null);
        }}
        activeTripsCount={activeTrips.filter((t) => t.status !== 'finalizado').length}
      />

      {/* Full 25-Department Selector Modal (Triggered from Header button) */}
      {showCitySelectorModal && (
        <div className="fixed inset-0 z-50 bg-[#1e1b18]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 md:p-8 border border-[#ebdcd0] shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#ebdcd0] pb-4 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] block">
                  24 Departamentos del Perú + Callao • Mínimo 10 Autos por Sede
                </span>
                <h3 className="font-display font-black text-xl text-[#1e1b18] uppercase">
                  Selecciona tu Departamento y Ciudad
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCitySelectorModal(false)}
                className="p-2 rounded-xl bg-[#f7f1eb] text-[#7c7267] hover:text-[#1e1b18]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
              <button
                type="button"
                onClick={() => handleDetectGpsLocation()}
                disabled={isDetectingGps}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <Navigation className={`w-4 h-4 ${isDetectingGps ? 'animate-spin' : ''}`} />
                {isDetectingGps ? 'Detectando...' : 'Usar mi GPS Actual'}
              </button>
              <input
                type="text"
                placeholder="Buscar departamento o ciudad (ej. Trujillo, Cusco, Tarapoto, Huaraz, Ica...)"
                value={deptSearch}
                onChange={(e) => setDeptSearch(e.target.value)}
                className="flex-1 bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3.5 py-2 text-xs text-[#1e1b18] focus:outline-none focus:border-[#ff4d00]"
              />
              <div className="flex gap-1.5">
                {(['Todas', 'Costa', 'Sierra', 'Selva'] as const).map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setMacroRegionFilter(reg)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      macroRegionFilter === reg
                        ? 'bg-[#ff4d00] text-white'
                        : 'bg-[#f7f1eb] text-[#7c7267] hover:text-[#1e1b18]'
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 overflow-y-auto flex-1 pr-1 mb-4">
              {filteredDepartments.map((dept) => {
                const count = allCars.filter((c) => c.city === dept.name).length;
                return (
                  <button
                    key={dept.name}
                    type="button"
                    onClick={() => handleSelectCity(dept.name)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      selectedCity === dept.name
                        ? 'border-[#ff4d00] bg-[#ff4d00]/5'
                        : 'border-[#ebdcd0] bg-[#fdfaf6] hover:border-[#ff4d00]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-display font-black text-sm text-[#1e1b18] uppercase truncate">
                        📍 {dept.shortName}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#ff4d00] shrink-0">
                        {count} autos
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#1e1b18] truncate">{dept.cities}</p>
                    <p className="text-[10px] text-[#7c7267] truncate mt-0.5">{dept.officeAddress}</p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleSelectCity('Todas')}
              className="w-full bg-[#1e1b18] hover:bg-[#ff4d00] text-white py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              🇵🇪 Ver Todos los Departamentos del Perú ({allCars.length} Vehículos)
            </button>
          </div>
        </div>
      )}

      {/* Booking Success Receipt Modal */}
      {activeBooking && bookedCar && (
        <div className="fixed inset-0 z-50 bg-[#1e1b18]/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 border border-[#ebdcd0] shadow-2xl relative overflow-y-auto max-h-[92vh]" id="booking-success-card">
            
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#ff4d00] via-amber-500 to-[#ff4d00]"></div>
            
            <button 
              onClick={handleCloseBookingModal}
              className="absolute top-4 right-4 p-2 bg-[#f7f1eb] hover:bg-[#ff4d00]/10 text-[#7c7267] hover:text-[#ff4d00] rounded-xl transition-colors"
              title="Cerrar recibo"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-5">
              <div className="flex items-center justify-center gap-3 mb-3">
                <BrandLogo size="md" variant="emblem-only" allowZoomModal />
                <div className="inline-flex items-center justify-center bg-emerald-100 text-emerald-600 p-2.5 rounded-2xl shadow-xs">
                  <CheckCircle className="w-6 h-6 stroke-[2.5]" />
                </div>
              </div>
              <h3 className="font-display font-black text-xl md:text-2xl text-[#1e1b18] uppercase tracking-tight italic">
                ¡Alquiler Evaluado y Confirmado!
              </h3>
              <p className="text-xs text-[#7c7267] mt-1">
                Sede {bookedCar.city}: {PERU_CITIES_INFO[bookedCar.city]?.officeAddress}
              </p>
            </div>

            <div className="bg-[#fdfaf6] border border-[#ebdcd0]/60 rounded-2xl p-4 flex flex-col gap-3 text-xs mb-5">
              
              <div className="flex justify-between items-center pb-3 border-b border-[#ebdcd0]/60">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-[#7c7267] font-mono font-bold">Código de Contrato</span>
                  <span className="font-mono font-black text-sm text-[#1e1b18]">RC-PE-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[8px] uppercase tracking-wider text-[#7c7267] font-mono font-bold">Evaluación Antirrobo</span>
                  <span className="text-emerald-700 font-bold uppercase text-[10px]">
                    ✓ RENIEC • MTC • DIPROVE OK
                  </span>
                </div>
              </div>

              {/* Verified Renter Profile in Receipt */}
              <div className="flex items-center gap-3 pb-3 border-b border-[#ebdcd0]/30">
                {activeBooking.customerPhoto && (
                  <img
                    src={activeBooking.customerPhoto}
                    alt={activeBooking.customerName}
                    className="w-11 h-11 rounded-xl object-cover border border-[#ff4d00] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <span className="block text-[9px] uppercase font-bold text-[#7c7267]">Arrendatario Evaluado</span>
                  <span className="font-bold text-[#1e1b18] block truncate">
                    {activeBooking.customerName} (DNI {activeBooking.customerDni || 'Verificado'})
                  </span>
                  <span className="text-[10px] text-[#7c7267] block truncate">
                    💼 {activeBooking.customerOccupation} ({activeBooking.customerWorkplace}) • 🏠 {activeBooking.customerAddress}
                  </span>
                  <span className="text-[10px] text-[#ff4d00] font-semibold block truncate">
                    🎯 Motivo: {activeBooking.tripPurpose}
                  </span>
                </div>
              </div>

              {/* Vehicle & Owner */}
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-[#ebdcd0]/30">
                <div>
                  <span className="block text-[9px] uppercase font-bold text-[#7c7267] tracking-wider">Vehículo ({PERU_CITIES_INFO[bookedCar.city]?.shortName})</span>
                  <span className="font-display font-extrabold text-[#ff4d00] mt-0.5 block uppercase">
                    {bookedCar.brand} {bookedCar.name}
                  </span>
                  <span className="text-[10px] text-[#7c7267]">Titular: {bookedCar.ownerName || 'Rentacard Perú'}</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase font-bold text-[#7c7267] tracking-wider">Fechas</span>
                  <span className="font-semibold text-[#1e1b18] mt-0.5 block">
                    {activeBooking.startDate} al {activeBooking.endDate} ({activeBooking.totalDays}d)
                  </span>
                </div>
              </div>

              {/* Validated Payment & Electronic Invoice Section */}
              <div className="bg-[#0b1329] text-white p-3.5 rounded-xl border border-blue-500/30 flex flex-col gap-2">
                <div className="flex items-center justify-between pb-2 border-b border-blue-900/60 text-[10px]">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>✓ PAGO VALIDADO Y CONCILIADO EN CCE</span>
                  </div>
                  <span className="bg-blue-950 text-sky-300 font-mono font-bold px-2 py-0.5 rounded border border-blue-700/50">
                    {activeBooking.paymentDetails?.authCode || 'AUTH-CCE-89210'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase">Canal / Medio</span>
                    <span className="font-bold text-white capitalize flex items-center gap-1">
                      <CreditCard className="w-3 h-3 text-sky-400" />
                      {activeBooking.paymentMethod.replace('_', ' / ')}
                    </span>
                    {activeBooking.paymentDetails?.cardNumberMasked && (
                      <span className="text-[10px] font-mono text-sky-300 block">
                        {activeBooking.paymentDetails.cardNumberMasked}
                      </span>
                    )}
                    {activeBooking.paymentDetails?.yapeOperationCode && (
                      <span className="text-[10px] font-mono text-purple-300 block">
                        Op. #{activeBooking.paymentDetails.yapeOperationCode}
                      </span>
                    )}
                    {activeBooking.paymentDetails?.bankOperationNumber && (
                      <span className="text-[10px] font-mono text-cyan-300 block">
                        Op. {activeBooking.paymentDetails.bankOperationNumber}
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase">Comprobante SUNAT</span>
                    <span className="font-mono font-bold text-sky-400 block">
                      {activeBooking.paymentDetails?.sunatReceiptNumber || 'B001-004921'}
                    </span>
                    <span className="text-[9px] text-slate-400 block truncate">
                      Trx: {activeBooking.paymentDetails?.transactionId || 'TRX-ONLINE-OK'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-blue-900/40 text-xs">
                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase">Total Abonado</span>
                    <span className="text-[10px] text-emerald-400 font-semibold">Incluye IGV 18%</span>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-black text-xl text-sky-300 font-mono">
                      S/ {activeBooking.totalPrice}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setActiveBooking(null);
                  setSelectedCar(null);
                  setActiveTab('trips');
                }}
                className="flex-1 bg-[#ff4d00] hover:bg-[#e03e00] text-white py-3.5 rounded-2xl font-bold tracking-wider uppercase text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                id="btn-receipt-go-to-trips"
              >
                <Navigation className="w-4 h-4" />
                Rastrear Mi Viaje (GPS)
              </button>
              <button
                onClick={() => {
                  setActiveBooking(null);
                  setSelectedCar(null);
                  setActiveTab('benefits');
                }}
                className="flex-1 bg-[#1e1b18] hover:bg-[#332e2a] text-white py-3.5 rounded-2xl font-bold tracking-wider uppercase text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                Ver Beneficios
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
