export type CarCategory = 'Económico' | 'Familiar' | 'Premium' | 'SUV';

export type PeruDepartment =
  | 'Amazonas (Chachapoyas)'
  | 'Áncash (Huaraz / Chimbote)'
  | 'Apurímac (Abancay / Andahuaylas)'
  | 'Arequipa (Arequipa / Camaná)'
  | 'Ayacucho (Huamanga / Huanta)'
  | 'Cajamarca (Cajamarca / Jaén)'
  | 'Callao (La Punta / Aeropuerto)'
  | 'Cusco (Cusco / Valle Sagrado)'
  | 'Huancavelica (Huancavelica)'
  | 'Huánuco (Huánuco / Tingo María)'
  | 'Ica (Ica / Paracas / Nazca)'
  | 'Junín (Huancayo / Chanchamayo)'
  | 'La Libertad (Trujillo / Huanchaco)'
  | 'Lambayeque (Chiclayo / Pimentel)'
  | 'Lima (Miraflores / Surco / Norte)'
  | 'Loreto (Iquitos)'
  | 'Madre de Dios (Puerto Maldonado)'
  | 'Moquegua (Moquegua / Ilo)'
  | 'Pasco (Oxapampa / Cerro de Pasco)'
  | 'Piura (Piura / Máncora / Talara)'
  | 'Puno (Puno / Juliaca)'
  | 'San Martín (Tarapoto / Moyobamba)'
  | 'Tacna (Tacna)'
  | 'Tumbes (Tumbes / Punta Sal)'
  | 'Ucayali (Pucallpa)';

export type PeruCity = 'Todas' | PeruDepartment;

export type AppTab = 'catalog' | 'trips' | 'routes' | 'benefits' | 'owner' | 'office';

export interface ActiveRentalTrip {
  id: string;
  contractCode: string;
  carId: string;
  carName: string;
  carBrand: string;
  carImage: string;
  plateNumber: string;
  city: PeruDepartment;
  ownerName: string;
  ownerPhoto?: string;
  ownerPhone: string;
  renterName: string;
  renterPhone: string;
  renterOccupation?: string;
  tripPurpose: string;
  tripDestination: string;
  startDate: string;
  endDate: string;
  returnTimestamp: number; // Epoch ms for live countdown timer
  totalDays: number;
  totalPrice: number;
  status: 'en_curso' | 'por_vencer' | 'finalizado';
  progressPercent: number;
  currentSpeedKmh: number;
  fuelLevelPercent: number;
  odometerKm: number;
  geofenceStatus: 'autorizado' | 'alerta';
  currentLocationName: string;
  pickupOffice: string;
  waypoints: Array<{
    name: string;
    lat: number;
    lng: number;
    mapX: number; // 0-100 SVG coordinate
    mapY: number; // 0-100 SVG coordinate
  }>;
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: CarCategory;
  city: Exclude<PeruCity, 'Todas'>;
  pricePerDay: number;
  transmission: 'manual' | 'automático';
  engine: string;
  fuelType: 'Gasolina' | 'GGL/GNV' | 'Diésel' | 'Híbrido';
  ac: boolean;
  capacity: number;
  image: string;
  gallery?: string[];
  rating: number;
  reviewCount: number;
  description: string;
  luggageCapacity: number;
  isAvailable: boolean;
  year: number;
  isOwnerListed?: boolean;
  ownerName?: string;
  ownerPhoto?: string;
  ownerOccupation?: string;
  plateNumber?: string;
  legalVerified?: boolean;
  availabilityPeriod?: string;
  distanceKm?: number;
  pickupTimeMinutes?: number;
  neighborhood?: string;
  acceptsNegotiation?: boolean;
}

export type VerificationStatus = 'en_revision' | 'verificando' | 'aprobado' | 'observado';

export interface LegalCheckItem {
  code: 'sunarp' | 'diprove' | 'sutran' | 'soat';
  label: string;
  institution: string;
  passed: boolean;
  detail: string;
}

export interface OwnerVehicleSubmission {
  id: string;
  submittedAt: string;
  city: Exclude<PeruCity, 'Todas'>;
  // 1. Datos del Titular, Foto y En qué trabaja
  ownerName: string;
  ownerPhoto: string;
  ownerDni: string;
  ownerAge?: number;
  ownerPhone: string;
  ownerEmail: string;
  ownerOccupation: string;
  ownerWorkplace: string;
  ownerAddress: string;
  payoutMethod?: string;
  // 2. Modelo y Datos del Carro
  brand: string;
  name: string;
  year: number;
  color?: string;
  mileageKm?: number;
  category: CarCategory;
  transmission: 'manual' | 'automático';
  fuelType: 'Gasolina' | 'GGL/GNV' | 'Diésel' | 'Híbrido';
  engine: string;
  capacity: number;
  luggageCapacity: number;
  description: string;
  photos: string[];
  // 3. Tiempo de Rentar, Comisión y Precio
  pricePerDay: number;
  platformCommissionPercent?: number;
  platformCommissionAmount?: number;
  ownerNetPerDay?: number;
  securityDeposit?: number;
  weeklyDiscountPercent?: number;
  availabilityPeriod: string;
  minRentalDays: number;
  maxRentalDays: number;
  availableDaysSchedule: string;
  pickupZone?: string;
  // 4. Papeles en Regla y Evaluación Antirrobo
  plateNumber: string;
  vinNumber: string;
  propertyCardNumber: string;
  soatActive: boolean;
  soatCompany?: string;
  soatExpiryDate?: string;
  techInspectionActive: boolean;
  citvExpiryDate?: string;
  zeroFinesClean?: boolean;
  ownerPoliceRecordClean?: boolean;
  attachedDocuments?: string[];
  swornDeclaration: boolean;
  status: VerificationStatus;
  legalChecks: LegalCheckItem[];
  verificationNotes?: string;
}

export interface RouteDestination {
  id: string;
  city: Exclude<PeruCity, 'Todas'>;
  name: string;
  distance: string; // e.g. "12 km"
  time: string; // e.g. "20 min"
  description: string;
  image: string;
  coordinates: { x: number; y: number }; // Percentage coordinate on SVG map (0-100)
  difficulty: 'Fácil' | 'Moderado' | 'Aventura';
  tags: string[];
}

export interface Benefit {
  id: string;
  city?: PeruCity;
  title: string;
  description: string;
  partner: string;
  discount: string;
  code: string;
  category: 'Combustible' | 'Comida' | 'Café' | 'Experiencia';
  bgGradient: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
}

export type PaymentMethodType = 'tarjeta' | 'yape_plim' | 'transferencia' | 'efectivo';
export type PaymentValidationStatus = 'pendiente' | 'validando' | 'aprobado' | 'observado';

export interface BookingPaymentDetails {
  method: PaymentMethodType;
  paymentStatus: PaymentValidationStatus;
  transactionId?: string;
  authCode?: string;
  sunatReceiptNumber?: string;
  cardBrand?: 'visa' | 'mastercard' | 'amex' | 'diners' | 'otro';
  cardNumberMasked?: string;
  cardHolderName?: string;
  cardDni?: string;
  cardInstallments?: number;
  yapePhone?: string;
  yapeSenderName?: string;
  yapeOperationCode?: string;
  bankName?: string;
  bankOperationNumber?: string;
  voucherImage?: string;
  validationTimestamp?: string;
  securityCheckPassed?: boolean;
  cashPaymentLocation?: 'oficina' | 'contra_entrega';
  cashTenderAmount?: number;
  cashDepositHold?: number;
}

export interface Booking {
  carId: string;
  city?: string;
  startDate: string;
  endDate: string;
  transmissionSelected: 'manual' | 'automático';
  gpsIncluded: boolean;
  insurancePremium: boolean;
  extraDriver: boolean;
  paymentMethod: PaymentMethodType;
  paymentDetails?: BookingPaymentDetails;
  totalDays: number;
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  customerDni?: string;
  customerLicense?: string;
  customerAddress?: string;
  customerOccupation?: string;
  customerWorkplace?: string;
  customerPhoto?: string;
  tripPurpose?: string;
  tripDestination?: string;
  emergencyContact?: string;
  renterVerified?: boolean;
  babySeatsCount?: number;
  magsafeCharger?: boolean;
  roofRack?: boolean;
  beachKit?: boolean;
  passengersGroupSize?: string;
}
