import React, { useState, useRef } from 'react';
import { CarCategory, OwnerVehicleSubmission, VerificationStatus, PeruCity, PeruDepartment } from '../types';
import { PERU_DEPARTMENTS_LIST } from '../data';
import { 
  ShieldCheck, Upload, Camera, Trash2, CheckCircle, AlertTriangle, 
  FileCheck, DollarSign, Car, UserCheck, Lock, ArrowRight, 
  RefreshCw, XCircle, Briefcase, MapPin, Calendar, FileText, User,
  Percent, TrendingUp, Coins
} from 'lucide-react';

interface OwnerPortalProps {
  selectedCity: PeruCity;
  submissions: OwnerVehicleSubmission[];
  onAddSubmission: (submission: OwnerVehicleSubmission) => void;
  onUpdateSubmissionStatus: (id: string, status: VerificationStatus, notes?: string) => void;
  onNavigateToCatalog: () => void;
}

const SAMPLE_CAR_PHOTOS = [
  {
    label: 'Sedán Moderno Plata',
    url: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600'
  },
  {
    label: 'SUV Familiar Blanca',
    url: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=600'
  },
  {
    label: 'Hatchback Compacto Rojo',
    url: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=600'
  },
  {
    label: 'Crossover Urbano Gris',
    url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600'
  }
];

const SAMPLE_OWNER_PHOTOS = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
];

export default function OwnerPortal({
  selectedCity,
  submissions,
  onAddSubmission,
  onUpdateSubmissionStatus,
  onNavigateToCatalog
}: OwnerPortalProps) {
  // 1. Datos del Titular, Foto y En qué trabaja
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhoto, setOwnerPhoto] = useState(SAMPLE_OWNER_PHOTOS[0]);
  const [ownerDni, setOwnerDni] = useState('');
  const [ownerAge, setOwnerAge] = useState<number>(34);
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerOccupation, setOwnerOccupation] = useState('');
  const [ownerWorkplace, setOwnerWorkplace] = useState('');
  const [ownerAddress, setOwnerAddress] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('Transferencia BCP / Yape');
  const [city, setCity] = useState<PeruDepartment>(
    selectedCity === 'Todas' ? 'La Libertad (Trujillo / Huanchaco)' : selectedCity
  );

  // 2. Modelo y Datos del Carro
  const [brand, setBrand] = useState('');
  const [name, setName] = useState('');
  const [year, setYear] = useState<number>(2024);
  const [color, setColor] = useState('Plata Metálico');
  const [mileageKm, setMileageKm] = useState<number>(15000);
  const [category, setCategory] = useState<CarCategory>('Familiar');
  const [transmission, setTransmission] = useState<'manual' | 'automático'>('automático');
  const [fuelType, setFuelType] = useState<'Gasolina' | 'GGL/GNV' | 'Diésel' | 'Híbrido'>('Gasolina');
  const [engine, setEngine] = useState('1.6L DOHC');
  const [capacity, setCapacity] = useState<number>(5);
  const [luggageCapacity, setLuggageCapacity] = useState<number>(3);
  const [description, setDescription] = useState('');

  // 3. Tiempo de Rentar y Precio
  const [pricePerDay, setPricePerDay] = useState<number>(145);
  const [securityDeposit, setSecurityDeposit] = useState<number>(400);
  const [weeklyDiscountPercent, setWeeklyDiscountPercent] = useState<number>(10);
  const [availabilityPeriod, setAvailabilityPeriod] = useState('Por días o semanas (1 a 30 días)');
  const [minRentalDays, setMinRentalDays] = useState<number>(1);
  const [maxRentalDays, setMaxRentalDays] = useState<number>(30);
  const [availableDaysSchedule, setAvailableDaysSchedule] = useState('Lunes a Domingo (Todo el mes)');
  const [pickupZone, setPickupZone] = useState('Oficina Central Rentacard o Aeropuerto');

  // 4. Papeles en Regla y Documentos Antirrobo
  const [plateNumber, setPlateNumber] = useState('');
  const [vinNumber, setVinNumber] = useState('');
  const [propertyCardNumber, setPropertyCardNumber] = useState('');
  const [soatActive, setSoatActive] = useState(true);
  const [soatCompany, setSoatCompany] = useState('Rimac Seguros');
  const [soatExpiryDate, setSoatExpiryDate] = useState('2027-03-30');
  const [techInspectionActive, setTechInspectionActive] = useState(true);
  const [citvExpiryDate, setCitvExpiryDate] = useState('2027-04-15');
  const [zeroFinesClean, setZeroFinesClean] = useState(true);
  const [ownerPoliceRecordClean, setOwnerPoliceRecordClean] = useState(true);
  const [attachedDocuments, setAttachedDocuments] = useState<string[]>([
    'DNI_Titular_Verificado.pdf',
    'Tarjeta_Propiedad_SUNARP.pdf',
    'Poliza_SOAT_Vigente.pdf'
  ]);
  const [swornDeclaration, setSwornDeclaration] = useState(true);

  // Photos State
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=600'
  ]);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const ownerPhotoInputRef = useRef<HTMLInputElement>(null);
  const docFileInputRef = useRef<HTMLInputElement>(null);

  // UI & Verification Filter State
  const [statusFilter, setStatusFilter] = useState<'todos' | VerificationStatus>('todos');
  const [scanningId, setScanningId] = useState<string | null>(null);
  const [scanProgressStep, setScanProgressStep] = useState<number>(0);
  const [formFeedback, setFormFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<OwnerVehicleSubmission | null>(null);

  // Handle Owner Portrait Photo upload
  const handleOwnerPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setOwnerPhoto(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Handle local device car photo upload via FileReader
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    (Array.from(files) as File[]).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPhotos((prev) => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  // Handle Legal Document upload
  const handleDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const names = (Array.from(files) as File[]).map((f: File) => f.name);
    setAttachedDocuments((prev) => [...prev, ...names]);
    e.target.value = '';
  };

  const handleAddUrlPhoto = () => {
    if (!customPhotoUrl.trim()) return;
    setPhotos((prev) => [...prev, customPhotoUrl.trim()]);
    setCustomPhotoUrl('');
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit new vehicle for evaluation
  const handleSubmitVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);

    if (!ownerName.trim() || !ownerDni.trim() || !ownerOccupation.trim() || !brand.trim() || !name.trim() || !plateNumber.trim()) {
      setFormFeedback({
        type: 'error',
        message: 'Por favor completa los datos del titular (nombre, DNI, en qué trabaja), modelo del carro y placa.'
      });
      return;
    }

    if (photos.length === 0) {
      setFormFeedback({
        type: 'error',
        message: 'Agrega al menos 1 fotografía real de tu vehículo para la inspección visual.'
      });
      return;
    }

    if (!swornDeclaration) {
      setFormFeedback({
        type: 'error',
        message: 'Debes aceptar la Declaración Jurada de origen lícito y papeles en regla para continuar.'
      });
      return;
    }

    const formattedPlate = plateNumber.toUpperCase().trim();
    const formattedVin = vinNumber.trim() || `VIN-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const formattedSunarp = propertyCardNumber.trim() || `SUNARP-${city.substring(0, 3).toUpperCase()}-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const newSubmission: OwnerVehicleSubmission = {
      id: `own-${Date.now()}`,
      submittedAt: 'Hace unos segundos',
      city,
      ownerName: ownerName.trim(),
      ownerPhoto,
      ownerDni: ownerDni.trim(),
      ownerAge: Number(ownerAge) || 34,
      ownerPhone: ownerPhone.trim() || '+51 944 000 111',
      ownerEmail: ownerEmail.trim() || 'propietario@rentacard.pe',
      ownerOccupation: ownerOccupation.trim(),
      ownerWorkplace: ownerWorkplace.trim() || 'Profesional Independiente Verificado',
      ownerAddress: ownerAddress.trim() || `Zona Residencial, ${city}`,
      payoutMethod,
      brand: brand.trim(),
      name: name.trim(),
      year: Number(year) || 2024,
      color: color.trim() || 'Plata',
      mileageKm: Number(mileageKm) || 12000,
      category,
      pricePerDay: Number(pricePerDay) || 140,
      platformCommissionPercent: 10,
      platformCommissionAmount: Math.round((Number(pricePerDay) || 140) * 0.10 * 100) / 100,
      ownerNetPerDay: Math.round((Number(pricePerDay) || 140) * 0.90 * 100) / 100,
      securityDeposit: Number(securityDeposit) || 400,
      weeklyDiscountPercent: Number(weeklyDiscountPercent) || 10,
      availabilityPeriod,
      minRentalDays: Number(minRentalDays) || 1,
      maxRentalDays: Number(maxRentalDays) || 30,
      availableDaysSchedule,
      pickupZone,
      transmission,
      fuelType,
      engine: engine.trim() || '1.6L DOHC',
      capacity: Number(capacity) || 5,
      luggageCapacity: Number(luggageCapacity) || 3,
      plateNumber: formattedPlate,
      vinNumber: formattedVin,
      propertyCardNumber: formattedSunarp,
      soatActive,
      soatCompany,
      soatExpiryDate,
      techInspectionActive,
      citvExpiryDate,
      zeroFinesClean,
      ownerPoliceRecordClean,
      attachedDocuments,
      swornDeclaration,
      description:
        description.trim() ||
        `${brand.trim()} ${name.trim()} ${year} (${color}) en ${city}. Propiedad de ${ownerName.trim()} (${ownerOccupation.trim()}). Papeles SUNARP y SOAT ${soatCompany} en regla.`,
      photos: [...photos],
      status: 'en_revision',
      legalChecks: [
        {
          code: 'sunarp',
          label: 'Titularidad Vehicular',
          institution: `SUNARP Sede ${city}`,
          passed: true,
          detail: `Partida ${formattedSunarp} vinculada al DNI ${ownerDni.trim()}.`
        },
        {
          code: 'diprove',
          label: 'Control de Robo e Ilicitud',
          institution: 'PNP / DIPROVE Nacional',
          passed: true,
          detail: `Placa ${formattedPlate} y serie ${formattedVin} en cola para rectificación final.`
        },
        {
          code: 'sutran',
          label: 'Papeletas y Capturas',
          institution: 'SAT / SUTRAN Perú',
          passed: zeroFinesClean,
          detail: zeroFinesClean ? 'Sin orden de captura judicial ni policial.' : 'Con observación pendiente.'
        },
        {
          code: 'soat',
          label: 'SOAT y CITV en Regla',
          institution: 'APESEG / MTC',
          passed: soatActive && techInspectionActive,
          detail:
            soatActive && techInspectionActive
              ? `SOAT ${soatCompany} (vence ${soatExpiryDate}) y CITV al día.`
              : 'Pendiente adjuntar renovación de SOAT / CITV.'
        }
      ],
      verificationNotes: 'Expediente completo recibido. Listo para ejecutar escaneo DIPROVE / SUNARP y publicar.'
    };

    onAddSubmission(newSubmission);

    // Reset key vehicle fields
    setBrand('');
    setName('');
    setPlateNumber('');
    setVinNumber('');
    setPropertyCardNumber('');
    setDescription('');
    setFormFeedback({
      type: 'success',
      message: `¡Expediente de ${newSubmission.brand} ${newSubmission.name} (${newSubmission.city}) registrado con éxito! Revisa su ficha en el Centro de Evaluación a la derecha y haz clic en "Verificar Legalidad y Aprobar" para publicarlo en el catálogo.`
    });
  };

  // Interactive step-by-step Legal & Anti-theft Scan
  const handleRunLegalScan = (sub: OwnerVehicleSubmission, forceReject = false) => {
    setScanningId(sub.id);
    setScanProgressStep(1);

    setTimeout(() => setScanProgressStep(2), 450);
    setTimeout(() => setScanProgressStep(3), 900);
    setTimeout(() => setScanProgressStep(4), 1350);
    setTimeout(() => {
      setScanningId(null);
      setScanProgressStep(0);
      if (forceReject) {
        onUpdateSubmissionStatus(
          sub.id,
          'observado',
          'RECTIFICACIÓN RECHAZADA: Se detectó inconsistencia legal o alerta preventiva en el cruce DIPROVE / SUNARP. Publicación bloqueada.'
        );
      } else {
        onUpdateSubmissionStatus(
          sub.id,
          'aprobado',
          `CERTIFICADO LEGAL APROBADO EN ${sub.city.toUpperCase()}: 0 denuncias de robo en DIPROVE, titularidad SUNARP confirmada y SOAT activo. ¡Publicado en el Catálogo!`
        );
      }
    }, 1750);
  };

  const filteredSubmissions = submissions.filter((s) =>
    statusFilter === 'todos' ? true : s.status === statusFilter
  );

  const estimatedMonthlyIncome = Math.round(pricePerDay * 18 * 0.85);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8" id="owner-portal-page">
      
      {/* Hero Banner for Vehicle Owners */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1e1b18] via-[#2c221b] to-[#aa3000] text-white p-6 md:p-10 mb-8 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-bold tracking-wider uppercase mb-3">
              <ShieldCheck className="w-4 h-4 text-[#ffaa00]" />
              Red Nacional de Propietarios Verificados • Todo el Perú
            </div>
            <h1 className="font-display font-black italic text-3xl md:text-5xl uppercase tracking-tight leading-[1.02] mb-4">
              Publica tu auto con <br />papeles en regla y <br />filtro antirrobo total.
            </h1>
            <p className="text-white/80 text-xs md:text-sm leading-relaxed max-w-xl mb-6">
              Registra tus datos de titular (foto, ocupación, domicilio), sube las fotos de tu carro, indica por cuánto tiempo deseas rentarlo, el modelo, precio por día y tus documentos en regla. Evaluamos tanto al propietario (SUNARP/DIPROVE) como a cada cliente que alquila para cero robos.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-2xl p-3.5">
                <span className="font-display font-black text-[#ffaa00] text-sm block">1. Titular Acreditado</span>
                <span className="text-white/75 text-[11px]">Foto del dueño, DNI, en qué trabaja, domicilio y cuenta de pago.</span>
              </div>
              <div className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-2xl p-3.5">
                <span className="font-display font-black text-[#ffaa00] text-sm block">2. Papeles en Regla</span>
                <span className="text-white/75 text-[11px]">Tarjeta SUNARP, SOAT vigente, Revisión Técnica CITV y 0 capturas DIPROVE.</span>
              </div>
              <div className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-2xl p-3.5">
                <span className="font-display font-black text-[#ffaa00] text-sm block">3. Tiempo y Precio Libre</span>
                <span className="text-white/75 text-[11px]">Tú eliges el precio por día, los días o meses de renta y la sede en Perú.</span>
              </div>
            </div>
          </div>

          {/* Right: Earnings Calculator Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#fdfaf6] text-[#1e1b18] rounded-3xl p-6 border border-[#ebdcd0] shadow-xl">
              <div className="flex items-center justify-between border-b border-[#ebdcd0]/70 pb-3 mb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] block">Simulador Nacional</span>
                  <h3 className="font-display font-black text-lg uppercase tracking-tight">Calcula tu Ganancia</h3>
                </div>
                <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg text-[10px] font-bold">
                  Seguro Total Incluido
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-[#7c7267]">Tarifa diaria que deseas cobrar:</span>
                  <span className="font-mono text-base font-black text-[#ff4d00]">S/ {pricePerDay} / día</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={450}
                  step={5}
                  value={pricePerDay}
                  onChange={(e) => setPricePerDay(Number(e.target.value))}
                  className="w-full accent-[#ff4d00] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#7c7267] font-mono">
                  <span>S/ 80 (Económico)</span>
                  <span>S/ 200 (SUV/Familiar)</span>
                  <span>S/ 450 (4x4 Premium)</span>
                </div>
              </div>

              <div className="bg-[#f7f1eb] rounded-2xl p-4 border border-[#ebdcd0]/70 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#7c7267] block">Ingreso neto estimado (18 días/mes)</span>
                  <span className="font-display font-black text-2xl md:text-3xl text-[#1e1b18] tabular-nums">
                    S/ {estimatedMonthlyIncome.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
                    Arrendatarios evaluados contra robo antes de entregar llaves
                  </span>
                </div>
                <div className="bg-[#ff4d00] text-white p-3 rounded-2xl">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN (7/12): Complete Owner & Vehicle Registration Form */}
        <div className="lg:col-span-7">
          <form 
            onSubmit={handleSubmitVehicle}
            className="bg-white rounded-3xl border border-[#ebdcd0]/80 p-6 md:p-8 shadow-xs flex flex-col gap-6"
            id="owner-vehicle-form"
          >
            <div className="border-b border-[#ebdcd0]/60 pb-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00]">Expediente Completo del Propietario</span>
                <h2 className="font-display font-black text-xl md:text-2xl text-[#1e1b18] uppercase tracking-tight">
                  Publicar mi Auto en Alquiler
                </h2>
              </div>
              <div className="bg-[#f7f1eb] p-2.5 rounded-2xl text-[#ff4d00]">
                <Car className="w-6 h-6" />
              </div>
            </div>

            {formFeedback && (
              <div className={`p-4 rounded-2xl border text-xs font-semibold flex items-start gap-3 ${
                formFeedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}>
                {formFeedback.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p>{formFeedback.message}</p>
                </div>
              </div>
            )}

            {/* SECTION 1: DATOS DEL TITULAR, FOTO DEL PROPIETARIO Y EN QUÉ TRABAJA */}
            <div className="flex flex-col gap-4 bg-[#fdfaf6] p-5 rounded-2xl border border-[#ebdcd0]">
              <div className="flex items-center justify-between border-b border-[#ebdcd0]/60 pb-2.5">
                <label className="font-display font-black text-sm uppercase text-[#1e1b18] flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#ff4d00]" />
                  1. Datos del Titular, Foto y Ocupación Laboral
                </label>
                <span className="text-[10px] font-mono font-bold text-emerald-700">Verificación RENIEC</span>
              </div>

              {/* Owner Photo Upload & Selector */}
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-3.5 rounded-2xl border border-[#ebdcd0]/80">
                <div className="relative shrink-0">
                  <img
                    src={ownerPhoto}
                    alt="Foto del Propietario"
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-[#ff4d00]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute -bottom-1.5 -right-1.5 bg-emerald-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-md uppercase">
                    Titular
                  </span>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <span className="text-xs font-bold text-[#1e1b18] block">
                    Fotografía del Propietario / Titular del Vehículo *
                  </span>
                  <p className="text-[10px] text-[#7c7267] mt-0.5 mb-2">
                    Esta foto se mostrará como anfitrión verificado en el catálogo y se validará con tu DNI.
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <input
                      ref={ownerPhotoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleOwnerPhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => ownerPhotoInputRef.current?.click()}
                      className="bg-[#ff4d00] hover:bg-[#e03e00] text-white text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      Subir Mi Foto
                    </button>
                    {SAMPLE_OWNER_PHOTOS.map((avatarUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setOwnerPhoto(avatarUrl)}
                        className={`w-7 h-7 rounded-full overflow-hidden border-2 transition-all ${
                          ownerPhoto === avatarUrl ? 'border-[#ff4d00] scale-110' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                        title={`Usar foto de perfil ${idx + 1}`}
                      >
                        <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Nombres y Apellidos del Titular (Según SUNARP) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Ricardo Castañeda Alva"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    DNI / CE / RUC *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={11}
                    placeholder="Ej. 45892104"
                    value={ownerDni}
                    onChange={(e) => setOwnerDni(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono font-bold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              {/* Ocupación / En qué trabaja & Centro laboral */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#ff4d00] block mb-1">
                    ¿En qué trabaja? / Profesión u Ocupación *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Ingeniero Civil, Médico, Comerciante, Docente..."
                    value={ownerOccupation}
                    onChange={(e) => setOwnerOccupation(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Centro de Trabajo / Empresa / Actividad *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Clínica San Pablo / Negocio Propio RUC Activo"
                    value={ownerWorkplace}
                    onChange={(e) => setOwnerWorkplace(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              {/* Ciudad del Perú, Dirección de domicilio y Contacto */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#ff4d00] block mb-1">
                    Departamento y Ciudad del Perú *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value as PeruDepartment)}
                    className="w-full bg-white border-2 border-[#ff4d00]/50 rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-bold focus:outline-none focus:border-[#ff4d00]"
                  >
                    {PERU_DEPARTMENTS_LIST.map((dept) => (
                      <option key={dept.name} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Dirección de Domicilio del Propietario *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Urb. California, Calle Los Pinos 240 / Av. Pardo 510"
                    value={ownerAddress}
                    onChange={(e) => setOwnerAddress(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Celular / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+51 944 123 456"
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    placeholder="titular@correo.com"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Abono de Ganancias</label>
                  <select
                    value={payoutMethod}
                    onChange={(e) => setPayoutMethod(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="Transferencia BCP / Yape">Cuenta BCP / Yape</option>
                    <option value="Interbank / Plim">Interbank / Plim</option>
                    <option value="BBVA / Scotiabank CCI">BBVA / Scotiabank</option>
                  </select>
                </div>
              </div>
            </div>

            {/* SECTION 2: PHOTOS OF THE CAR */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <label className="font-display font-black text-sm uppercase text-[#1e1b18] flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#ff4d00]" />
                  2. Fotos del Carro ({photos.length} cargadas)
                </label>
                <span className="text-[10px] text-[#7c7267]">Frontal con placa, lateral, interior y maletera</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#ff4d00]/50 hover:border-[#ff4d00] bg-[#ff4d00]/5 hover:bg-[#ff4d00]/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-center"
                  id="btn-upload-car-photos"
                >
                  <Upload className="w-6 h-6 text-[#ff4d00]" />
                  <span className="text-xs font-bold text-[#1e1b18]">Subir Fotos del Carro (Celular / Laptop)</span>
                  <span className="text-[10px] text-[#7c7267]">Selecciona varias fotos reales de tu vehículo</span>
                </button>

                <div className="bg-[#fdfaf6] border border-[#ebdcd0] rounded-2xl p-3 flex flex-col justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase text-[#7c7267]">O pegar URL de foto / añadir ángulo:</span>
                  <div className="flex gap-1.5">
                    <input
                      type="url"
                      placeholder="https://ejemplo.com/mi-auto.jpg"
                      value={customPhotoUrl}
                      onChange={(e) => setCustomPhotoUrl(e.target.value)}
                      className="flex-1 bg-white border border-[#ebdcd0] rounded-xl px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#ff4d00]"
                    />
                    <button
                      type="button"
                      onClick={handleAddUrlPhoto}
                      className="bg-[#1e1b18] hover:bg-[#ff4d00] text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0"
                    >
                      Añadir
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {SAMPLE_CAR_PHOTOS.map((sample, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setPhotos((prev) => [...prev, sample.url])}
                        className="text-[9px] font-semibold bg-[#f1ede6] hover:bg-[#ebdcd0] text-[#1e1b18] px-2 py-1 rounded-md transition-colors"
                      >
                        + {sample.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {photos.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1">
                  {photos.map((imgUrl, index) => (
                    <div key={index} className="relative group rounded-2xl overflow-hidden border border-[#ebdcd0] aspect-video bg-[#f7f1eb]">
                      <img
                        src={imgUrl}
                        alt={`Foto vehículo ${index + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {index === 0 && (
                        <span className="absolute top-1.5 left-1.5 bg-[#ff4d00] text-white text-[9px] font-bold px-2 py-0.5 rounded-md">
                          Foto Principal
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(index)}
                        className="absolute top-1.5 right-1.5 bg-black/70 hover:bg-rose-600 text-white p-1.5 rounded-lg opacity-90 group-hover:opacity-100 transition-all"
                        title="Eliminar foto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SECTION 3: MODELO DEL CARRO Y ESPECIFICACIONES */}
            <div className="flex flex-col gap-4 pt-4 border-t border-[#ebdcd0]/60">
              <label className="font-display font-black text-sm uppercase text-[#1e1b18] flex items-center gap-2">
                <Car className="w-4 h-4 text-[#ff4d00]" />
                3. Modelo del Carro y Ficha Técnica
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Marca *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Toyota, Kia"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Modelo Exacto *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Corolla Cross, Sportage"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Año *</label>
                  <input
                    type="number"
                    min={2016}
                    max={2026}
                    required
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Color del Auto</label>
                  <input
                    type="text"
                    placeholder="Ej. Plata Metálico"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Categoría</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CarCategory)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="Económico">Económico</option>
                    <option value="Familiar">Familiar</option>
                    <option value="SUV">SUV / Crossover</option>
                    <option value="Premium">Premium / 4x4</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Transmisión</label>
                  <select
                    value={transmission}
                    onChange={(e) => setTransmission(e.target.value as 'manual' | 'automático')}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="automático">Automático</option>
                    <option value="manual">Manual / Mecánico</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Combustible</label>
                  <select
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value as any)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="Gasolina">Gasolina</option>
                    <option value="GGL/GNV">Dual GLP / GNV</option>
                    <option value="Híbrido">Híbrido</option>
                    <option value="Diésel">Diésel</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Kilometraje (km)</label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={mileageKm}
                    onChange={(e) => setMileageKm(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-mono font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Motor / Cilindrada</label>
                  <input
                    type="text"
                    placeholder="Ej. 2.0L DOHC"
                    value={engine}
                    onChange={(e) => setEngine(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Capacidad Pasajeros</label>
                  <input
                    type="number"
                    min={2}
                    max={12}
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Maletas Grandes</label>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={luggageCapacity}
                    onChange={(e) => setLuggageCapacity(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-2.5 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                  Descripción del Estado, Mantenimiento y Accesorios del Carro
                </label>
                <textarea
                  rows={2}
                  placeholder="Detalla el estado de tu auto: aire acondicionado, pantalla CarPlay, cámara de retroceso, si incluyes silla de bebé o parrilla..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl p-3 text-xs text-[#1e1b18] focus:outline-none focus:border-[#ff4d00]"
                />
              </div>
            </div>

            {/* SECTION 4: TIEMPO DE RENTAR Y PRECIO */}
            <div className="flex flex-col gap-4 pt-4 border-t border-[#ebdcd0]/60">
              <label className="font-display font-black text-sm uppercase text-[#1e1b18] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#ff4d00]" />
                4. Tiempo de Rentar, Disponibilidad y Precio
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#ff4d00] block mb-1">
                    Precio por Día en Soles (S/) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-xs font-black text-[#ff4d00]">S/</span>
                    <input
                      type="number"
                      min={60}
                      max={1000}
                      required
                      value={pricePerDay}
                      onChange={(e) => setPricePerDay(Number(e.target.value))}
                      className="w-full bg-[#ff4d00]/5 border-2 border-[#ff4d00] rounded-xl pl-8 pr-3 py-1.5 text-sm text-[#1e1b18] font-black focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Garantía Reembolsable (S/)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={securityDeposit}
                    onChange={(e) => setSecurityDeposit(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono font-bold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Descuento Semanal (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    value={weeklyDiscountPercent}
                    onChange={(e) => setWeeklyDiscountPercent(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono font-bold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              {/* CARD DE DESGLOSE DE COMISIÓN TRANSPARENTE EN MONEDA DE SOL PERUANO (S/) */}
              <div className="bg-gradient-to-br from-[#060a13] via-[#0b1329] to-[#050811] text-white rounded-2xl p-4 border border-blue-500/30 shadow-lg relative overflow-hidden" id="owner-commission-breakdown">
                <div className="flex items-center justify-between mb-3 border-b border-blue-500/20 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="bg-blue-600/30 text-sky-400 p-1.5 rounded-lg border border-blue-400/40">
                      <Percent className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-sky-300 font-bold block">
                        Transparencia Financiera • Moneda Nacional (S/)
                      </span>
                      <h4 className="font-display font-black text-sm uppercase text-white">
                        Comisión de Plataforma Rentacard vs Tu Ganancia Neta
                      </h4>
                    </div>
                  </div>
                  <span className="bg-blue-500/20 text-sky-300 border border-sky-400/30 text-[10px] font-mono font-extrabold px-2.5 py-1 rounded-lg">
                    Comisión: 10%
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
                  {/* Tarifa al cliente */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                    <span className="text-[10px] uppercase font-semibold text-slate-300 block">
                      1. Tarifa Pública al Cliente
                    </span>
                    <div className="font-display font-black text-lg text-white mt-0.5">
                      S/ {Number(pricePerDay || 0).toFixed(2)}
                    </div>
                    <span className="text-[9px] text-slate-400 block mt-0.5">
                      Cobrado al conductor en Soles por día
                    </span>
                  </div>

                  {/* Comisión Rentacard */}
                  <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-semibold text-rose-300 block">
                        2. Comisión Rentacard (10%)
                      </span>
                      <span className="text-[9px] bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded font-mono font-bold">-10%</span>
                    </div>
                    <div className="font-display font-black text-lg text-rose-300 mt-0.5">
                      - S/ {(Number(pricePerDay || 0) * 0.10).toFixed(2)}
                    </div>
                    <span className="text-[9px] text-rose-200/80 block mt-0.5">
                      Retención de servicio y seguros
                    </span>
                  </div>

                  {/* Tu Ganancia Neta */}
                  <div className="bg-emerald-500/15 border border-emerald-400/40 rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-emerald-300 block">
                        3. Tu Ganancia Neta Diaria
                      </span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono font-bold">90%</span>
                    </div>
                    <div className="font-display font-black text-xl text-emerald-400 mt-0.5">
                      S/ {(Number(pricePerDay || 0) * 0.90).toFixed(2)}
                    </div>
                    <span className="text-[9px] text-emerald-200 block mt-0.5 font-medium">
                      Líquido transferido a tu cuenta o Yape
                    </span>
                  </div>
                </div>

                {/* Proyección mensual */}
                <div className="bg-blue-600/15 border border-blue-400/25 rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-sky-400 shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase font-mono font-bold text-sky-300 block">
                        Ingreso Neto Mensual Estimado (20 días de ocupación promedio)
                      </span>
                      <span className="text-slate-300 text-[11px]">
                        Los pagos se liquidan automáticamente a tu cuenta BCP, BBVA, Interbank o Yape/Plin.
                      </span>
                    </div>
                  </div>
                  <div className="font-display font-black text-base text-sky-300 shrink-0 bg-blue-950/80 px-3 py-1.5 rounded-lg border border-sky-400/30">
                    S/ {(Number(pricePerDay || 0) * 0.90 * 20).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-[10px] font-normal text-slate-300">netos/mes</span>
                  </div>
                </div>

                {/* Coberturas incluidas en la comisión */}
                <div className="mt-3 pt-2.5 border-t border-white/10 text-[10px] text-slate-300 flex flex-wrap gap-x-4 gap-y-1">
                  <span className="flex items-center gap-1 text-sky-200">
                    <CheckCircle className="w-3 h-3 text-sky-400" /> Monitoreo GPS Satelital 24/7 con corte de motor
                  </span>
                  <span className="flex items-center gap-1 text-sky-200">
                    <CheckCircle className="w-3 h-3 text-sky-400" /> Evaluación de Antecedentes y DIPROVE del Conductor
                  </span>
                  <span className="flex items-center gap-1 text-sky-200">
                    <CheckCircle className="w-3 h-3 text-sky-400" /> Cobertura y Cobro Garantizado en Soles
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Tiempo / Modalidad en que deseas rentar tu auto *
                  </label>
                  <select
                    value={availabilityPeriod}
                    onChange={(e) => setAvailabilityPeriod(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="Por días sueltos o fines de semana">Por días sueltos o fines de semana</option>
                    <option value="Por días o semanas (1 a 30 días)">Por días o semanas (1 a 30 días)</option>
                    <option value="Por semanas o meses (1 a 6 meses)">Por semanas o meses (1 a 6 meses)</option>
                    <option value="Contrato anual / Flota permanente (6 a 12 meses)">Contrato anual / Flota permanente (6 a 12 meses)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Días Disponibles de Entrega
                  </label>
                  <select
                    value={availableDaysSchedule}
                    onChange={(e) => setAvailableDaysSchedule(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="Lunes a Domingo (Todo el mes)">Lunes a Domingo (Todo el mes)</option>
                    <option value="Solo Fines de Semana (Viernes a Domingo)">Solo Fines de Semana (Viernes a Domingo)</option>
                    <option value="Lunes a Viernes (Días de semana)">Lunes a Viernes (Días de semana)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Mínimo de días</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={minRentalDays}
                    onChange={(e) => setMinRentalDays(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Máximo de días</label>
                  <input
                    type="number"
                    min={1}
                    max={365}
                    value={maxRentalDays}
                    onChange={(e) => setMaxRentalDays(Number(e.target.value))}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Punto de Entrega</label>
                  <input
                    type="text"
                    value={pickupZone}
                    onChange={(e) => setPickupZone(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 5: PAPELES EN REGLA Y VERIFICACIÓN ANTIRROBO */}
            <div className="flex flex-col gap-4 pt-4 border-t border-[#ebdcd0]/60 bg-[#fdfaf6] -mx-6 md:-mx-8 px-6 md:px-8 py-5 rounded-b-3xl">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-emerald-700 block">
                    Control Obligatorio de Documentos (SUNARP • DIPROVE • MTC • SAT)
                  </span>
                  <h3 className="font-display font-black text-sm uppercase text-[#1e1b18] flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#ff4d00]" />
                    5. Papeles en Regla y Certificación de No Robo
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    Placa de Rodaje Nacional *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. T4B-912"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono font-bold uppercase focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    N° Serie de Chasis (VIN) *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. JTDKN3DU9A019283"
                    value={vinNumber}
                    onChange={(e) => setVinNumber(e.target.value.toUpperCase())}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono uppercase focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">
                    N° Partida SUNARP / Tarjeta Propiedad
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. SUNARP-2024-88912"
                    value={propertyCardNumber}
                    onChange={(e) => setPropertyCardNumber(e.target.value.toUpperCase())}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono uppercase focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Compañía SOAT</label>
                  <select
                    value={soatCompany}
                    onChange={(e) => setSoatCompany(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-semibold focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="Rimac Seguros">Rimac Seguros</option>
                    <option value="Pacífico Seguros">Pacífico Seguros</option>
                    <option value="La Positiva">La Positiva</option>
                    <option value="Mapfre Perú">Mapfre Perú</option>
                    <option value="Interseguro">Interseguro</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Vencimiento SOAT</label>
                  <input
                    type="date"
                    value={soatExpiryDate}
                    onChange={(e) => setSoatExpiryDate(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#7c7267] block mb-1">Vencimiento CITV (Rev. Técnica)</label>
                  <input
                    type="date"
                    value={citvExpiryDate}
                    onChange={(e) => setCitvExpiryDate(e.target.value)}
                    className="w-full bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs text-[#1e1b18] font-mono focus:outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              {/* Legal Checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <label className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-[#ebdcd0] cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={soatActive}
                    onChange={(e) => setSoatActive(e.target.checked)}
                    className="accent-[#ff4d00] w-4 h-4"
                  />
                  <span className="font-semibold text-[#1e1b18]">SOAT vigente y activo en APESEG</span>
                </label>

                <label className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-[#ebdcd0] cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={techInspectionActive}
                    onChange={(e) => setTechInspectionActive(e.target.checked)}
                    className="accent-[#ff4d00] w-4 h-4"
                  />
                  <span className="font-semibold text-[#1e1b18]">Revisión Técnica (CITV - MTC) aprobada</span>
                </label>

                <label className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-[#ebdcd0] cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={zeroFinesClean}
                    onChange={(e) => setZeroFinesClean(e.target.checked)}
                    className="accent-[#ff4d00] w-4 h-4"
                  />
                  <span className="font-semibold text-[#1e1b18]">Cero órdenes de captura ni gravámenes SAT/SUTRAN</span>
                </label>

                <label className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-[#ebdcd0] cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={ownerPoliceRecordClean}
                    onChange={(e) => setOwnerPoliceRecordClean(e.target.checked)}
                    className="accent-[#ff4d00] w-4 h-4"
                  />
                  <span className="font-semibold text-[#1e1b18]">Titular sin antecedentes policiales ni penales</span>
                </label>
              </div>

              {/* Upload Legal Documents */}
              <div className="bg-white p-3.5 rounded-2xl border border-[#ebdcd0] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1e1b18] flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#ff4d00]" />
                    Documentos Adjuntos (Tarjeta Propiedad, DNI, SOAT, CITV)
                  </span>
                  <input
                    ref={docFileInputRef}
                    type="file"
                    multiple
                    onChange={handleDocUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => docFileInputRef.current?.click()}
                    className="text-[10px] font-bold bg-[#f7f1eb] hover:bg-[#ebdcd0] text-[#1e1b18] px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    + Adjuntar Archivo / Foto
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {attachedDocuments.map((doc, idx) => (
                    <span key={idx} className="text-[10px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      {doc}
                    </span>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-2.5 bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={swornDeclaration}
                  onChange={(e) => setSwornDeclaration(e.target.checked)}
                  className="accent-emerald-600 w-4 h-4 mt-0.5 shrink-0"
                />
                <span className="text-emerald-950 leading-relaxed text-[11px]">
                  <strong>Declaración Jurada de Legalidad y Papeles en Regla:</strong> Declaro bajo juramento que soy el propietario legítimo del vehículo, que los datos de mi trabajo y domicilio son reales, y que el auto <strong>NO es robado ni posee denuncias en DIPROVE</strong>.
                </span>
              </label>

              <button
                type="submit"
                className="w-full bg-[#ff4d00] hover:bg-[#e03e00] text-white py-3.5 px-6 rounded-2xl font-display font-black uppercase tracking-wider text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                id="btn-submit-owner-vehicle"
              >
                <ShieldCheck className="w-5 h-5" />
                Enviar Expediente Completo a Evaluación Legal y Publicar
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN (5/12): Live Anti-Theft & Legality Verification Center */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="bg-white rounded-3xl border border-[#ebdcd0]/80 p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#ebdcd0]/60 pb-4 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] block">
                  Auditoría Nacional en Tiempo Real
                </span>
                <h2 className="font-display font-black text-lg text-[#1e1b18] uppercase tracking-tight">
                  Evaluación de Autos y Titulares
                </h2>
              </div>
              <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                DIPROVE • SUNARP
              </div>
            </div>

            <p className="text-xs text-[#7c7267] leading-relaxed mb-4">
              Revisa la foto y ocupación del propietario, el tiempo de renta, precio y papeles en regla. Ejecuta la <strong>rectificación legal</strong> para confirmar que no sea robado y publicarlo en su ciudad.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-[#f7f1eb] p-1.5 rounded-2xl mb-5">
              <button
                type="button"
                onClick={() => setStatusFilter('todos')}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                  statusFilter === 'todos' ? 'bg-white text-[#1e1b18] shadow-xs' : 'text-[#7c7267] hover:text-[#1e1b18]'
                }`}
              >
                Todos ({submissions.length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('en_revision')}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                  statusFilter === 'en_revision' ? 'bg-white text-amber-700 shadow-xs' : 'text-[#7c7267] hover:text-[#1e1b18]'
                }`}
              >
                En Evaluación ({submissions.filter((s) => s.status === 'en_revision').length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('aprobado')}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                  statusFilter === 'aprobado' ? 'bg-white text-emerald-700 shadow-xs' : 'text-[#7c7267] hover:text-[#1e1b18]'
                }`}
              >
                Verificados ({submissions.filter((s) => s.status === 'aprobado').length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('observado')}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                  statusFilter === 'observado' ? 'bg-white text-rose-700 shadow-xs' : 'text-[#7c7267] hover:text-[#1e1b18]'
                }`}
              >
                Observados ({submissions.filter((s) => s.status === 'observado').length})
              </button>
            </div>

            {/* Submissions List */}
            <div className="flex flex-col gap-4">
              {filteredSubmissions.map((item) => {
                const isScanning = scanningId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 transition-all ${
                      item.status === 'aprobado'
                        ? 'bg-[#fdfaf6] border-emerald-200'
                        : item.status === 'observado'
                        ? 'bg-rose-50/40 border-rose-200'
                        : 'bg-[#fdfaf6] border-amber-300'
                    }`}
                  >
                    {/* Top row: Car Image, Car Name, City, Price & Status */}
                    <div className="flex gap-3.5 items-center mb-3">
                      <img
                        src={item.photos[0]}
                        alt={`${item.brand} ${item.name}`}
                        className="w-20 h-14 rounded-xl object-cover border border-[#ebdcd0] shrink-0 bg-white"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-[10px] font-bold text-[#7c7267]">
                            📍 {item.city} • Placa <strong className="text-[#1e1b18]">{item.plateNumber}</strong>
                          </span>
                          <span
                            className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-md ${
                              item.status === 'aprobado'
                                ? 'bg-emerald-100 text-emerald-800'
                                : item.status === 'observado'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {item.status === 'aprobado'
                              ? 'Legal • Publicado'
                              : item.status === 'observado'
                              ? 'Bloqueado / Alerta'
                              : 'En Evaluación'}
                          </span>
                        </div>
                        <h4 className="font-display font-black text-base text-[#1e1b18] uppercase truncate">
                          {item.brand} {item.name} ({item.year})
                        </h4>
                        <div className="flex items-center justify-between text-xs mt-1">
                          <span className="text-[#7c7267] text-[10px] truncate">
                            ⏱️ {item.availabilityPeriod}
                          </span>
                          <div className="text-right shrink-0">
                            <span className="font-display font-black text-xs text-[#1e1b18] block leading-tight">
                              Tarifa: S/ {item.pricePerDay}/d
                            </span>
                            <span className="text-[10px] font-mono font-bold text-emerald-600 block">
                              Neto dueño: S/ {(item.ownerNetPerDay || item.pricePerDay * 0.90).toFixed(0)}/d <span className="text-rose-500 font-normal">(-10% com.)</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Owner Profile Strip with Owner Photo & Occupation */}
                    <div className="bg-white rounded-xl p-2.5 border border-[#ebdcd0]/70 flex items-center gap-2.5 mb-3">
                      <img
                        src={item.ownerPhoto}
                        alt={item.ownerName}
                        className="w-10 h-10 rounded-full object-cover border border-[#ff4d00] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1 text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#1e1b18] truncate">{item.ownerName}</span>
                          <span className="font-mono text-[10px] text-[#7c7267]">DNI {item.ownerDni}</span>
                        </div>
                        <span className="text-[10px] text-[#ff4d00] font-semibold block truncate">
                          💼 {item.ownerOccupation} — {item.ownerWorkplace}
                        </span>
                        <span className="text-[10px] text-[#7c7267] block truncate">
                          🏠 {item.ownerAddress}
                        </span>
                      </div>
                    </div>

                    {/* Step-by-step live scanning progress bar if currently scanning */}
                    {isScanning && (
                      <div className="bg-[#1e1b18] text-white rounded-xl p-3.5 mb-3 text-xs flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-amber-400 font-bold">
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Ejecutando cruce de legalidad y antirrobo...</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                          <span className={scanProgressStep >= 1 ? 'text-emerald-400' : 'text-white/40'}>
                            {scanProgressStep >= 1 ? '✓' : '•'} 1. SUNARP Titularidad
                          </span>
                          <span className={scanProgressStep >= 2 ? 'text-emerald-400' : 'text-white/40'}>
                            {scanProgressStep >= 2 ? '✓' : '•'} 2. DIPROVE Robo/Hurto
                          </span>
                          <span className={scanProgressStep >= 3 ? 'text-emerald-400' : 'text-white/40'}>
                            {scanProgressStep >= 3 ? '✓' : '•'} 3. SAT/SUTRAN Capturas
                          </span>
                          <span className={scanProgressStep >= 4 ? 'text-emerald-400' : 'text-white/40'}>
                            {scanProgressStep >= 4 ? '✓' : '•'} 4. SOAT, CITV & RENIEC
                          </span>
                        </div>
                      </div>
                    )}

                    {/* 4-Point Legal Checklist Summary */}
                    <div className="grid grid-cols-2 gap-1.5 bg-white p-2.5 rounded-xl border border-[#ebdcd0]/70 text-[10px] mb-3">
                      {item.legalChecks.map((check) => (
                        <div key={check.code} className="flex items-start gap-1.5">
                          {item.status === 'observado' && !check.passed ? (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                item.status === 'aprobado' ? 'text-emerald-600' : 'text-amber-500'
                              }`}
                            />
                          )}
                          <div className="leading-tight">
                            <span className="font-bold text-[#1e1b18] block">{check.label}</span>
                            <span className="text-[9px] text-[#7c7267]">{check.institution}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {item.verificationNotes && (
                      <p className="text-[11px] text-[#7c7267] italic mb-3">
                        {item.verificationNotes}
                      </p>
                    )}

                    {/* Interactive Actions depending on status */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[#ebdcd0]/50">
                      {item.status === 'en_revision' && (
                        <>
                          <button
                            type="button"
                            disabled={isScanning}
                            onClick={() => handleRunLegalScan(item, false)}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-3 rounded-xl text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            Verificar Legalidad y Aprobar
                          </button>
                          <button
                            type="button"
                            disabled={isScanning}
                            onClick={() => handleRunLegalScan(item, true)}
                            className="bg-rose-100 hover:bg-rose-200 text-rose-800 py-2 px-3 rounded-xl text-[11px] font-bold transition-colors cursor-pointer"
                            title="Simular detección de robo o irregularidad"
                          >
                            Reportar Alerta
                          </button>
                        </>
                      )}

                      {item.status === 'aprobado' && (
                        <>
                          <button
                            type="button"
                            onClick={() => setSelectedCertificate(item)}
                            className="flex-1 bg-[#f7f1eb] hover:bg-[#ebdcd0] text-[#1e1b18] py-2 px-3 rounded-xl text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                            Expediente y Papeles
                          </button>
                          <button
                            type="button"
                            onClick={onNavigateToCatalog}
                            className="flex-1 bg-[#1e1b18] hover:bg-[#ff4d00] text-white py-2 px-3 rounded-xl text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            Ver en Catálogo
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      {item.status === 'observado' && (
                        <button
                          type="button"
                          onClick={() => handleRunLegalScan(item, false)}
                          className="w-full bg-white hover:bg-[#f7f1eb] text-[#7c7267] border border-[#ebdcd0] py-1.5 px-3 rounded-xl text-[10px] font-bold transition-colors cursor-pointer"
                        >
                          Reevaluar Documentación Subsanada
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Legal Verification Certificate Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 z-50 bg-[#1e1b18]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 border border-[#ebdcd0] shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#ebdcd0] pb-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="bg-emerald-100 text-emerald-700 p-2.5 rounded-2xl">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-emerald-700 block">
                    Expediente Completo Verificado • {selectedCertificate.city}
                  </span>
                  <h3 className="font-display font-black text-lg text-[#1e1b18] uppercase">
                    Ficha del Titular y Papeles en Regla
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="text-xs font-bold text-[#7c7267] hover:text-[#1e1b18] px-2.5 py-1 rounded-lg bg-[#f7f1eb]"
              >
                Cerrar
              </button>
            </div>

            {/* Owner Photo & Profile */}
            <div className="flex items-center gap-3.5 bg-[#fdfaf6] p-3.5 rounded-2xl border border-[#ebdcd0] mb-4">
              <img
                src={selectedCertificate.ownerPhoto}
                alt={selectedCertificate.ownerName}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-[#ff4d00]"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs">
                <span className="font-display font-black text-sm text-[#1e1b18] block uppercase">
                  {selectedCertificate.ownerName}
                </span>
                <span className="text-[#ff4d00] font-bold block">
                  {selectedCertificate.ownerOccupation} • {selectedCertificate.ownerWorkplace}
                </span>
                <span className="text-[11px] text-[#7c7267] block">
                  DNI: {selectedCertificate.ownerDni} • Domicilio: {selectedCertificate.ownerAddress}
                </span>
              </div>
            </div>

            <div className="bg-[#fdfaf6] rounded-2xl p-4 border border-[#ebdcd0] mb-4 text-xs flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="text-[#7c7267]">Vehículo y Sede:</span>
                <span className="font-bold text-[#1e1b18]">
                  {selectedCertificate.brand} {selectedCertificate.name} ({selectedCertificate.year}) — {selectedCertificate.city}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7c7267]">Tiempo de Alquiler:</span>
                <span className="font-bold text-[#1e1b18]">
                  {selectedCertificate.availabilityPeriod} ({selectedCertificate.minRentalDays} a {selectedCertificate.maxRentalDays} días)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7c7267]">Placa / Serie Chasis VIN:</span>
                <span className="font-mono font-bold text-[#ff4d00]">
                  {selectedCertificate.plateNumber} • {selectedCertificate.vinNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7c7267]">Partida Registral SUNARP:</span>
                <span className="font-mono font-bold text-[#1e1b18]">{selectedCertificate.propertyCardNumber}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 mb-6">
              {selectedCertificate.legalChecks.map((c) => (
                <div key={c.code} className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3 flex items-start gap-2.5 text-xs">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#1e1b18] block">
                      {c.label} — {c.institution}
                    </span>
                    <span className="text-[11px] text-[#7c7267]">{c.detail}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              className="w-full bg-[#1e1b18] hover:bg-[#ff4d00] text-white py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
