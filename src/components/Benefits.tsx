import React, { useState } from 'react';
import { BENEFITS } from '../data';
import { Benefit } from '../types';
import { Gift, Copy, Check, Sparkles, ExternalLink, Flame } from 'lucide-react';

export default function Benefits() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="benefits-page">
      {/* Header section with hotel-like vibe */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 bg-[#ff4d00]/10 text-[#ff4d00] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 fill-[#ff4d00]/20" />
          Club Preferencial Trujillo
        </div>
        <h1 className="font-display font-black text-3xl md:text-4xl text-[#1e1b18] leading-tight italic uppercase">
          Beneficios que Viajan Contigo
        </h1>
        <p className="text-[#7c7267] text-sm mt-2.5">
          Rentar un vehículo con nosotros te abre las puertas a los mejores lugares de Trujillo. Presenta tu contrato de arrendamiento digital y canjea cupones exclusivos en restaurantes, cafeterías y combustible.
        </p>
      </div>

      {/* Grid listing benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {BENEFITS.map((benefit) => {
          const isCopied = copiedId === benefit.id;
          return (
            <div 
              key={benefit.id}
              className="bg-white rounded-3xl border border-[#ebdcd0]/60 overflow-hidden flex flex-col md:flex-row shadow-xs group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              id={`benefit-card-${benefit.id}`}
            >
              {/* Image side with voucher gradient */}
              <div className={`md:w-1/3 bg-gradient-to-br ${benefit.bgGradient} p-6 flex flex-col justify-between text-white relative min-h-[140px]`}>
                {/* Decorative cutouts to look like tickets */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#fdfaf6] hidden md:block"></div>
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#fdfaf6] hidden md:block"></div>

                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded-md">
                    {benefit.category}
                  </span>
                  <div className="font-display font-black italic text-xl mt-3 leading-tight">
                    {benefit.discount}
                  </div>
                </div>

                <div className="text-[11px] font-mono tracking-wider opacity-85 mt-2">
                  CONTRATO ACTIVO
                </div>
              </div>

              {/* Text / Action side */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#ff4d00] tracking-wider uppercase block mb-1">
                    {benefit.partner}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#1e1b18] mb-2 leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-[#7c7267] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#f1ede6] flex items-center justify-between gap-3">
                  {/* Coupon Code Section */}
                  <div className="bg-[#f7f1eb] border border-[#ebdcd0] rounded-xl px-3 py-2 flex items-center justify-between gap-2 grow">
                    <span className="font-mono text-xs font-bold text-[#1e1b18] tracking-widest">{benefit.code}</span>
                    <button
                      onClick={() => copyToClipboard(benefit.code, benefit.id)}
                      className={`text-[#7c7267] hover:text-[#ff4d00] transition-colors ${isCopied ? 'text-emerald-600' : ''}`}
                      title="Copiar código promocional"
                    >
                      {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Redeem Action */}
                  <button 
                    onClick={() => alert(`¡Listo! Muestra tu contrato de alquiler activo de Rentacard junto al código "${benefit.code}" en el establecimiento para disfrutar del beneficio.`)}
                    className="bg-[#1e1b18] hover:bg-[#ff4d00] text-white p-2.5 rounded-xl transition-all hover:scale-105"
                    title="Ver cómo canjear"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bonus Callout Banner */}
      <div className="bg-[#ff4d00] rounded-3xl p-8 md:p-10 text-white relative overflow-hidden shadow-lg shadow-[#ff4d00]/10" id="benefits-banner-callout">
        {/* Decorative elements */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 pointer-events-none hidden md:block">
          <svg className="w-full h-full text-white" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 L100 50 L50 100 L0 50 Z" />
          </svg>
        </div>

        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 text-white px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-4">
            <Flame className="w-3.5 h-3.5 fill-white" />
            PROMOCIÓN DE TEMPORADA
          </div>
          <h2 className="font-display font-black italic text-2xl md:text-4xl uppercase tracking-tight leading-tight">
            ¿Primer viaje a Trujillo? <br />Te regalamos lavado premium gratis
          </h2>
          <p className="text-white/80 text-sm mt-3 leading-relaxed">
            Por alquileres de más de 3 días, recibe un lavado exterior e interior premium completamente gratuito al devolver tu vehículo. Mantén tu auto brillante en el desierto norteño.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="bg-white/15 px-4 py-2 rounded-xl text-xs font-semibold backdrop-blur-xs">
              Código: <span className="font-mono font-bold tracking-wider text-amber-300">TRU_LAVADO24</span>
            </div>
            <div className="text-xs text-white/95 flex items-center font-semibold">
              * Válido hasta fin de mes.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
