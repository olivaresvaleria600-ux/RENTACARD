import React, { useState } from 'react';
import { Shield, Sparkles, Navigation, X, CheckCircle2, Radio } from 'lucide-react';
import insigniaImage from '../assets/images/rentacard_trujillo_logo_1793156486048.jpg';

export interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'light' | 'dark';
  variant?: 'full' | 'compact' | 'emblem-only';
  onClick?: () => void;
  className?: string;
  allowZoomModal?: boolean;
}

export default function BrandLogo({
  size = 'md',
  theme = 'light',
  variant = 'full',
  onClick,
  className = '',
  allowZoomModal = false
}: BrandLogoProps) {
  const isDark = theme === 'dark';
  const [showInsigniaModal, setShowInsigniaModal] = useState(false);

  // Precision badge dimensions
  const badgeSizes = {
    sm: 'w-10 h-10',
    md: 'w-13 h-13',
    lg: 'w-18 h-18',
    xl: 'w-24 h-24'
  };

  // Typography scaling
  const titleSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-5xl'
  };

  const taglineSizes = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-xs',
    xl: 'text-sm'
  };

  const handleContainerClick = () => {
    if (onClick) {
      onClick();
    } else if (allowZoomModal) {
      setShowInsigniaModal(true);
    }
  };

  return (
    <>
      <div
        onClick={handleContainerClick}
        className={`inline-flex items-center gap-3 select-none group transition-all duration-300 ${
          onClick || allowZoomModal ? 'cursor-pointer hover:opacity-95' : ''
        } ${className}`}
        id="brand-logo-rentacard"
        title="Rentacard Trujillo • Insignia Oficial de Seguridad & Telemetría Satelital GPS"
        role={onClick || allowZoomModal ? 'button' : 'banner'}
        tabIndex={onClick || allowZoomModal ? 0 : undefined}
        onKeyDown={(e) => {
          if ((onClick || allowZoomModal) && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleContainerClick();
          }
        }}
      >
        {/* ============================================================== */}
        {/* INSIGNIA BADGE: LUXURY HEXAGONAL SHIELD CREST (TRUJILLO GPS)   */}
        {/* ============================================================== */}
        <div
          className={`${badgeSizes[size]} relative rounded-2xl shrink-0 flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_0_35px_rgba(56,189,248,0.6)] overflow-hidden border border-sky-400/40 group-hover:border-sky-300`}
          style={{
            background: 'linear-gradient(145deg, #070e24 0%, #030712 60%, #00020a 100%)',
            boxShadow: isDark
              ? '0 0 28px rgba(37, 99, 235, 0.5), inset 0 1.5px 2px rgba(56, 189, 248, 0.7)'
              : '0 10px 25px -4px rgba(37, 99, 235, 0.4), 0 4px 10px rgba(0, 0, 0, 0.2), inset 0 1.5px 2px rgba(56, 189, 248, 0.7)'
          }}
        >
          {/* Official High-Resolution Insignia Artwork */}
          <img
            src={insigniaImage}
            alt="Insignia Rentacard Trujillo - Telemetría GPS Satelital y Lujo Automotriz"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="eager"
          />

          {/* Ambient Cyber Light Glint */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 via-transparent to-sky-400/20 pointer-events-none" />

          {/* Chamfered Beveled Inner Ring */}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-sky-400/30 pointer-events-none" />
        </div>

        {/* ============================================================== */}
        {/* BRAND WORDMARK: RENTACARD TRUJILLO • TELEMETRÍA SATELITAL      */}
        {/* ============================================================== */}
        {variant !== 'emblem-only' && (
          <div className="flex flex-col justify-center leading-none">
            {/* Primary Brand Name */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                className={`font-display ${titleSizes[size]} font-black italic tracking-tight transition-colors ${
                  isDark ? 'text-white' : 'text-[#060c18]'
                }`}
              >
                RENTA
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-400 drop-shadow-[0_2px_10px_rgba(56,189,248,0.35)]">
                  CARD
                </span>
              </span>

              {/* Exclusive Trujillo Identity Tag */}
              <span className="font-display font-extrabold text-xs tracking-wider uppercase text-sky-500 bg-sky-950/80 px-2 py-0.5 rounded-md border border-sky-400/40 shadow-xs">
                TRUJILLO
              </span>

              {/* High-Tech Telematics Live GPS Badge */}
              <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-950 via-slate-900 to-black text-sky-400 border border-sky-400/40 text-[9px] font-mono font-black px-2 py-0.5 rounded-lg uppercase tracking-wider shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                <span className="text-sky-300">GPS SATELLITAL</span>
              </div>
            </div>

            {/* Subtitle / Brand Ethos */}
            {variant === 'full' && (
              <div className="hidden xs:flex sm:flex items-center gap-2 mt-1">
                <span
                  className={`${taglineSizes[size]} font-black uppercase tracking-[0.2em] ${
                    isDark ? 'text-sky-300/90' : 'text-slate-700'
                  }`}
                >
                  Fuerza • Seguridad • Telemetría 24/7
                </span>
                <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                <span className="hidden md:inline-block text-[10px] font-mono font-bold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200">
                  La Libertad • Trujillo & Perú
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* OPTIONAL MODAL: HIGH-RES INSPECTION OF THE BRAND INSIGNIA       */}
      {/* ============================================================== */}
      {showInsigniaModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setShowInsigniaModal(false)}
        >
          <div
            className="relative bg-gradient-to-b from-[#090f24] to-[#02050f] border border-sky-400/50 p-6 rounded-3xl max-w-md w-full shadow-[0_0_60px_rgba(56,189,248,0.3)] text-white text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowInsigniaModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-64 h-64 mx-auto mb-4 rounded-3xl overflow-hidden border-2 border-sky-400/60 shadow-[0_0_40px_rgba(56,189,248,0.4)]">
              <img
                src={insigniaImage}
                alt="Insignia Oficial Rentacard Trujillo"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="font-display font-black text-2xl tracking-tight text-white mb-1">
              RENTACARD TRUJILLO
            </h3>
            <p className="text-xs font-mono font-bold text-sky-400 tracking-wider uppercase mb-4">
              Insignia Oficial • Telemetría Satelital & Lujo Seguro
            </p>

            <div className="grid grid-cols-2 gap-2 text-left text-xs bg-slate-900/80 p-3.5 rounded-2xl border border-sky-900/50">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Monitoreo 24/7 en Trujillo</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Seguro Todo Riesgo</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Navigation className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Rastreo GPS en vivo</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Radio className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Corte Remoto Anti-Robo</span>
              </div>
            </div>

            <button
              onClick={() => setShowInsigniaModal(false)}
              className="mt-5 w-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 hover:opacity-95 text-white font-bold py-3 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md"
            >
              Cerrar Vista de Insignia
            </button>
          </div>
        </div>
      )}
    </>
  );
}
