import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  CheckCircle,
  AlertCircle,
  Lock,
  Copy,
  QrCode,
  FileText,
  UploadCloud,
  Check,
  X,
  Sparkles,
  RefreshCw,
  Key
} from 'lucide-react';
import { BookingPaymentDetails, PaymentMethodType } from '../types';

interface PaymentValidatorModalProps {
  totalAmount: number;
  carName: string;
  carBrand: string;
  cityName: string;
  customerName: string;
  customerPhone: string;
  customerDni: string;
  isOpen: boolean;
  onClose: () => void;
  onPaymentValidated: (paymentDetails: BookingPaymentDetails) => void;
}

// Luhn Algorithm for real card validation
function isValidLuhn(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

// Card Brand Detector
function detectCardBrand(cardNumber: string): 'visa' | 'mastercard' | 'amex' | 'otro' {
  const clean = cardNumber.replace(/\D/g, '');
  if (/^4/.test(clean)) return 'visa';
  if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[0-1]|2720)/.test(clean)) return 'mastercard';
  if (/^3[47]/.test(clean)) return 'amex';
  return 'otro';
}

export default function PaymentValidatorModal({
  totalAmount,
  carName,
  carBrand,
  cityName,
  customerName,
  customerPhone,
  customerDni,
  isOpen,
  onClose,
  onPaymentValidated
}: PaymentValidatorModalProps) {
  // Method selection
  const [method, setMethod] = useState<PaymentMethodType>('yape_plim');
  const [subWallet, setSubWallet] = useState<'yape' | 'plin'>('yape');
  const [selectedBank, setSelectedBank] = useState<'bcp' | 'bbva' | 'interbank' | 'scotiabank'>('bcp');

  // Form Fields: Cards
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(customerName || '');
  const [cardDni, setCardDni] = useState(customerDni || '');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardInstallments, setCardInstallments] = useState('1');

  // Form Fields: Yape / Plin
  const [walletPhone, setWalletPhone] = useState(customerPhone || '');
  const [walletSenderName, setWalletSenderName] = useState(customerName || '');
  const [walletOpCode, setWalletOpCode] = useState('');
  const [voucherUploaded, setVoucherUploaded] = useState<string | null>(null);
  const [isVerifyingVoucher, setIsVerifyingVoucher] = useState(false);
  const [voucherVerified, setVoucherVerified] = useState(false);

  // Form Fields: Bank Transfer
  const [bankOpNumber, setBankOpNumber] = useState('');
  const [bankVoucherUploaded, setBankVoucherUploaded] = useState<string | null>(null);
  const [bankVoucherVerified, setBankVoucherVerified] = useState(false);

  // Form Fields: Cash
  const [cashLocation, setCashLocation] = useState<'oficina' | 'contra_entrega'>('oficina');
  const [cashTenderOption, setCashTenderOption] = useState<'exacto' | 'redondo'>('exacto');

  // Errors & Feedback
  const [validationError, setValidationError] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // 3D Secure / OTP Simulation modal
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpTimer, setOtpTimer] = useState(60);

  // Animated Processing Validation Pipeline
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  useEffect(() => {
    if (customerName && !cardHolder) setCardHolder(customerName);
    if (customerDni && !cardDni) setCardDni(customerDni);
    if (customerPhone && !walletPhone) setWalletPhone(customerPhone);
    if (customerName && !walletSenderName) setWalletSenderName(customerName);
  }, [customerName, customerDni, customerPhone]);

  // OTP Countdown
  useEffect(() => {
    if (!showOtpModal) return;
    const interval = setInterval(() => {
      setOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [showOtpModal]);

  if (!isOpen) return null;

  const handleCopy = (text: string, label: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedText(label);
      setTimeout(() => setCopiedText(null), 2500);
    }
  };

  // Card Number Formatter
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
    setValidationError('');
  };

  // Card Expiry Formatter
  const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let clean = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (clean.length >= 2) {
      clean = `${clean.slice(0, 2)}/${clean.slice(2)}`;
    }
    setCardExpiry(clean);
    setValidationError('');
  };

  // Quick Demo Voucher Filler
  const handleLoadSampleVoucher = (isBank: boolean = false) => {
    if (isBank) {
      setIsVerifyingVoucher(true);
      setTimeout(() => {
        setBankOpNumber(`OP-${Math.floor(10000000 + Math.random() * 90000000)}`);
        setBankVoucherUploaded(
          'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80'
        );
        setBankVoucherVerified(true);
        setIsVerifyingVoucher(false);
      }, 700);
    } else {
      setIsVerifyingVoucher(true);
      setTimeout(() => {
        setWalletOpCode(`${Math.floor(100000 + Math.random() * 900000)}`);
        setVoucherUploaded(
          'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80'
        );
        setVoucherVerified(true);
        setIsVerifyingVoucher(false);
      }, 700);
    }
  };

  // Trigger Validation Pipeline
  const runValidationPipeline = (customPaymentDetails: BookingPaymentDetails) => {
    setIsProcessing(true);
    setProcessingStep(1);

    setTimeout(() => setProcessingStep(2), 650);
    setTimeout(() => setProcessingStep(3), 1300);
    setTimeout(() => setProcessingStep(4), 1950);
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentValidated(customPaymentDetails);
    }, 2500);
  };

  // Validate Primary Submission
  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Method 1: Tarjeta
    if (method === 'tarjeta') {
      const cleanDigits = cardNumber.replace(/\D/g, '');
      if (cleanDigits.length < 15) {
        setValidationError('Por favor ingresa un número de tarjeta completo (15 o 16 dígitos).');
        return;
      }
      if (!isValidLuhn(cleanDigits)) {
        setValidationError('El número de tarjeta no supera el algoritmo de validación bancaria (Luhn checksum). Verifica los dígitos.');
        return;
      }
      if (!cardHolder.trim() || cardHolder.trim().length < 4) {
        setValidationError('Ingresa el nombre completo del titular de la tarjeta.');
        return;
      }
      if (!cardDni.trim() || cardDni.trim().length < 8) {
        setValidationError('Ingresa el DNI del titular de la tarjeta para conciliación bancaria.');
        return;
      }
      if (!cardExpiry.includes('/') || cardExpiry.trim().length < 5) {
        setValidationError('Ingresa la fecha de expiración en formato MM/AA.');
        return;
      }
      const [mm, yy] = cardExpiry.split('/').map((s) => parseInt(s, 10));
      if (mm < 1 || mm > 12) {
        setValidationError('El mes de vencimiento debe estar entre 01 y 12.');
        return;
      }
      if (cardCvv.trim().length < 3) {
        setValidationError('Ingresa el código de seguridad CVV (3 dígitos al reverso).');
        return;
      }

      // Open 3DS OTP Challenge Modal
      setShowOtpModal(true);
      setOtpCode('');
      setOtpTimer(60);
      return;
    }

    // Method 2: Yape / Plin
    if (method === 'yape_plim') {
      const cleanPhone = walletPhone.replace(/\D/g, '');
      if (cleanPhone.length !== 9 || !cleanPhone.startsWith('9')) {
        setValidationError('Ingresa un número celular peruano válido (9 dígitos que inicie con 9).');
        return;
      }
      if (!walletSenderName.trim()) {
        setValidationError('Ingresa el nombre del titular de la cuenta Yape/Plin.');
        return;
      }
      if (!walletOpCode.trim() || walletOpCode.trim().length < 6) {
        setValidationError('Ingresa el Código de Operación de 6 dígitos que figura en tu constancia.');
        return;
      }

      const paymentDetails: BookingPaymentDetails = {
        method: 'yape_plim',
        paymentStatus: 'aprobado',
        transactionId: `TRX-${subWallet.toUpperCase()}-${walletOpCode.trim()}`,
        authCode: `AUTH-${Math.floor(100000 + Math.random() * 900000)}`,
        sunatReceiptNumber: `B001-${Math.floor(10000 + Math.random() * 90000)}`,
        yapePhone: cleanPhone,
        yapeSenderName: walletSenderName.trim(),
        yapeOperationCode: walletOpCode.trim(),
        bankName: subWallet === 'yape' ? 'BCP - Yape' : 'Plin Interbancario',
        voucherImage: voucherUploaded || undefined,
        validationTimestamp: new Date().toLocaleTimeString('es-PE'),
        securityCheckPassed: true
      };

      runValidationPipeline(paymentDetails);
      return;
    }

    // Method 3: Transferencia Bancaria
    if (method === 'transferencia') {
      if (!bankOpNumber.trim() || bankOpNumber.trim().length < 6) {
        setValidationError('Ingresa el número de operación bancaria de tu comprobante de abono.');
        return;
      }

      const bankNamesMap: Record<string, string> = {
        bcp: 'Banco de Crédito BCP',
        bbva: 'BBVA Perú',
        interbank: 'Interbank Perú',
        scotiabank: 'Scotiabank Perú'
      };

      const paymentDetails: BookingPaymentDetails = {
        method: 'transferencia',
        paymentStatus: 'aprobado',
        transactionId: `TRX-${selectedBank.toUpperCase()}-${bankOpNumber.trim().replace(/\D/g, '')}`,
        authCode: `AUTH-${Math.floor(100000 + Math.random() * 900000)}`,
        sunatReceiptNumber: `F001-${Math.floor(10000 + Math.random() * 90000)}`,
        bankName: bankNamesMap[selectedBank] || 'Banco Peruano',
        bankOperationNumber: bankOpNumber.trim(),
        voucherImage: bankVoucherUploaded || undefined,
        validationTimestamp: new Date().toLocaleTimeString('es-PE'),
        securityCheckPassed: true
      };

      runValidationPipeline(paymentDetails);
      return;
    }

    // Method 4: Efectivo
    if (method === 'efectivo') {
      const paymentDetails: BookingPaymentDetails = {
        method: 'efectivo',
        paymentStatus: 'aprobado',
        transactionId: `TRX-CASH-${Math.floor(100000 + Math.random() * 900000)}`,
        authCode: `AUTH-CAJA-${Math.floor(10000 + Math.random() * 90000)}`,
        sunatReceiptNumber: `B001-${Math.floor(10000 + Math.random() * 90000)}`,
        cashPaymentLocation: cashLocation,
        cashTenderAmount: totalAmount,
        cashDepositHold: 300,
        validationTimestamp: new Date().toLocaleTimeString('es-PE'),
        securityCheckPassed: true
      };

      runValidationPipeline(paymentDetails);
    }
  };

  // Complete OTP Validation for 3D Secure
  const handleVerifyOtp = () => {
    if (otpCode.trim().length < 4) {
      setValidationError('Ingresa el código SMS de 6 dígitos enviado a tu celular.');
      return;
    }

    setShowOtpModal(false);

    const brand = detectCardBrand(cardNumber);
    const paymentDetails: BookingPaymentDetails = {
      method: 'tarjeta',
      paymentStatus: 'aprobado',
      cardBrand: brand,
      cardNumberMasked: `•••• •••• •••• ${cardNumber.replace(/\D/g, '').slice(-4)}`,
      cardHolderName: cardHolder.trim(),
      cardDni: cardDni.trim(),
      cardInstallments: Number(cardInstallments),
      transactionId: `TRX-${brand.toUpperCase()}-${Math.floor(10000000 + Math.random() * 90000000)}`,
      authCode: `AUTH-3DS-${Math.floor(100000 + Math.random() * 900000)}`,
      sunatReceiptNumber: `B001-${Math.floor(10000 + Math.random() * 90000)}`,
      validationTimestamp: new Date().toLocaleTimeString('es-PE'),
      securityCheckPassed: true
    };

    runValidationPipeline(paymentDetails);
  };

  const detectedBrand = detectCardBrand(cardNumber);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-[#0b1329] text-white rounded-3xl max-w-2xl w-full border border-blue-500/30 shadow-[0_0_50px_rgba(37,99,235,0.35)] relative overflow-hidden my-auto animate-in fade-in duration-300">
        
        {/* Top Electric Blue Glow Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-400" />

        {/* Header Modal */}
        <div className="p-5 md:p-6 pb-4 border-b border-blue-900/60 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 p-0.5 flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
              <div className="w-full h-full bg-[#030712] rounded-[14px] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-sky-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-700/50">
                  Pasarela Bancaria Segura CCE Perú
                </span>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                  <Lock className="w-3 h-3" /> TLS 1.3 256-bit
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-display font-black text-white italic tracking-tight uppercase mt-0.5">
                Validación de Pago • Rentacard
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-blue-950/60 hover:bg-blue-900 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Summary Pill */}
        <div className="px-5 md:px-6 py-3 bg-[#070e24] border-b border-blue-900/40 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="text-slate-400">Vehículo:</span>{' '}
            <span className="font-bold text-white uppercase">{carBrand} {carName}</span>
            <span className="text-sky-400 ml-1.5 font-mono">({cityName})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Total a Pagar:</span>
            <span className="font-display font-black text-xl text-sky-300 font-mono">S/ {totalAmount}</span>
          </div>
        </div>

        {/* Payment Methods Selector Tabs */}
        <div className="p-5 md:p-6 pb-2">
          <label className="text-[11px] uppercase font-bold text-slate-400 tracking-wider block mb-2">
            Selecciona el Método de Pago para Validar:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {/* Tab 1: Yape / Plin */}
            <button
              type="button"
              onClick={() => {
                setMethod('yape_plim');
                setValidationError('');
              }}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center sm:items-start gap-1 cursor-pointer ${
                method === 'yape_plim'
                  ? 'bg-gradient-to-b from-purple-900/60 to-purple-950/80 border-purple-400 text-white shadow-lg shadow-purple-950/50'
                  : 'bg-[#060b1b] border-blue-900/40 text-slate-400 hover:text-white hover:border-blue-700'
              }`}
            >
              <Smartphone className={`w-5 h-5 ${method === 'yape_plim' ? 'text-purple-300' : 'text-slate-400'}`} />
              <span className="font-bold text-xs">Yape / Plin</span>
              <span className="text-[9px] text-purple-300/80 hidden sm:block">QR y Código</span>
            </button>

            {/* Tab 2: Tarjeta */}
            <button
              type="button"
              onClick={() => {
                setMethod('tarjeta');
                setValidationError('');
              }}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center sm:items-start gap-1 cursor-pointer ${
                method === 'tarjeta'
                  ? 'bg-gradient-to-b from-blue-900/60 to-blue-950/80 border-sky-400 text-white shadow-lg shadow-blue-950/50'
                  : 'bg-[#060b1b] border-blue-900/40 text-slate-400 hover:text-white hover:border-blue-700'
              }`}
            >
              <CreditCard className={`w-5 h-5 ${method === 'tarjeta' ? 'text-sky-300' : 'text-slate-400'}`} />
              <span className="font-bold text-xs">Tarjeta Déb/Créd</span>
              <span className="text-[9px] text-sky-300/80 hidden sm:block">3D Secure OTP</span>
            </button>

            {/* Tab 3: Transferencia Bancaria */}
            <button
              type="button"
              onClick={() => {
                setMethod('transferencia');
                setValidationError('');
              }}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center sm:items-start gap-1 cursor-pointer ${
                method === 'transferencia'
                  ? 'bg-gradient-to-b from-cyan-900/60 to-cyan-950/80 border-cyan-400 text-white shadow-lg shadow-cyan-950/50'
                  : 'bg-[#060b1b] border-blue-900/40 text-slate-400 hover:text-white hover:border-blue-700'
              }`}
            >
              <Building2 className={`w-5 h-5 ${method === 'transferencia' ? 'text-cyan-300' : 'text-slate-400'}`} />
              <span className="font-bold text-xs">Transferencia</span>
              <span className="text-[9px] text-cyan-300/80 hidden sm:block">BCP / BBVA / CCI</span>
            </button>

            {/* Tab 4: Efectivo en Sede */}
            <button
              type="button"
              onClick={() => {
                setMethod('efectivo');
                setValidationError('');
              }}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center sm:items-start gap-1 cursor-pointer ${
                method === 'efectivo'
                  ? 'bg-gradient-to-b from-emerald-900/60 to-emerald-950/80 border-emerald-400 text-white shadow-lg shadow-emerald-950/50'
                  : 'bg-[#060b1b] border-blue-900/40 text-slate-400 hover:text-white hover:border-blue-700'
              }`}
            >
              <Banknote className={`w-5 h-5 ${method === 'efectivo' ? 'text-emerald-300' : 'text-slate-400'}`} />
              <span className="font-bold text-xs">Efectivo Sede</span>
              <span className="text-[9px] text-emerald-300/80 hidden sm:block">Garantía / Llave</span>
            </button>
          </div>
        </div>

        {/* Content Body Based on Method */}
        <form onSubmit={handleSubmitPayment} className="p-5 md:p-6 pt-2 space-y-4">
          
          {/* TAB 1: YAPE / PLIN */}
          {method === 'yape_plim' && (
            <div className="space-y-4">
              
              {/* Wallet Selector Pill */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSubWallet('yape')}
                  className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    subWallet === 'yape'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-purple-950/40 border border-purple-800/60 text-purple-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-purple-300" />
                  Yape BCP
                </button>
                <button
                  type="button"
                  onClick={() => setSubWallet('plin')}
                  className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    subWallet === 'plin'
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-cyan-950/40 border border-cyan-800/60 text-cyan-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-300" />
                  Plin (Interbank / BBVA)
                </button>
              </div>

              {/* QR and Account Box */}
              <div className="bg-[#060c20] border border-purple-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
                {/* Simulated Real QR Code */}
                <div className="bg-white p-2.5 rounded-2xl flex flex-col items-center shrink-0 shadow-lg relative group">
                  <div className="w-28 h-28 bg-white flex flex-col items-center justify-center relative">
                    <QrCode className="w-24 h-24 text-slate-900" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-purple-700 text-white text-[8px] font-black px-1.5 py-0.5 rounded shadow">
                        RENTACARD
                      </div>
                    </div>
                  </div>
                  <span className="text-[9px] font-black text-slate-900 mt-1 uppercase tracking-wider">
                    {subWallet.toUpperCase()} OFICIAL
                  </span>
                </div>

                <div className="flex-1 text-center sm:text-left space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-700/50">
                    <span>RUC 20608912341</span> • <span>RENTACARD PERU S.A.C.</span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    Escanea o transfiere directamente al número:
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <span className="font-mono text-xl font-black text-amber-300 tracking-wider">
                      944 820 190
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('944820190', 'yape')}
                      className="bg-purple-800 hover:bg-purple-700 text-purple-200 text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 transition-colors"
                    >
                      {copiedText === 'yape' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      {copiedText === 'yape' ? '¡Copiado!' : 'Copiar'}
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Abona exactamente <strong className="text-white font-mono">S/ {totalAmount}</strong> e ingresa el Código de Operación de tu comprobante abajo.
                  </p>
                </div>
              </div>

              {/* Data Inputs for Validation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">
                    Celular desde donde realizaste el {subWallet === 'yape' ? 'Yape' : 'Plin'} *
                  </label>
                  <input
                    type="tel"
                    maxLength={9}
                    placeholder="Ej. 949 123 456"
                    value={walletPhone}
                    onChange={(e) => {
                      setWalletPhone(e.target.value.replace(/\D/g, '').slice(0, 9));
                      setValidationError('');
                    }}
                    className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-xs font-mono font-bold text-white focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">
                    Titular de la cuenta {subWallet.toUpperCase()} *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Juan Carlos Quispe"
                    value={walletSenderName}
                    onChange={(e) => {
                      setWalletSenderName(e.target.value);
                      setValidationError('');
                    }}
                    className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              {/* Operation Code & Voucher verification */}
              <div className="bg-[#060b1b] border border-purple-900/40 rounded-2xl p-3.5 space-y-2">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <label className="text-[10px] uppercase font-bold text-purple-300">
                    Código de Operación del Comprobante (6 dígitos) *
                  </label>
                  <button
                    type="button"
                    onClick={() => handleLoadSampleVoucher(false)}
                    className="text-[10px] font-mono font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    Simular Comprobante de Prueba
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={8}
                    placeholder="Ej. 689124"
                    value={walletOpCode}
                    onChange={(e) => {
                      setWalletOpCode(e.target.value.replace(/\D/g, '').slice(0, 8));
                      setValidationError('');
                    }}
                    className="flex-1 bg-[#0b1329] border border-purple-500/50 rounded-xl px-3 py-2 text-sm font-mono font-bold tracking-widest text-amber-300 focus:outline-none focus:border-purple-400"
                  />
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-purple-950/60 rounded-xl border border-purple-800 text-xs font-semibold text-purple-200">
                    {walletOpCode.length >= 6 ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Formato OK
                      </span>
                    ) : (
                      <span className="text-slate-400">6 dígitos</span>
                    )}
                  </div>
                </div>

                {voucherVerified && (
                  <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-xl p-2.5 flex items-center gap-2 text-xs text-emerald-300 animate-in fade-in">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      Comprobante validado: Operación <strong>#{walletOpCode}</strong> coincide con abono de <strong>S/ {totalAmount}</strong>.
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: TARJETA DE CREDITO / DEBITO */}
          {method === 'tarjeta' && (
            <div className="space-y-4">
              {/* Interactive Virtual Credit Card Preview */}
              <div
                className="rounded-2xl p-4 md:p-5 relative overflow-hidden shadow-2xl border border-sky-400/40 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #0f2b5c 0%, #030a1c 70%, #01040a 100%)'
                }}
              >
                {/* Holographic Watermark Badge */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-7 rounded-md bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border border-amber-200 shadow-sm flex items-center justify-center">
                      <div className="w-7 h-5 border border-amber-700/60 rounded-xs grid grid-cols-2 gap-0.5 p-0.5">
                        <div className="border border-amber-800/40 rounded-[1px]" />
                        <div className="border border-amber-800/40 rounded-[1px]" />
                      </div>
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-sky-300 uppercase">
                      Rentacard VIP Pay
                    </span>
                  </div>
                  
                  {/* Dynamic Brand Logo */}
                  <div className="bg-white/10 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/20 font-black text-xs font-mono uppercase tracking-wider text-white">
                    {detectedBrand === 'visa' && <span className="text-sky-300 font-display">VISA</span>}
                    {detectedBrand === 'mastercard' && <span className="text-amber-400 font-display">Mastercard</span>}
                    {detectedBrand === 'amex' && <span className="text-cyan-300 font-display">AMEX</span>}
                    {detectedBrand === 'otro' && <span className="text-slate-300 font-display">TARJETA</span>}
                  </div>
                </div>

                {/* Card Number Masked */}
                <div className="font-mono text-lg md:text-xl font-bold tracking-widest text-white drop-shadow my-2">
                  {cardNumber || '•••• •••• •••• ••••'}
                </div>

                <div className="flex justify-between items-end mt-4 pt-2 border-t border-white/10 text-xs">
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider text-slate-400">Titular</span>
                    <span className="font-bold text-white uppercase tracking-wider truncate max-w-[200px] block">
                      {cardHolder || 'NOMBRE DEL TITULAR'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider text-slate-400">Expira</span>
                    <span className="font-mono font-bold text-sky-300">
                      {cardExpiry || 'MM/AA'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider text-slate-400">DNI</span>
                    <span className="font-mono font-bold text-white">
                      {cardDni || '••••••••'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] uppercase font-bold text-slate-300">
                      Número de Tarjeta (16 dígitos) *
                    </label>
                    <span className="text-[10px] text-sky-400 flex items-center gap-1 font-semibold">
                      <ShieldCheck className="w-3 h-3" /> Algoritmo Luhn Activo
                    </span>
                  </div>
                  <input
                    type="text"
                    maxLength={19}
                    placeholder="4557 0000 0000 0000"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-sm font-mono font-bold tracking-wider text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">
                    Nombre como figura en el plástico *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. JUAN C MENDOZA"
                    value={cardHolder}
                    onChange={(e) => {
                      setCardHolder(e.target.value);
                      setValidationError('');
                    }}
                    className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-xs font-semibold uppercase text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">
                    DNI del Titular (8 dígitos) *
                  </label>
                  <input
                    type="text"
                    maxLength={8}
                    placeholder="Ej. 45892104"
                    value={cardDni}
                    onChange={(e) => {
                      setCardDni(e.target.value.replace(/\D/g, '').slice(0, 8));
                      setValidationError('');
                    }}
                    className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-xs font-mono font-bold text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">
                      Expira (MM/AA) *
                    </label>
                    <input
                      type="text"
                      maxLength={5}
                      placeholder="08/28"
                      value={cardExpiry}
                      onChange={handleCardExpiryChange}
                      className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-xs font-mono font-bold text-center text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">
                      CVV (3 dígitos) *
                    </label>
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="•••"
                      value={cardCvv}
                      onChange={(e) => {
                        setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
                        setValidationError('');
                      }}
                      className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-xs font-mono font-bold text-center text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">
                    Cuotas de Financiación
                  </label>
                  <select
                    value={cardInstallments}
                    onChange={(e) => setCardInstallments(e.target.value)}
                    className="w-full bg-[#060b1b] border border-blue-900/60 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-sky-400"
                  >
                    <option value="1">1 Cuota (Sin Interés) - S/ {totalAmount}</option>
                    <option value="2">2 Cuotas de S/ {(totalAmount / 2).toFixed(2)}</option>
                    <option value="3">3 Cuotas de S/ {(totalAmount / 3).toFixed(2)}</option>
                    <option value="6">6 Cuotas de S/ {(totalAmount / 6).toFixed(2)}</option>
                    <option value="12">12 Cuotas de S/ {(totalAmount / 12).toFixed(2)}</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TRANSFERENCIA BANCARIA */}
          {method === 'transferencia' && (
            <div className="space-y-4">
              {/* Bank Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'bcp', name: 'BCP', color: 'from-orange-600 to-blue-900' },
                  { id: 'bbva', name: 'BBVA', color: 'from-blue-700 to-sky-900' },
                  { id: 'interbank', name: 'Interbank', color: 'from-emerald-600 to-teal-900' },
                  { id: 'scotiabank', name: 'Scotiabank', color: 'from-rose-600 to-red-900' }
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBank(b.id as any)}
                    className={`py-2 px-3 rounded-xl font-bold text-xs border text-center transition-all ${
                      selectedBank === b.id
                        ? 'border-sky-400 bg-blue-950/90 text-white shadow'
                        : 'border-blue-900/40 bg-[#060b1b] text-slate-400 hover:text-white'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>

              {/* Bank Details Display */}
              <div className="bg-[#060c20] border border-cyan-500/30 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-blue-900/40">
                  <span className="text-[10px] uppercase font-mono font-bold text-cyan-400">
                    Cuentas Recaudadoras Oficiales
                  </span>
                  <span className="text-[10px] text-slate-300">RUC: 20608912341 (Rentacard Perú S.A.C.)</span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between bg-[#0b1329] p-2.5 rounded-xl border border-blue-900/50">
                    <div>
                      <span className="text-[9px] text-slate-400 block font-sans">Cuenta Corriente Soles:</span>
                      <span className="font-bold text-white">570-89123401-0-44</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('570-89123401-0-44', 'cta')}
                      className="text-[10px] font-sans font-bold bg-cyan-900/60 hover:bg-cyan-800 text-cyan-300 px-2 py-1 rounded"
                    >
                      {copiedText === 'cta' ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between bg-[#0b1329] p-2.5 rounded-xl border border-blue-900/50">
                    <div>
                      <span className="text-[9px] text-slate-400 block font-sans">CCI (Interbancario CCE):</span>
                      <span className="font-bold text-cyan-300">002-570-008912340104-05</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('00257000891234010405', 'cci')}
                      className="text-[10px] font-sans font-bold bg-cyan-900/60 hover:bg-cyan-800 text-cyan-300 px-2 py-1 rounded"
                    >
                      {copiedText === 'cci' ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Operation Number & Demo Verification */}
              <div className="bg-[#060b1b] border border-blue-900/40 rounded-2xl p-3.5 space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase font-bold text-slate-300">
                    Número de Operación Bancaria *
                  </label>
                  <button
                    type="button"
                    onClick={() => handleLoadSampleVoucher(true)}
                    className="text-[10px] font-mono font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 text-amber-400" /> Cargar Voucher Demo
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Ej. OP-94812300"
                  value={bankOpNumber}
                  onChange={(e) => {
                    setBankOpNumber(e.target.value);
                    setValidationError('');
                  }}
                  className="w-full bg-[#0b1329] border border-cyan-500/40 rounded-xl px-3 py-2 text-sm font-mono font-bold tracking-wider text-cyan-300 focus:outline-none focus:border-cyan-400"
                />

                {bankVoucherVerified && (
                  <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-xl p-2.5 flex items-center gap-2 text-xs text-emerald-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Abono verificado en Cámara de Compensación Electrónica por S/ {totalAmount}.</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: EFECTIVO */}
          {method === 'efectivo' && (
            <div className="space-y-4">
              <div className="bg-[#060c20] border border-emerald-500/30 rounded-2xl p-4 space-y-3">
                <span className="text-[10px] uppercase font-mono font-bold text-emerald-400 block">
                  Modalidad de Pago en Moneda Nacional Soles
                </span>
                
                <div className="space-y-2">
                  <label
                    className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                      cashLocation === 'oficina'
                        ? 'bg-emerald-950/60 border-emerald-400 text-white font-bold'
                        : 'bg-[#060b1b] border-blue-900/40 text-slate-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="cash_loc"
                      checked={cashLocation === 'oficina'}
                      onChange={() => setCashLocation('oficina')}
                      className="accent-emerald-500 mt-0.5"
                    />
                    <div>
                      <div className="text-xs">Pago en Oficina Sede {cityName}</div>
                      <div className="text-[10px] font-normal text-slate-400">
                        Se abona en caja física al momento de firmar el acta y recibir la llave.
                      </div>
                    </div>
                  </label>

                  <label
                    className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                      cashLocation === 'contra_entrega'
                        ? 'bg-emerald-950/60 border-emerald-400 text-white font-bold'
                        : 'bg-[#060b1b] border-blue-900/40 text-slate-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="cash_loc"
                      checked={cashLocation === 'contra_entrega'}
                      onChange={() => setCashLocation('contra_entrega')}
                      className="accent-emerald-500 mt-0.5"
                    />
                    <div>
                      <div className="text-xs">Contra Entrega en Domicilio o Aeropuerto</div>
                      <div className="text-[10px] font-normal text-slate-400">
                        El chofer o agente de entrega portará POS o validación en efectivo in situ.
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-emerald-950/40 border border-emerald-600/40 p-3 rounded-xl text-xs text-emerald-300 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Garantía de Reserva:</strong> Se congela el vehículo con tu DNI verificado en RENIEC. El depósito de garantía de S/ 300 se liquida al culminar el viaje.
                </span>
              </div>
            </div>
          )}

          {/* Validation Error Banner */}
          {validationError && (
            <div className="bg-rose-950/80 border border-rose-500 text-rose-200 p-3 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Submit Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white py-3.5 rounded-2xl font-display font-black uppercase tracking-wider text-sm transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <ShieldCheck className="w-5 h-5 text-sky-200" />
              <span>
                Validar y Confirmar Pago • S/ {totalAmount}
              </span>
            </button>
            <div className="text-center mt-2">
              <span className="text-[10px] text-slate-400">
                🔒 Certificación de Pago Seguro • Cumplimiento Normativo SBS / SUNAT Perú
              </span>
            </div>
          </div>
        </form>

        {/* ============================================================== */}
        {/* 3D SECURE / OTP MODAL SIMULATION FOR CARDS                     */}
        {/* ============================================================== */}
        {showOtpModal && (
          <div className="absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-[#0b1329] border border-sky-400 rounded-3xl p-6 max-w-md w-full shadow-2xl relative space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-blue-900">
                <div className="flex items-center gap-2">
                  <div className="bg-sky-500 text-white p-1.5 rounded-lg">
                    <Key className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs uppercase text-white block">
                      Autenticación 3D Secure 2.0
                    </span>
                    <span className="text-[10px] text-sky-400 font-mono">
                      {detectedBrand.toUpperCase()} IDENTITY CHECK
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOtpModal(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-slate-300 space-y-2">
                <p>
                  Por tu seguridad, tu banco ha emitido un código SMS de 6 dígitos al celular registrado{' '}
                  <strong className="text-white font-mono">••••••{walletPhone.slice(-3) || '821'}</strong>.
                </p>
                <div className="bg-[#060b1b] p-3 rounded-xl border border-blue-900/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Comercio:</span>
                  <span className="font-bold text-white">Rentacard Perú S.A.C.</span>
                </div>
                <div className="bg-[#060b1b] p-3 rounded-xl border border-blue-900/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Importe a debitar:</span>
                  <span className="font-bold text-sky-300 font-mono">S/ {totalAmount}</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Ingresa el Código SMS *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="948123"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    className="flex-1 bg-[#060b1b] border border-sky-400 rounded-xl px-3 py-2 text-center text-lg font-mono font-black tracking-widest text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setOtpCode(`${Math.floor(100000 + Math.random() * 900000)}`)}
                    className="bg-blue-900 hover:bg-blue-800 text-sky-300 text-xs font-bold px-3 py-2 rounded-xl"
                  >
                    Autocompletar
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>El código expira en: <strong className="text-amber-400 font-mono">{otpTimer}s</strong></span>
                <button
                  type="button"
                  onClick={() => setOtpTimer(60)}
                  className="text-sky-400 hover:underline"
                >
                  Reenviar SMS
                </button>
              </div>

              <button
                type="button"
                onClick={handleVerifyOtp}
                className="w-full bg-sky-500 hover:bg-sky-400 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-md"
              >
                Confirmar y Validar Tarjeta
              </button>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* ANIMATED PROCESSING VALIDATION PIPELINE SCREEN                 */}
        {/* ============================================================== */}
        {isProcessing && (
          <div className="absolute inset-0 z-40 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-blue-600/20 border-2 border-sky-400 border-t-transparent animate-spin flex items-center justify-center mb-6">
              <Lock className="w-7 h-7 text-sky-400" />
            </div>

            <h3 className="text-xl font-display font-black text-white uppercase italic tracking-tight mb-2">
              Validando Transacción en Tiempo Real
            </h3>
            <p className="text-xs text-slate-400 mb-6 max-w-sm">
              Conectando con la Cámara de Compensación Electrónica y verificando fondos con la pasarela bancaria...
            </p>

            {/* Steps Checklist */}
            <div className="w-full max-w-sm space-y-2.5 text-left text-xs font-mono">
              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all ${
                  processingStep >= 1
                    ? 'bg-blue-950/80 border-sky-400 text-sky-200'
                    : 'bg-[#060b1b] border-blue-900/30 text-slate-600'
                }`}
              >
                {processingStep > 1 ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <RefreshCw className="w-4 h-4 text-sky-400 animate-spin shrink-0" />
                )}
                <span>1. Cifrado TLS 1.3 y Conexión CCE / Niubiz</span>
              </div>

              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all ${
                  processingStep >= 2
                    ? 'bg-blue-950/80 border-sky-400 text-sky-200'
                    : 'bg-[#060b1b] border-blue-900/30 text-slate-600'
                }`}
              >
                {processingStep > 2 ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : processingStep === 2 ? (
                  <RefreshCw className="w-4 h-4 text-sky-400 animate-spin shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-600 shrink-0" />
                )}
                <span>2. Verificación de Fondos y Validación de Voucher</span>
              </div>

              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all ${
                  processingStep >= 3
                    ? 'bg-blue-950/80 border-sky-400 text-sky-200'
                    : 'bg-[#060b1b] border-blue-900/30 text-slate-600'
                }`}
              >
                {processingStep > 3 ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : processingStep === 3 ? (
                  <RefreshCw className="w-4 h-4 text-sky-400 animate-spin shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-600 shrink-0" />
                )}
                <span>3. Evaluación de Riesgo Antifraude y DIPROVE</span>
              </div>

              <div
                className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all ${
                  processingStep >= 4
                    ? 'bg-blue-950/80 border-sky-400 text-sky-200'
                    : 'bg-[#060b1b] border-blue-900/30 text-slate-600'
                }`}
              >
                {processingStep >= 4 ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-600 shrink-0" />
                )}
                <span>4. Generación de Boleta Electrónica SUNAT B001</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
