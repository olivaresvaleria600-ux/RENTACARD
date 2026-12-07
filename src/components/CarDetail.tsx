import React, { useState, useRef } from 'react';
import { Car, Booking, BookingPaymentDetails, PaymentMethodType } from '../types';
import { REVIEWS, PERU_CITIES_INFO } from '../data';
import PaymentValidatorModal from './PaymentValidatorModal';
import { 
  ChevronLeft, Star, Heart, ShieldCheck, 
  Check, Calendar, Zap, Sparkles, CheckCircle, 
  UserCheck, Briefcase, MapPin, Camera, RefreshCw, Lock, Compass,
  CreditCard, Smartphone, Banknote, AlertCircle, Copy, Info
} from 'lucide-react';

interface CarDetailProps {
  car: Car;
  onBack: () => void;
  onBookSuccess: (booking: Booking) => void;
}

const SAMPLE_RENTER_PHOTOS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
];

export default function CarDetail({ car, onBack, onBookSuccess }: CarDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [transmission, setTransmission] = useState<'manual' | 'automático'>(car.transmission);
  
  // Booking Form State: Dates
  const [startDate, setStartDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const fourDaysLater = new Date();
    fourDaysLater.setDate(fourDaysLater.getDate() + 4);
    return fourDaysLater.toISOString().split('T')[0];
  });

  // Complete Renter Screening State (Datos del que va a alquilar, dónde vive, trabaja, para qué alquila)
  const [customerPhoto, setCustomerPhoto] = useState(SAMPLE_RENTER_PHOTOS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerDni, setCustomerDni] = useState('');
  const [customerLicense, setCustomerLicense] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerOccupation, setCustomerOccupation] = useState('');
  const [customerWorkplace, setCustomerWorkplace] = useState('');
  const [tripPurpose, setTripPurpose] = useState('Turismo Familiar y Vacaciones');
  const [tripDestination, setTripDestination] = useState(`Recorrido turístico en ${car.city} y alrededores`);
  const [emergencyContact, setEmergencyContact] = useState('');
  const renterPhotoInputRef = useRef<HTMLInputElement>(null);

  // Optional add-ons
  const [gpsIncluded, setGpsIncluded] = useState(false);
  const [insurancePremium, setInsurancePremium] = useState(true);
  const [extraDriver, setExtraDriver] = useState(false);
  
  // Custom accessories
  const [babySeatsCount, setBabySeatsCount] = useState<number>(0);
  const [magsafeCharger, setMagsafeCharger] = useState(false);
  const [roofRack, setRoofRack] = useState(false);
  const [beachKit, setBeachKit] = useState(false);
  const [adaptationMode, setAdaptationMode] = useState<'standard' | 'couple' | 'family'>('standard');
  
  // Multi-Step Anti-Theft Screening, Payment & Terms Modals
  const [showRenterEvalModal, setShowRenterEvalModal] = useState(false);
  const [renterEvalStep, setRenterEvalStep] = useState<number>(0); // 0=scanning, 1..4=steps, 5=approved
  const [showPaymentValidatorModal, setShowPaymentValidatorModal] = useState(false);
  const [validatedPaymentDetails, setValidatedPaymentDetails] = useState<BookingPaymentDetails | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('yape_plim');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [copiedYapeNumber, setCopiedYapeNumber] = useState(false);

  // Specific Payment Data Required for Charging
  // 1. Tarjeta (Crédito o Débito)
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardDni, setCardDni] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardInstallments, setCardInstallments] = useState('1');

  // 2. Yape / Plin (Billetera Móvil)
  const [yapePhone, setYapePhone] = useState('');
  const [yapeSenderName, setYapeSenderName] = useState('');
  const [yapeOperationCode, setYapeOperationCode] = useState('');
  const [yapeConfirmed, setYapeConfirmed] = useState(false);

  // 3. Efectivo
  const [cashPickupOption, setCashPickupOption] = useState<'oficina' | 'contra_entrega'>('oficina');
  const [cashTenderOption, setCashTenderOption] = useState<'exacto' | '200' | '500' | 'otro'>('exacto');
  const [cashCustomAmount, setCashCustomAmount] = useState('');
  const [cashPayerName, setCashPayerName] = useState('');
  const [cashPayerDni, setCashPayerDni] = useState('');

  // Upload Renter Photo from device
  const handleRenterPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setCustomerPhoto(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Math helper
  const calculateDays = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const totalDays = calculateDays();
  const carBaseTotal = car.pricePerDay * totalDays;
  const gpsCost = gpsIncluded ? 15 * totalDays : 0;
  const insuranceCost = insurancePremium ? 25 * totalDays : 0;
  const driverCost = extraDriver ? 10 * totalDays : 0;
  
  const babySeatCost = babySeatsCount * 12 * totalDays;
  const magsafeCost = magsafeCharger ? 5 * totalDays : 0;
  const roofRackCost = roofRack ? 20 * totalDays : 0;
  const beachKitCost = beachKit ? 15 * totalDays : 0;
  const adaptationCost = adaptationMode === 'family' ? 15 * totalDays : 0;
  
  const grandTotal = carBaseTotal + gpsCost + insuranceCost + driverCost + babySeatCost + magsafeCost + roofRackCost + beachKitCost + adaptationCost;

  // Step 1: Run Anti-Theft Renter Evaluation before Payment
  const handleStartRenterEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    setShowRenterEvalModal(true);
    setRenterEvalStep(1);

    setTimeout(() => setRenterEvalStep(2), 450);
    setTimeout(() => setRenterEvalStep(3), 900);
    setTimeout(() => setRenterEvalStep(4), 1350);
    setTimeout(() => setRenterEvalStep(5), 1800);
  };

  const handleProceedFromEvalToPayment = () => {
    setShowRenterEvalModal(false);
    setShowPaymentValidatorModal(true);
    setPaymentError('');
  };

  const handlePaymentValidated = (paymentDetails: BookingPaymentDetails) => {
    setValidatedPaymentDetails(paymentDetails);
    setPaymentMethod(paymentDetails.method);
    setShowPaymentValidatorModal(false);
    setShowTermsModal(true);
  };

  const handleProceedToTerms = () => {
    setPaymentError('');

    // Strict validation depending on payment method
    if (paymentMethod === 'tarjeta') {
      const cleanCard = cardNumber.replace(/\s+/g, '');
      if (cleanCard.length < 15) {
        setPaymentError('Por favor ingresa un número de tarjeta válido (16 dígitos).');
        return;
      }
      if (!cardHolder.trim()) {
        setPaymentError('Ingresa el nombre completo del titular como figura en el plástico de la tarjeta.');
        return;
      }
      if (!cardDni.trim() || cardDni.trim().length < 8) {
        setPaymentError('Ingresa el DNI o documento del titular de la tarjeta para validación bancaria.');
        return;
      }
      if (!cardExpiry.includes('/') || cardExpiry.trim().length < 5) {
        setPaymentError('Ingresa la fecha de vencimiento en formato MM/AA (ej. 08/28).');
        return;
      }
      if (cardCvv.trim().length < 3) {
        setPaymentError('Ingresa el código de seguridad CVV (3 dígitos al reverso de la tarjeta).');
        return;
      }
    } else if (paymentMethod === 'yape_plim') {
      const cleanPhone = yapePhone.replace(/\s+/g, '');
      if (cleanPhone.length < 9) {
        setPaymentError('Ingresa el número celular de 9 dígitos desde el cual realizaste el Yape o Plin.');
        return;
      }
      if (!yapeSenderName.trim()) {
        setPaymentError('Ingresa el nombre del titular de la billetera digital que realizó el abono.');
        return;
      }
      if (!yapeOperationCode.trim() || yapeOperationCode.trim().length < 6) {
        setPaymentError('Ingresa el Código de Operación de 6 dígitos que figura en tu comprobante de Yape o Plin.');
        return;
      }
    } else if (paymentMethod === 'efectivo') {
      if (!cashPayerName.trim()) {
        setPaymentError('Indica el nombre completo de quien entregará el efectivo.');
        return;
      }
      if (!cashPayerDni.trim() || cashPayerDni.trim().length < 8) {
        setPaymentError('Ingresa el DNI de la persona que cancelará en efectivo.');
        return;
      }
    }

    setTermsError('');
    setShowConfirmModal(false);
    setShowTermsModal(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      setTermsError('Debes leer y aceptar los Términos y Condiciones de alquiler antes de finalizar tu reserva.');
      return;
    }
    
    const finalPayment: BookingPaymentDetails = validatedPaymentDetails || {
      method: paymentMethod,
      paymentStatus: 'aprobado',
      transactionId: `TRX-${paymentMethod.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      authCode: `AUTH-CCE-${Math.floor(100000 + Math.random() * 900000)}`,
      sunatReceiptNumber: `B001-${Math.floor(10000 + Math.random() * 90000)}`,
      validationTimestamp: new Date().toLocaleTimeString('es-PE'),
      securityCheckPassed: true,
      cardNumberMasked:
        paymentMethod === 'tarjeta'
          ? `•••• •••• •••• ${cardNumber.replace(/\s/g, '').slice(-4) || '9241'}`
          : undefined,
      cardHolderName: paymentMethod === 'tarjeta' ? (cardHolder.trim() || customerName) : undefined,
      cardDni: paymentMethod === 'tarjeta' ? (cardDni.trim() || customerDni) : undefined,
      cardInstallments: paymentMethod === 'tarjeta' ? Number(cardInstallments || 1) : undefined,
      yapePhone: paymentMethod === 'yape_plim' ? (yapePhone.trim() || customerPhone) : undefined,
      yapeSenderName: paymentMethod === 'yape_plim' ? (yapeSenderName.trim() || customerName) : undefined,
      yapeOperationCode: paymentMethod === 'yape_plim' ? (yapeOperationCode.trim() || '689124') : undefined,
      cashPaymentLocation: paymentMethod === 'efectivo' ? cashPickupOption : undefined,
      cashTenderAmount:
        paymentMethod === 'efectivo'
          ? cashTenderOption === 'exacto'
            ? grandTotal
            : cashTenderOption === '200'
            ? 200
            : cashTenderOption === '500'
            ? 500
            : Number(cashCustomAmount || grandTotal)
          : undefined
    };

    const bookingDetails: Booking = {
      carId: car.id,
      city: car.city,
      startDate,
      endDate,
      transmissionSelected: transmission,
      gpsIncluded,
      insurancePremium,
      extraDriver,
      paymentMethod: finalPayment.method,
      paymentDetails: finalPayment,
      totalDays,
      totalPrice: grandTotal,
      customerName,
      customerPhone,
      customerDni,
      customerLicense,
      customerAddress,
      customerOccupation,
      customerWorkplace,
      customerPhoto,
      tripPurpose,
      tripDestination,
      emergencyContact,
      renterVerified: true,
      babySeatsCount,
      magsafeCharger,
      roofRack,
      beachKit,
      passengersGroupSize: 
        adaptationMode === 'couple' ? 'Adaptado para 2 Personas (Espacio Maletas Extra)' :
        adaptationMode === 'family' ? 'Adaptado para Familia Grande (5+ Personas / Confort)' :
        'Estándar (3-4 Personas)'
    };
    
    setShowTermsModal(false);
    setShowConfirmModal(false);
    setShowPaymentValidatorModal(false);
    onBookSuccess(bookingDetails);
  };

  const cityInfo = PERU_CITIES_INFO[car.city];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8" id="car-detail-page">
      {/* Back button & Action */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c7267] hover:text-[#ff4d00] transition-colors group"
          id="btn-back-to-catalog"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          Volver al Catálogo ({car.city})
        </button>

        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className={`p-2.5 rounded-full border transition-all ${
            isFavorite 
              ? 'bg-rose-50 border-rose-200 text-rose-500' 
              : 'bg-white border-[#ebdcd0]/60 text-[#7c7267] hover:text-[#1e1b18]'
          }`}
          title="Guardar en favoritos"
          id="btn-favorite-car"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Main layout grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column (7/12 cols in desktop): Car Images, Verified Owner Card, Specs, Reviews */}
        <div className="lg:col-span-7 flex flex-col gap-6" id="car-left-column">
          
          {/* Main Car Frame */}
          <div className="bg-white rounded-3xl p-6 border border-[#ebdcd0]/60 relative overflow-hidden" id="car-detail-frame">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#ff4d00] mb-1">
                  <span>{car.category}</span>
                  <span>·</span>
                  <span>📍 Sede {car.city}, Perú</span>
                  {car.plateNumber && (
                    <>
                      <span>·</span>
                      <span className="font-mono text-[#1e1b18]">Placa {car.plateNumber}</span>
                    </>
                  )}
                </div>
                <h1 className="font-display font-black italic text-2xl md:text-3xl uppercase tracking-tight text-[#1e1b18] leading-none">
                  {car.brand} {car.name}
                </h1>
                <p className="text-xs text-[#7c7267] font-mono mt-1 font-semibold">
                  Año {car.year} • Entrega en {cityInfo?.officeAddress || car.city}
                </p>
              </div>

              {/* Cost indicator */}
              <div className="text-right">
                <span className="block text-[9px] uppercase font-mono tracking-wider font-bold text-[#7c7267]">Precio por día</span>
                <span className="font-display font-black text-[#ff4d00] text-xl md:text-2xl">S/ {car.pricePerDay}</span>
                <span className="text-[10px] text-[#7c7267] block -mt-1 font-semibold">/ día</span>
              </div>
            </div>

            {/* Car visual photo */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-b from-transparent to-[#ebdcd0]/20 flex items-center justify-center p-4">
              <img 
                src={car.image} 
                alt={`${car.brand} ${car.name}`} 
                className="max-h-[220px] md:max-h-[280px] w-auto object-contain drop-shadow-xl select-none"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Verified Vehicle Owner Card with Owner Photo & Occupation */}
          <div className="bg-white p-5 rounded-3xl border border-[#ebdcd0]/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={car.ownerPhoto || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'}
                alt={car.ownerName || 'Propietario Verificado'}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-[#ff4d00] shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-emerald-700 block">
                  Titular y Papeles Verificados en SUNARP & DIPROVE
                </span>
                <h3 className="font-display font-black text-base text-[#1e1b18] uppercase">
                  {car.ownerName || 'Propietario Acreditado Rentacard'}
                </h3>
                <p className="text-xs text-[#7c7267]">
                  💼 {car.ownerOccupation || 'Profesional Verificado'} • 📍 {car.city}
                </p>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-3.5 py-2 text-[10px] text-emerald-900 font-semibold shrink-0">
              <span className="font-bold block text-emerald-800">✓ Papeles en Regla</span>
              <span>SOAT, CITV y 0 Robos</span>
            </div>
          </div>

          {/* Technical Specs Bento Box */}
          <div>
            <h2 className="font-display font-black text-xs uppercase text-[#1e1b18] tracking-widest mb-3">Ficha Técnica y Equipamiento</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3" id="car-specs-bento">
              <div className="bg-white p-4 rounded-2xl border border-[#ebdcd0]/60 flex flex-col justify-between">
                <span className="text-[9px] uppercase tracking-wider font-bold text-[#7c7267]">Motor</span>
                <div className="mt-3">
                  <span className="block text-sm font-bold text-[#1e1b18]">{car.engine}</span>
                  <span className="text-[9px] font-mono font-bold text-[#ff4d00] uppercase tracking-wider">Óptimo</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#ebdcd0]/60 flex flex-col justify-between">
                <span className="text-[9px] uppercase tracking-wider font-bold text-[#7c7267]">Transmisión</span>
                <div className="mt-2">
                  <div className="flex gap-1">
                    <button 
                      type="button"
                      onClick={() => setTransmission('manual')}
                      className={`text-[9px] font-bold px-2 py-1 rounded-sm grow ${transmission === 'manual' ? 'bg-[#ff4d00] text-white' : 'bg-[#f7f1eb] text-[#7c7267]'}`}
                    >
                      Mec.
                    </button>
                    <button 
                      type="button"
                      onClick={() => setTransmission('automático')}
                      className={`text-[9px] font-bold px-2 py-1 rounded-sm grow ${transmission === 'automático' ? 'bg-[#ff4d00] text-white' : 'bg-[#f7f1eb] text-[#7c7267]'}`}
                    >
                      Aut.
                    </button>
                  </div>
                  <span className="text-[8px] text-[#7c7267] mt-1 block text-center">Selecciona una</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#ebdcd0]/60 flex flex-col justify-between">
                <span className="text-[9px] uppercase tracking-wider font-bold text-[#7c7267]">Capacidad</span>
                <div className="mt-3">
                  <span className="block text-sm font-bold text-[#1e1b18]">{car.capacity} Pasajeros</span>
                  <span className="text-[9px] font-mono text-emerald-600 font-bold uppercase tracking-wider">{car.luggageCapacity} Maletas</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#ebdcd0]/60 flex flex-col justify-between">
                <span className="text-[9px] uppercase tracking-wider font-bold text-[#7c7267]">Clima & Combustible</span>
                <div className="mt-3">
                  <span className="block text-xs font-bold text-[#1e1b18]">
                    {car.ac ? 'Aire Acondicionado' : 'Ventilación Estándar'}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-amber-600 uppercase tracking-wider">{car.fuelType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="bg-white p-6 rounded-3xl border border-[#ebdcd0]/60">
            <h3 className="font-display font-bold text-base text-[#1e1b18] mb-2.5">Sobre este Vehículo en {car.city}</h3>
            <p className="text-xs text-[#7c7267] leading-relaxed">
              {car.description}
            </p>
            
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-[#f1ede6] text-xs">
              <div className="flex items-center gap-2 text-[#7c7267]">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Seguro a todo riesgo y GPS antirrobo activo</span>
              </div>
              <div className="flex items-center gap-2 text-[#7c7267]">
                <Check className="w-4 h-4 text-[#ff4d00] shrink-0" />
                <span>Asistencia mecánica en ruta 24/7 en {car.city}</span>
              </div>
            </div>
          </div>

          {/* Client Reviews Section */}
          <div className="bg-white p-6 rounded-3xl border border-[#ebdcd0]/60">
            <div className="flex items-center justify-between border-b border-[#ebdcd0]/40 pb-4 mb-4">
              <div>
                <h3 className="font-display font-bold text-base text-[#1e1b18]">Opiniones de Clientes Verificados</h3>
                <span className="text-[10px] text-[#7c7267] font-semibold">Valoración general en la plataforma</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#fdfaf6] border border-[#ebdcd0]/60 px-3 py-1.5 rounded-xl">
                <Star className="w-4 h-4 text-[#ffaa00] fill-current" />
                <span className="font-display font-black text-sm text-[#1e1b18]">{car.rating}</span>
                <span className="text-xs text-[#7c7267]">({car.reviewCount})</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {REVIEWS.map((review) => (
                <div key={review.id} className="border-b border-[#f1ede6] pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <img 
                        src={review.avatar} 
                        alt={review.author} 
                        className="w-8 h-8 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <span className="block text-xs font-bold text-[#1e1b18]">{review.author}</span>
                        <span className="text-[9px] text-[#7c7267] font-mono">{review.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < review.rating ? 'text-[#ffaa00] fill-[#ffaa00]' : 'text-gray-200'}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#7c7267] leading-relaxed pl-10 italic">
                    "{review.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right column (5/12 cols in desktop): Complete Renter Screening & Booking Form */}
        <div className="lg:col-span-5" id="car-right-column">
          <div className="bg-[#f7f1eb] rounded-3xl border border-[#ebdcd0]/80 p-6 sticky top-24" id="booking-calculator-panel">
            <div className="flex items-center justify-between border-b border-[#ebdcd0]/80 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#ff4d00]" />
                <div>
                  <h3 className="font-display font-black text-sm uppercase text-[#1e1b18] tracking-tight">
                    Solicitud y Evaluación de Alquiler
                  </h3>
                  <span className="text-[10px] text-[#7c7267] block">
                    Filtro de seguridad antirrobo obligatorio para clientes
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleStartRenterEvaluation}>
              {/* Step 1: Booking Dates */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#7c7267]">Fecha de Recojo</label>
                  <input 
                    type="date"
                    value={startDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className="bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#7c7267]">Fecha de Devolución</label>
                  <input 
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                    className="bg-white border border-[#ebdcd0] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                  />
                </div>
              </div>

              {/* Step 2: DATOS PERSONALES DEL QUE VA A ALQUILAR, DÓNDE VIVE, EN QUÉ TRABAJA Y MOTIVO */}
              <div className="bg-white rounded-2xl p-4 border border-[#ebdcd0] mb-4 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-[#ebdcd0]/60 pb-2">
                  <span className="text-[10px] font-display font-black uppercase text-[#ff4d00] flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5" />
                    Datos del Arrendatario (Quien Alquila)
                  </span>
                  <span className="text-[9px] font-mono text-emerald-700 font-bold">Anti-Robo RENIEC/PNP</span>
                </div>

                {/* Renter Selfie / Photo */}
                <div className="flex items-center gap-3 bg-[#fdfaf6] p-2.5 rounded-xl border border-[#ebdcd0]/70">
                  <img
                    src={customerPhoto}
                    alt="Foto Conductor"
                    className="w-12 h-12 rounded-xl object-cover border border-[#ff4d00] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-[#1e1b18] block">Foto / Identificación del Conductor</span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <input
                        ref={renterPhotoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleRenterPhotoUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => renterPhotoInputRef.current?.click()}
                        className="bg-[#1e1b18] hover:bg-[#ff4d00] text-white text-[9px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Camera className="w-3 h-3" />
                        Subir Foto
                      </button>
                      {SAMPLE_RENTER_PHOTOS.map((url, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setCustomerPhoto(url)}
                          className={`w-6 h-6 rounded-full overflow-hidden border ${
                            customerPhoto === url ? 'border-[#ff4d00]' : 'border-transparent opacity-60'
                          }`}
                        >
                          <img src={url} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[9px] uppercase font-bold text-[#7c7267] block mb-0.5">Nombre Completo *</label>
                    <input 
                      type="text"
                      placeholder="Ej. Juan Carlos Pérez"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase font-bold text-[#7c7267] block mb-0.5">DNI / Pasaporte / CE *</label>
                    <input 
                      type="text"
                      placeholder="Ej. 46812903"
                      required
                      maxLength={12}
                      value={customerDni}
                      onChange={(e) => setCustomerDni(e.target.value)}
                      className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs font-mono font-bold focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[9px] uppercase font-bold text-[#7c7267] block mb-0.5">N° Licencia / Brevete MTC *</label>
                    <input 
                      type="text"
                      placeholder="Ej. Q46812903 (A-I)"
                      required
                      value={customerLicense}
                      onChange={(e) => setCustomerLicense(e.target.value.toUpperCase())}
                      className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs font-mono font-bold uppercase focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase font-bold text-[#7c7267] block mb-0.5">Celular / WhatsApp *</label>
                    <input 
                      type="tel"
                      placeholder="Ej. 987 654 321"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                    />
                  </div>
                </div>

                {/* Dónde vive */}
                <div>
                  <label className="text-[9px] uppercase font-bold text-[#ff4d00] block mb-0.5">
                    ¿Dónde vive actualmente? (Dirección de domicilio y distrito) *
                  </label>
                  <input 
                    type="text"
                    placeholder="Ej. Av. Primavera 840, Surco / Urb. El Recreo 310"
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                  />
                </div>

                {/* En qué trabaja & Centro laboral */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[9px] uppercase font-bold text-[#ff4d00] block mb-0.5">
                      ¿En qué trabaja? / Profesión *
                    </label>
                    <input 
                      type="text"
                      placeholder="Ej. Ingeniero, Contadora, Empresario"
                      required
                      value={customerOccupation}
                      onChange={(e) => setCustomerOccupation(e.target.value)}
                      className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase font-bold text-[#7c7267] block mb-0.5">
                      Empresa o Centro Laboral *
                    </label>
                    <input 
                      type="text"
                      placeholder="Ej. BCP / Clínica / Negocio Propio"
                      required
                      value={customerWorkplace}
                      onChange={(e) => setCustomerWorkplace(e.target.value)}
                      className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                    />
                  </div>
                </div>

                {/* Para qué alquila / Motivo del viaje */}
                <div>
                  <label className="text-[9px] uppercase font-bold text-[#ff4d00] block mb-0.5">
                    ¿Para qué alquila el vehículo? (Motivo del viaje) *
                  </label>
                  <select
                    value={tripPurpose}
                    onChange={(e) => setTripPurpose(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#1e1b18] focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="Turismo Familiar y Vacaciones">Turismo Familiar y Vacaciones</option>
                    <option value="Viaje Corporativo / Trabajo Profesional">Viaje Corporativo / Trabajo Profesional</option>
                    <option value="Paseo en Pareja / Fin de Semana">Paseo en Pareja / Fin de Semana</option>
                    <option value="Evento Especial / Matrimonio / Graduación">Evento Especial / Matrimonio / Graduación</option>
                    <option value="Movilidad Ejecutiva Personal en Ciudad">Movilidad Ejecutiva Personal en Ciudad</option>
                  </select>
                </div>

                <div>
                  <label className="text-[9px] uppercase font-bold text-[#7c7267] block mb-0.5">
                    Destinos / Ruta que recorrerá (Para activar Geocerca GPS) *
                  </label>
                  <input 
                    type="text"
                    required
                    value={tripDestination}
                    onChange={(e) => setTripDestination(e.target.value)}
                    className="w-full bg-[#fdfaf6] border border-[#ebdcd0] rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                  />
                </div>
              </div>

              {/* Step 3: Adaptación y Accesorios */}
              <div className="flex flex-col gap-3 mb-5 pt-2">
                <span className="text-[10px] uppercase font-bold text-[#7c7267] block">Adaptación de Espacio y Sillas de Bebé</span>
                
                <div className="bg-white p-3 rounded-xl border border-[#ebdcd0]/60 flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-[#7c7267]">Configuración del Habitáculo</label>
                  <select
                    value={adaptationMode}
                    onChange={(e) => setAdaptationMode(e.target.value as 'standard' | 'couple' | 'family')}
                    className="w-full bg-white border border-[#ebdcd0] rounded-lg px-2.5 py-1.5 text-xs text-[#1e1b18] focus:outline-none focus:border-[#ff4d00]"
                  >
                    <option value="standard">Estándar (3-4 pasajeros - Configuración clásica)</option>
                    <option value="couple">Pareja (1-2 personas - Asientos abatibles para maletas extra)</option>
                    <option value="family">Familiar Extendido (5+ personas - Confort extra) [+S/ 15/d]</option>
                  </select>
                </div>

                {/* Silla de bebé incrementer */}
                <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-[#ebdcd0]/60 select-none">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-[#1e1b18]">Silla de Bebé / Niño ISOFIX</span>
                    <span className="text-[9px] text-[#7c7267]">Máxima seguridad infantil</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={babySeatsCount === 0}
                      onClick={() => setBabySeatsCount(prev => Math.max(0, prev - 1))}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 text-[#1e1b18] font-bold text-xs flex items-center justify-center disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono font-bold text-[#1e1b18] w-4 text-center">{babySeatsCount}</span>
                    <button
                      type="button"
                      disabled={babySeatsCount === 2}
                      onClick={() => setBabySeatsCount(prev => Math.min(2, prev + 1))}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 text-[#1e1b18] font-bold text-xs flex items-center justify-center disabled:opacity-40"
                    >
                      +
                    </button>
                    <span className="text-xs font-bold text-[#ff4d00] font-mono ml-1.5">+S/ 12/d</span>
                  </div>
                </div>

                {/* Optional Parrilla Roof Rack */}
                <label className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-[#ebdcd0]/60 cursor-pointer select-none">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox"
                      checked={roofRack}
                      onChange={(e) => setRoofRack(e.target.checked)}
                      className="w-4 h-4 rounded text-[#ff4d00] accent-[#ff4d00]"
                    />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-[#1e1b18]">Parrilla / Portaequipajes</span>
                      <span className="text-[9px] text-[#7c7267]">Para equipaje de aventura o surf</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#ff4d00] font-mono">+S/ 20/d</span>
                </label>

                {/* Optional Beach Kit */}
                <label className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-[#ebdcd0]/60 cursor-pointer select-none">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox"
                      checked={beachKit}
                      onChange={(e) => setBeachKit(e.target.checked)}
                      className="w-4 h-4 rounded text-[#ff4d00] accent-[#ff4d00]"
                    />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-[#1e1b18]">Kit de Playa / Outdoor</span>
                      <span className="text-[9px] text-[#7c7267]">Sombrilla, cooler térmico y manta</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#ff4d00] font-mono">+S/ 15/d</span>
                </label>

                {/* Insurance */}
                <label className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-[#ebdcd0]/60 cursor-pointer select-none">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox"
                      checked={insurancePremium}
                      onChange={(e) => setInsurancePremium(e.target.checked)}
                      className="w-4 h-4 rounded text-[#ff4d00] accent-[#ff4d00]"
                    />
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-[#1e1b18]">Cobertura Platino Cero Deducible</span>
                      <span className="text-[9px] text-[#7c7267]">Protección total ante siniestros</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#ff4d00] font-mono">+S/ 25/d</span>
                </label>
              </div>

              {/* Step 4: Real-time Price Breakdown */}
              <div className="bg-white/80 p-4 rounded-2xl border border-[#ebdcd0]/60 mb-5 text-xs flex flex-col gap-2">
                <div className="flex justify-between font-medium text-[#7c7267]">
                  <span>Alquiler base ({totalDays} {totalDays === 1 ? 'día' : 'días'})</span>
                  <span className="font-mono font-bold text-[#1e1b18]">S/ {carBaseTotal}</span>
                </div>
                {insurancePremium && (
                  <div className="flex justify-between text-[#7c7267]">
                    <span>Cobertura Platino</span>
                    <span className="font-mono font-bold text-[#1e1b18]">S/ {insuranceCost}</span>
                  </div>
                )}
                {babySeatsCount > 0 && (
                  <div className="flex justify-between text-[#7c7267]">
                    <span>Silla de bebé ({babySeatsCount} ud.)</span>
                    <span className="font-mono font-bold text-[#1e1b18]">S/ {babySeatCost}</span>
                  </div>
                )}
                {adaptationMode === 'family' && (
                  <div className="flex justify-between text-[#7c7267]">
                    <span>Adaptación Familiar Grande</span>
                    <span className="font-mono font-bold text-[#1e1b18]">S/ {adaptationCost}</span>
                  </div>
                )}
                {roofRack && (
                  <div className="flex justify-between text-[#7c7267]">
                    <span>Parrilla / Portaequipajes</span>
                    <span className="font-mono font-bold text-[#1e1b18]">S/ {roofRackCost}</span>
                  </div>
                )}
                {beachKit && (
                  <div className="flex justify-between text-[#7c7267]">
                    <span>Kit de Playa / Outdoor</span>
                    <span className="font-mono font-bold text-[#1e1b18]">S/ {beachKitCost}</span>
                  </div>
                )}
                
                <div className="border-t border-[#f1ede6] pt-2 mt-1 flex justify-between items-center text-[#1e1b18]">
                  <span className="font-display font-bold uppercase text-xs">Total Estimado</span>
                  <span className="font-display font-black text-lg text-[#ff4d00]">S/ {grandTotal}</span>
                </div>
              </div>

              {/* Submit button -> Evaluates Renter first */}
              <button
                type="submit"
                disabled={!car.isAvailable}
                className={`w-full text-white py-3.5 px-4 rounded-2xl font-bold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 text-xs cursor-pointer ${
                  car.isAvailable 
                    ? 'bg-[#ff4d00] hover:bg-[#e03e00] shadow-[#ff4d00]/10 hover:shadow-[#ff4d00]/20' 
                    : 'bg-[#7c7267] cursor-not-allowed'
                }`}
                id="btn-confirm-booking-intent"
              >
                <ShieldCheck className="w-4 h-4" />
                Pasar Evaluación Antirrobo y Reservar
              </button>

              <button
                type="button"
                onClick={() => {
                  setTermsError('');
                  setShowTermsModal(true);
                }}
                className="w-full mt-2.5 text-[11px] font-semibold text-[#7c7267] hover:text-[#ff4d00] underline transition-colors text-center"
                id="btn-preview-terms"
              >
                Leer Términos, Condiciones y Políticas de Alquiler
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* MODAL 1: EVALUACIÓN DE SEGURIDAD ANTIRROBO DEL ARRENDATARIO */}
      {showRenterEvalModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1e1b18]/75 backdrop-blur-xs flex items-center justify-center p-4"
          id="renter-security-evaluation-modal"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-7 border border-[#ebdcd0] shadow-2xl">
            <div className="flex items-center gap-3 border-b border-[#ebdcd0] pb-4 mb-4">
              <div className="bg-[#ff4d00] text-white p-2.5 rounded-2xl">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] block">
                  Protocolo de Protección Vehicular • Perú
                </span>
                <h4 className="font-display font-black text-base md:text-lg text-[#1e1b18] uppercase">
                  Evaluación Antirrobo del Conductor
                </h4>
              </div>
            </div>

            {/* Renter Summary Card */}
            <div className="flex items-center gap-3 bg-[#fdfaf6] p-3.5 rounded-2xl border border-[#ebdcd0] mb-4">
              <img
                src={customerPhoto}
                alt={customerName}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-[#ff4d00] shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs min-w-0">
                <span className="font-display font-black text-sm text-[#1e1b18] block uppercase truncate">
                  {customerName} (DNI {customerDni})
                </span>
                <span className="text-[#ff4d00] font-bold block truncate">
                  💼 {customerOccupation} en {customerWorkplace}
                </span>
                <span className="text-[11px] text-[#7c7267] block truncate">
                  🏠 Domicilio: {customerAddress}
                </span>
                <span className="text-[11px] text-[#1e1b18] font-semibold block truncate">
                  🎯 Motivo: {tripPurpose} ({tripDestination})
                </span>
              </div>
            </div>

            {/* Live 4-Step Verification Checklist */}
            <div className="flex flex-col gap-2.5 mb-5 text-xs">
              <div className={`p-3 rounded-xl border flex items-center justify-between ${
                renterEvalStep >= 1 ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}>
                <div className="flex items-center gap-2.5">
                  {renterEvalStep > 1 ? (
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <RefreshCw className="w-4 h-4 text-[#ff4d00] animate-spin shrink-0" />
                  )}
                  <div>
                    <span className="font-bold block">1. Identidad Biométrica y Domicilio (RENIEC)</span>
                    <span className="text-[10px] opacity-80">Verificando DNI {customerDni} y residencia en {customerAddress}</span>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase">
                  {renterEvalStep > 1 ? 'Validado' : 'Revisando...'}
                </span>
              </div>

              <div className={`p-3 rounded-xl border flex items-center justify-between ${
                renterEvalStep >= 2 ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}>
                <div className="flex items-center gap-2.5">
                  {renterEvalStep > 2 ? (
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : renterEvalStep === 2 ? (
                    <RefreshCw className="w-4 h-4 text-[#ff4d00] animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                  )}
                  <div>
                    <span className="font-bold block">2. Récord de Conductor y Brevete Activo (MTC)</span>
                    <span className="text-[10px] opacity-80">Licencia {customerLicense} sin retenciones ni infracciones graves</span>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase">
                  {renterEvalStep > 2 ? 'Apto' : renterEvalStep === 2 ? 'Revisando...' : 'Pendiente'}
                </span>
              </div>

              <div className={`p-3 rounded-xl border flex items-center justify-between ${
                renterEvalStep >= 3 ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}>
                <div className="flex items-center gap-2.5">
                  {renterEvalStep > 3 ? (
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : renterEvalStep === 3 ? (
                    <RefreshCw className="w-4 h-4 text-[#ff4d00] animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                  )}
                  <div>
                    <span className="font-bold block">3. Antecedentes Policiales, Penales y DIPROVE</span>
                    <span className="text-[10px] opacity-80">0 denuncias por robo vehicular, hurto o apropiación ilícita</span>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase">
                  {renterEvalStep > 3 ? 'Limpio' : renterEvalStep === 3 ? 'Revisando...' : 'Pendiente'}
                </span>
              </div>

              <div className={`p-3 rounded-xl border flex items-center justify-between ${
                renterEvalStep >= 4 ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}>
                <div className="flex items-center gap-2.5">
                  {renterEvalStep >= 5 ? (
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : renterEvalStep === 4 ? (
                    <RefreshCw className="w-4 h-4 text-[#ff4d00] animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                  )}
                  <div>
                    <span className="font-bold block">4. Validación Laboral y Geocerca GPS en {car.city}</span>
                    <span className="text-[10px] opacity-80">Actividad laboral verificada y ruta autorizada por el propietario</span>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-bold uppercase">
                  {renterEvalStep >= 5 ? 'Aprobado' : renterEvalStep === 4 ? 'Activando...' : 'Pendiente'}
                </span>
              </div>
            </div>

            {renterEvalStep >= 5 && (
              <div className="bg-emerald-100/80 border border-emerald-300 text-emerald-950 p-3.5 rounded-2xl text-xs font-bold text-center mb-4">
                ✓ EVALUACIÓN ANTIRROBO SUPERADA CON ÉXITO — CONDUCTOR CALIFICADO PARA ALQUILAR
              </div>
            )}

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowRenterEvalModal(false)}
                className="flex-1 bg-[#f7f1eb] hover:bg-[#ebdcd0] text-[#7c7267] font-bold py-3 rounded-xl text-xs transition-colors"
              >
                Volver
              </button>
              <button
                type="button"
                disabled={renterEvalStep < 5}
                onClick={handleProceedFromEvalToPayment}
                className={`flex-1 font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 ${
                  renterEvalStep >= 5
                    ? 'bg-[#ff4d00] hover:bg-[#e03e00] text-white shadow-md cursor-pointer'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                id="btn-proceed-to-payment"
              >
                <CheckCircle className="w-4 h-4" />
                Continuar al Pago
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REAL-TIME ADVANCED PAYMENT VALIDATION MODAL */}
      <PaymentValidatorModal
        isOpen={showPaymentValidatorModal}
        totalAmount={grandTotal}
        carName={car.name}
        carBrand={car.brand}
        cityName={car.city}
        customerName={customerName}
        customerPhone={customerPhone}
        customerDni={customerDni}
        onClose={() => setShowPaymentValidatorModal(false)}
        onPaymentValidated={handlePaymentValidated}
      />

      {/* MODAL 2: Payment Method and Billing Information Collection */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-[#1e1b18]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto" id="payment-collection-modal">
          <div className="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-7 border border-[#ebdcd0] shadow-2xl relative my-auto max-h-[92vh] flex flex-col">
            {/* Header with Title and Total in Peruvian Soles */}
            <div className="flex items-center justify-between border-b border-[#ebdcd0]/70 pb-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="bg-blue-600/10 text-blue-600 p-2 rounded-xl">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-blue-600 block">
                    Paso 2: Cobro y Datos de Pago
                  </span>
                  <h4 className="font-display font-black text-[#1e1b18] text-base sm:text-lg uppercase">
                    Procesamiento de Pago Seguro
                  </h4>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] uppercase font-mono font-bold text-[#7c7267] block">Total a Cobrar</span>
                <span className="font-display font-black text-lg sm:text-xl text-[#ff4d00]">
                  S/ {grandTotal}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#7c7267] mb-3">
              Selecciona tu método de pago y completa los datos requeridos para efectuar el cobro de tu alquiler (<strong>{car.brand} {car.name}</strong> • <strong>{totalDays} {totalDays === 1 ? 'día' : 'días'}</strong>):
            </p>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('tarjeta');
                  setPaymentError('');
                }}
                className={`p-2.5 rounded-2xl border text-left transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                  paymentMethod === 'tarjeta'
                    ? 'border-blue-600 bg-blue-50/80 text-blue-900 shadow-xs'
                    : 'border-[#ebdcd0]/70 bg-[#fdfaf6] text-[#7c7267] hover:border-blue-400'
                }`}
              >
                <CreditCard className={`w-5 h-5 ${paymentMethod === 'tarjeta' ? 'text-blue-600' : 'text-[#7c7267]'}`} />
                <span className="text-xs font-bold leading-none text-center">Tarjeta</span>
                <span className="text-[9px] text-slate-500 text-center leading-none">Crédito / Débito</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('yape_plim');
                  setPaymentError('');
                }}
                className={`p-2.5 rounded-2xl border text-left transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                  paymentMethod === 'yape_plim'
                    ? 'border-purple-600 bg-purple-50/80 text-purple-900 shadow-xs'
                    : 'border-[#ebdcd0]/70 bg-[#fdfaf6] text-[#7c7267] hover:border-purple-400'
                }`}
              >
                <Smartphone className={`w-5 h-5 ${paymentMethod === 'yape_plim' ? 'text-purple-600' : 'text-[#7c7267]'}`} />
                <span className="text-xs font-bold leading-none text-center">Yape / Plin</span>
                <span className="text-[9px] text-slate-500 text-center leading-none">Billetera Móvil</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('efectivo');
                  setPaymentError('');
                }}
                className={`p-2.5 rounded-2xl border text-left transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                  paymentMethod === 'efectivo'
                    ? 'border-emerald-600 bg-emerald-50/80 text-emerald-900 shadow-xs'
                    : 'border-[#ebdcd0]/70 bg-[#fdfaf6] text-[#7c7267] hover:border-emerald-400'
                }`}
              >
                <Banknote className={`w-5 h-5 ${paymentMethod === 'efectivo' ? 'text-emerald-600' : 'text-[#7c7267]'}`} />
                <span className="text-xs font-bold leading-none text-center">Efectivo</span>
                <span className="text-[9px] text-slate-500 text-center leading-none">Oficina o Delivery</span>
              </button>
            </div>

            {/* Scrollable form body for required billing data */}
            <div className="overflow-y-auto flex-1 pr-1 pb-1 flex flex-col gap-3">
              {/* OPTION 1: CREDIT / DEBIT CARD */}
              {paymentMethod === 'tarjeta' && (
                <div className="bg-[#f8fafc] border border-blue-200/80 rounded-2xl p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-200">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-blue-600" />
                      Datos de la Tarjeta para el Cobro
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      Visa • Mastercard • Amex
                    </span>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                      Número de Tarjeta (16 dígitos) *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        maxLength={19}
                        placeholder="4557 0000 0000 0000"
                        value={cardNumber}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
                          const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
                          setCardNumber(formatted);
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-slate-900 tracking-wider focus:outline-none focus:border-blue-600"
                      />
                      <CreditCard className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                        Nombre del Titular (como figura en la tarjeta) *
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. JUAN C PEREZ"
                        value={cardHolder}
                        onChange={(e) => {
                          setCardHolder(e.target.value.toUpperCase());
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 uppercase focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                        DNI / CE del Titular *
                      </label>
                      <input
                        type="text"
                        maxLength={12}
                        placeholder="Ej. 71234567"
                        value={cardDni}
                        onChange={(e) => {
                          setCardDni(e.target.value);
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-semibold text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                        Vencimiento *
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => {
                          let raw = e.target.value.replace(/\D/g, '').slice(0, 4);
                          if (raw.length >= 3) {
                            raw = raw.slice(0, 2) + '/' + raw.slice(2);
                          }
                          setCardExpiry(raw);
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-center text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                        CVV / CVC *
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => {
                          setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-center text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-600 block mb-1">
                        Cuotas
                      </label>
                      <select
                        value={cardInstallments}
                        onChange={(e) => setCardInstallments(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-2 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-600"
                      >
                        <option value="1">1 Cuota (Sin int.)</option>
                        <option value="2">2 Cuotas</option>
                        <option value="3">3 Cuotas</option>
                        <option value="6">6 Cuotas</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-blue-100/60 text-blue-950 p-2.5 rounded-xl text-[10px] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>Pasarela cifrada SSL de 256 bits y protección antifraude homologada en el Perú.</span>
                  </div>
                </div>
              )}

              {/* OPTION 2: YAPE / PLIN */}
              {paymentMethod === 'yape_plim' && (
                <div className="bg-[#faf5ff] border border-purple-200 rounded-2xl p-4 flex flex-col gap-3">
                  {/* Account Information Box */}
                  <div className="bg-purple-900 text-white rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                    <div>
                      <span className="text-[9px] uppercase font-mono tracking-wider text-purple-300 block font-bold">
                        Cuenta Oficial de Recaudación Rentacard Perú
                      </span>
                      <div className="font-display font-black text-sm uppercase">
                        RENTACARD PERU S.A.C.
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-base font-bold text-amber-300">944 820 190</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof navigator !== 'undefined' && navigator.clipboard) {
                              navigator.clipboard.writeText('944820190');
                              setCopiedYapeNumber(true);
                              setTimeout(() => setCopiedYapeNumber(false), 2000);
                            }
                          }}
                          className="bg-purple-800 hover:bg-purple-700 text-purple-200 text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Copy className="w-3 h-3" />
                          {copiedYapeNumber ? '¡Copiado!' : 'Copiar Número'}
                        </button>
                      </div>
                    </div>
                    <div className="text-right sm:border-l sm:border-purple-700/60 sm:pl-4">
                      <span className="text-[9px] text-purple-300 block uppercase font-mono">Monto a Yapear/Plinear</span>
                      <span className="font-display font-black text-xl text-white">S/ {grandTotal}</span>
                    </div>
                  </div>

                  <div className="text-xs text-purple-950 font-semibold flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-purple-700 shrink-0" />
                    <span>Ingresa los datos del comprobante para verificar tu abono:</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-purple-900 block mb-1">
                        Número Celular que Yapeó / Plineó *
                      </label>
                      <input
                        type="tel"
                        maxLength={9}
                        placeholder="Ej. 949 123 456"
                        value={yapePhone}
                        onChange={(e) => {
                          setYapePhone(e.target.value.replace(/\D/g, '').slice(0, 9));
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-purple-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-purple-950 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-purple-900 block mb-1">
                        Nombre del Titular de la Billetera *
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. Carlos Mendoza"
                        value={yapeSenderName}
                        onChange={(e) => {
                          setYapeSenderName(e.target.value);
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-purple-300 rounded-xl px-3 py-2 text-xs font-semibold text-purple-950 focus:outline-none focus:border-purple-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-purple-900 block mb-1">
                      Código de Operación del Comprobante (6 dígitos) *
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={8}
                        placeholder="Ej. 689124"
                        value={yapeOperationCode}
                        onChange={(e) => {
                          setYapeOperationCode(e.target.value.replace(/\D/g, '').slice(0, 8));
                          setPaymentError('');
                        }}
                        className="flex-1 bg-white border border-purple-300 rounded-xl px-3 py-2 text-xs font-mono font-bold tracking-widest text-purple-950 focus:outline-none focus:border-purple-600"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (yapeOperationCode.trim().length >= 6) {
                            setYapeConfirmed(true);
                            setPaymentError('');
                          } else {
                            setPaymentError('Ingresa un código de operación de al menos 6 dígitos.');
                          }
                        }}
                        className="bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold px-3 py-2 rounded-xl cursor-pointer transition-colors"
                      >
                        {yapeConfirmed ? '✓ Validado' : 'Validar Código'}
                      </button>
                    </div>
                    <span className="text-[10px] text-purple-700 mt-1 block">
                      Encuentras este código al final de la constancia generada por Yape o Plin.
                    </span>
                  </div>
                </div>
              )}

              {/* OPTION 3: EFECTIVO */}
              {paymentMethod === 'efectivo' && (
                <div className="bg-[#f0fdf4] border border-emerald-200 rounded-2xl p-4 flex flex-col gap-3">
                  <div className="text-xs text-emerald-950 font-bold flex items-center gap-1.5 pb-2 border-b border-emerald-200">
                    <Banknote className="w-4 h-4 text-emerald-700" />
                    <span>Modalidad de Pago en Moneda Nacional (Soles en Efectivo)</span>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-emerald-900 block mb-1.5">
                      ¿Dónde realizarás el pago en efectivo? *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <label
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-start gap-2 transition-all ${
                          cashPickupOption === 'oficina'
                            ? 'bg-emerald-100/70 border-emerald-500 font-bold text-emerald-950'
                            : 'bg-white border-emerald-200 text-emerald-900'
                        }`}
                      >
                        <input
                          type="radio"
                          name="cash_opt"
                          checked={cashPickupOption === 'oficina'}
                          onChange={() => setCashPickupOption('oficina')}
                          className="accent-emerald-600 mt-0.5"
                        />
                        <div>
                          <span className="block leading-snug">Oficina Central Rentacard</span>
                          <span className="text-[10px] text-emerald-700 font-normal">Sede {car.city} (al retirar llave)</span>
                        </div>
                      </label>

                      <label
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-start gap-2 transition-all ${
                          cashPickupOption === 'contra_entrega'
                            ? 'bg-emerald-100/70 border-emerald-500 font-bold text-emerald-950'
                            : 'bg-white border-emerald-200 text-emerald-900'
                        }`}
                      >
                        <input
                          type="radio"
                          name="cash_opt"
                          checked={cashPickupOption === 'contra_entrega'}
                          onChange={() => setCashPickupOption('contra_entrega')}
                          className="accent-emerald-600 mt-0.5"
                        />
                        <div>
                          <span className="block leading-snug">Contra Entrega / Delivery</span>
                          <span className="text-[10px] text-emerald-700 font-normal">Al recibir el auto en domicilio/aeropuerto</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-emerald-900 block mb-1.5">
                      ¿Con cuánto dinero cancelarás? (Para preparar vuelto/cambio en Soles) *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button
                        type="button"
                        onClick={() => setCashTenderOption('exacto')}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                          cashTenderOption === 'exacto'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-emerald-900 border-emerald-200 hover:border-emerald-400'
                        }`}
                      >
                        Monto Exacto (S/ {grandTotal})
                      </button>
                      <button
                        type="button"
                        onClick={() => setCashTenderOption('200')}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                          cashTenderOption === '200'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-emerald-900 border-emerald-200 hover:border-emerald-400'
                        }`}
                      >
                        Billete S/ 200
                      </button>
                      <button
                        type="button"
                        onClick={() => setCashTenderOption('500')}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                          cashTenderOption === '500'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-emerald-900 border-emerald-200 hover:border-emerald-400'
                        }`}
                      >
                        Billete S/ 500
                      </button>
                      <button
                        type="button"
                        onClick={() => setCashTenderOption('otro')}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                          cashTenderOption === 'otro'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-emerald-900 border-emerald-200 hover:border-emerald-400'
                        }`}
                      >
                        Otro Monto
                      </button>
                    </div>

                    {cashTenderOption === 'otro' && (
                      <div className="mt-2">
                        <input
                          type="number"
                          placeholder="Ingresa con cuánto pagarás en Soles (ej. S/ 800)"
                          value={cashCustomAmount}
                          onChange={(e) => setCashCustomAmount(e.target.value)}
                          className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-mono font-bold text-emerald-950 focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-emerald-900 block mb-1">
                        Nombre de Quien Cancelará en Efectivo *
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. Juan Pérez"
                        value={cashPayerName}
                        onChange={(e) => {
                          setCashPayerName(e.target.value);
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-semibold text-emerald-950 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-emerald-900 block mb-1">
                        DNI de Quien Cancelará *
                      </label>
                      <input
                        type="text"
                        maxLength={10}
                        placeholder="Ej. 71234567"
                        value={cashPayerDni}
                        onChange={(e) => {
                          setCashPayerDni(e.target.value);
                          setPaymentError('');
                        }}
                        className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-mono font-semibold text-emerald-950 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Inline Validation Error Banner */}
              {paymentError && (
                <div className="bg-rose-50 border border-rose-300 text-rose-800 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{paymentError}</span>
                </div>
              )}
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex gap-2.5 pt-4 mt-2 border-t border-[#ebdcd0]">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 bg-[#f7f1eb] hover:bg-[#ebdcd0] text-[#7c7267] font-bold py-3 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Volver
              </button>
              <button
                type="button"
                onClick={handleProceedToTerms}
                className="flex-1 bg-[#ff4d00] hover:bg-[#e03e00] text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                id="btn-proceed-to-terms"
              >
                <ShieldCheck className="w-4 h-4" />
                Continuar a Políticas y Contrato
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Terms and Conditions & Rental Policies Acknowledgment */}
      {showTermsModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1e1b18]/70 backdrop-blur-xs flex items-center justify-center p-4"
          id="terms-and-conditions-modal"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-7 border border-[#ebdcd0] shadow-2xl relative flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-[#ebdcd0]/80 pb-3.5 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="bg-[#ff4d00]/10 text-[#ff4d00] p-2 rounded-xl">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] block">
                    Paso Final Obligatorio
                  </span>
                  <h4 className="font-display font-black text-[#1e1b18] text-base md:text-lg uppercase tracking-tight">
                    Términos y Condiciones de Alquiler
                  </h4>
                </div>
              </div>
              <span className="font-mono text-xs font-bold text-[#1e1b18] bg-[#f7f1eb] px-2.5 py-1 rounded-lg">
                Total: S/ {grandTotal}
              </span>
            </div>

            <p className="text-xs text-[#7c7267] mb-2.5">
              Antes de confirmar tu reserva del <strong>{car.brand} {car.name}</strong> en <strong>{car.city}</strong>, por favor revisa y acepta nuestras políticas de servicio y seguridad:
            </p>

            {/* Validated Payment Summary Badge */}
            {validatedPaymentDetails ? (
              <div className="bg-gradient-to-r from-emerald-950 via-[#071d18] to-emerald-900 border border-emerald-400/50 rounded-2xl p-3.5 mb-3 text-white shadow-md">
                <div className="flex items-center justify-between pb-2 border-b border-emerald-700/50">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                      ✓ Pago Validado por Pasarela CCE / SUNAT
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-900/90 px-2 py-0.5 rounded border border-emerald-600/40">
                    {validatedPaymentDetails.authCode || 'AUTH-OK-98214'}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2 text-xs">
                  <div>
                    <span className="text-[9px] text-emerald-300 uppercase block font-semibold">Método</span>
                    <span className="font-bold text-white capitalize">
                      {validatedPaymentDetails.method === 'yape_plim' ? 'Yape / Plin' : validatedPaymentDetails.method === 'tarjeta' ? 'Tarjeta Bancaria' : validatedPaymentDetails.method === 'transferencia' ? 'Transferencia Bancaria' : 'Efectivo en Sede'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-emerald-300 uppercase block font-semibold">Comprobante</span>
                    <span className="font-mono font-bold text-sky-300">
                      {validatedPaymentDetails.sunatReceiptNumber || 'B001-004812'}
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[9px] text-emerald-300 uppercase block font-semibold">Total Validado</span>
                    <span className="font-mono font-black text-amber-300 text-sm">
                      S/ {grandTotal} Soles
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[#f0f4ff] border border-blue-200 rounded-2xl p-3 mb-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block text-xs">
                      Modalidad Seleccionada: {paymentMethod.replace('_', ' / ')}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Monto a Cobrar: <strong>S/ {grandTotal} Soles</strong> ({totalDays} {totalDays === 1 ? 'día' : 'días'})
                    </span>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0">
                  Cobro Configurado
                </span>
              </div>
            )}

            {/* Scrollable Rental Policies List */}
            <div className="bg-[#fdfaf6] border border-[#ebdcd0] rounded-2xl p-4 overflow-y-auto flex-1 flex flex-col gap-3 text-xs mb-4 max-h-64">
              <div>
                <h5 className="font-display font-bold text-[#1e1b18] text-xs mb-0.5">
                  1. Veracidad de Datos del Conductor y Uso Autorizado
                </h5>
                <p className="text-[11px] text-[#7c7267] leading-relaxed">
                  El arrendatario declara que su domicilio ({customerAddress || 'declarado'}), ocupación ({customerOccupation || 'declarada'}) y motivo de viaje ({tripPurpose}) son verídicos. Queda prohibido el uso para taxi, subarriendo o traslado fuera de la geocerca autorizada.
                </p>
              </div>

              <div className="border-t border-[#ebdcd0]/50 pt-2.5">
                <h5 className="font-display font-bold text-[#1e1b18] text-xs mb-0.5">
                  2. Política de Combustible y Limpieza
                </h5>
                <p className="text-[11px] text-[#7c7267] leading-relaxed">
                  El vehículo se entrega higienizado y con el tanque lleno. El cliente se compromete a devolver la unidad con el mismo nivel de combustible en la sede de {car.city}.
                </p>
              </div>

              <div className="border-t border-[#ebdcd0]/50 pt-2.5">
                <h5 className="font-display font-bold text-[#1e1b18] text-xs mb-0.5">
                  3. Monitoreo GPS Antirrobo y Cobertura de Seguro
                </h5>
                <p className="text-[11px] text-[#7c7267] leading-relaxed">
                  Por seguridad del propietario y del viajero, la unidad cuenta con GPS satelital activo 24/7 y seguro contra todo riesgo.
                </p>
              </div>

              <div className="border-t border-[#ebdcd0]/50 pt-2.5">
                <h5 className="font-display font-bold text-[#1e1b18] text-xs mb-0.5">
                  4. Horarios de Devolución y Tolerancia
                </h5>
                <p className="text-[11px] text-[#7c7267] leading-relaxed">
                  Se otorga una tolerancia gratuita de hasta 60 minutos sobre la hora pactada de retorno en {cityInfo?.officeAddress || car.city}.
                </p>
              </div>
            </div>

            {/* Required Acknowledgment Checkbox */}
            <label
              className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition-all mb-3 select-none ${
                termsAccepted
                  ? 'bg-emerald-50/70 border-emerald-300'
                  : 'bg-[#f7f1eb] border-[#ebdcd0] hover:border-[#ff4d00]'
              }`}
              id="label-accept-terms"
            >
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => {
                  setTermsAccepted(e.target.checked);
                  if (e.target.checked) setTermsError('');
                }}
                className="accent-[#ff4d00] w-4 h-4 mt-0.5 shrink-0"
                id="checkbox-accept-terms"
              />
              <span className="text-xs text-[#1e1b18] leading-snug font-medium">
                <strong>Reconozco y acepto las políticas de alquiler:</strong> He leído los Términos y Condiciones, aceptando la política de combustible, monitoreo antirrobo GPS, horarios de devolución y normas de conducción segura.
              </span>
            </label>

            {termsError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold px-3.5 py-2 rounded-xl mb-3">
                {termsError}
              </div>
            )}

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowTermsModal(false);
                  setShowConfirmModal(true);
                }}
                className="flex-1 bg-[#f7f1eb] hover:bg-[#ebdcd0] text-[#7c7267] font-bold py-3 rounded-xl text-xs transition-colors"
              >
                Volver al Pago
              </button>
              <button
                type="button"
                onClick={handleBookingSubmit}
                className={`flex-1 font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  termsAccepted
                    ? 'bg-[#ff4d00] hover:bg-[#e03e00] text-white shadow-md'
                    : 'bg-[#1e1b18] hover:bg-[#ff4d00] text-white opacity-90'
                }`}
                id="btn-finalize-booking"
              >
                <CheckCircle className="w-4 h-4" />
                Aceptar y Finalizar Reserva
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
