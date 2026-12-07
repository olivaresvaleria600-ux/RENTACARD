import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, CheckCircle, Send, Star } from 'lucide-react';

export default function OfficeContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="office-contact-page">
      
      {/* Header section with hotel-like vibe */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 bg-[#ff4d00]/10 text-[#ff4d00] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <MapPin className="w-3.5 h-3.5" />
          Oficina Central Trujillo
        </div>
        <h1 className="font-display font-black text-3xl md:text-4xl text-[#1e1b18] leading-tight italic uppercase">
          Visítanos o Contáctanos
        </h1>
        <p className="text-[#7c7267] text-sm mt-2.5">
          ¿Tienes dudas o necesitas un servicio a medida? Estamos ubicados en el corazón de Trujillo para entregarte y recibir tu auto con total rapidez y comodidad.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Office Details & Location Block (7/12 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6" id="office-details-block">
          
          {/* Card detailing location and hours */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#ebdcd0]/60 relative overflow-hidden flex flex-col md:flex-row justify-between gap-6">
            <div className="flex-1">
              <h2 className="font-display font-black text-xl text-[#1e1b18] uppercase tracking-tight italic mb-4">
                Rentacard Central Office
              </h2>
              
              <div className="flex flex-col gap-4">
                {/* Location */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#ff4d00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-mono font-bold text-[#7c7267] uppercase tracking-wider">Dirección</span>
                    <span className="text-xs font-semibold text-[#1e1b18] leading-normal block mt-0.5">
                      Av. Larco 1240, Trujillo, Perú <br />
                      <span className="text-[#7c7267] font-medium">(A pocas cuadras de la Universidad Nacional de Trujillo)</span>
                    </span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#ff4d00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-mono font-bold text-[#7c7267] uppercase tracking-wider">Horario de Atención</span>
                    <span className="text-xs font-semibold text-[#1e1b18] leading-normal block mt-0.5">
                      Lunes a Domingo — 7:00 AM a 10:00 PM <br />
                      <span className="text-emerald-600 font-bold">Abierto feriados y fines de semana</span>
                    </span>
                  </div>
                </div>

                {/* Direct Line */}
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#ff4d00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-mono font-bold text-[#7c7267] uppercase tracking-wider">Teléfono de Soporte</span>
                    <span className="text-xs font-semibold text-[#1e1b18] block mt-0.5">
                      +51 944 821 345 <span className="text-[#7c7267] font-medium">(Llamadas / WhatsApp)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Trujillo map image pin or placeholder badge */}
            <div className="md:w-[180px] bg-[#f7f1eb] rounded-2xl p-4 border border-[#ebdcd0]/60 flex flex-col justify-between text-center min-h-[140px]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#ff4d00] uppercase block">Punto de Entrega</span>
                <span className="text-xs font-black text-[#1e1b18] uppercase mt-2 block font-display">Aeropuerto & Hoteles</span>
              </div>
              <p className="text-[10px] text-[#7c7267] leading-relaxed">
                Entregamos y recogemos tu auto gratis en el Aeropuerto de Huanchaco o en tu hotel de Trujillo.
              </p>
              <div className="bg-emerald-50 text-emerald-700 text-[10px] font-bold py-1 rounded-md border border-emerald-200">
                ✓ Servicio Incluido
              </div>
            </div>
          </div>

          {/* Interactive Simulated Map Box */}
          <div className="bg-white rounded-3xl p-4 border border-[#ebdcd0]/60 h-[280px] overflow-hidden relative">
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold text-[#7c7267] uppercase tracking-wider border border-[#ebdcd0] z-10">
              📍 Vista Satelital Av. Larco 1240
            </div>
            
            {/* SVG custom illustration of Av Larco near Ovalo Papal */}
            <svg viewBox="0 0 400 200" className="w-full h-full bg-[#fcf8f2] select-none">
              <rect width="100%" height="100%" fill="#faf5ee" />
              {/* Roads drawing */}
              <path d="M 0,100 L 400,100" stroke="#ebdcd0" strokeWidth="40" />
              <path d="M 0,100 L 400,100" stroke="#9a8a7c" strokeWidth="2" strokeDasharray="6,6" />
              
              <path d="M 150,0 L 150,200" stroke="#ebdcd0" strokeWidth="30" />
              <path d="M 150,0 L 150,200" stroke="#9a8a7c" strokeWidth="2" strokeDasharray="6,6" />

              {/* Road names labels */}
              <text x="30" y="70" fill="#a09184" fontSize="9" fontWeight="bold" fontFamily="var(--font-mono)">AVENIDA LARCO</text>
              <text x="170" y="30" fill="#a09184" fontSize="9" fontWeight="bold" fontFamily="var(--font-mono)" transform="rotate(90, 170, 30)">AV. MANSICHE</text>

              {/* Surrounding blocks labels */}
              <rect x="10" y="10" width="120" height="60" rx="6" fill="#f1ece5" stroke="#ebdcd0" />
              <text x="30" y="45" fill="#7c7267" fontSize="10" fontWeight="bold">U.N.T.</text>

              <rect x="180" y="10" width="200" height="60" rx="6" fill="#f1ece5" stroke="#ebdcd0" />
              <text x="210" y="45" fill="#7c7267" fontSize="9">Zona Residencial Trujillo</text>

              <rect x="10" y="130" width="120" height="60" rx="6" fill="#f1ece5" stroke="#ebdcd0" />
              <text x="20" y="165" fill="#7c7267" fontSize="9">C.C. Real Plaza</text>

              {/* Rentacard Office highlight pin */}
              <g transform="translate(250, 100)" className="cursor-pointer">
                <circle r="20" fill="#ff4d00" opacity="0.15" className="animate-ping" />
                <path d="M0,-12 C-6,-12 -10,-8 -10,-2 C-10,6 0,15 0,15 C0,15 10,6 10,-2 C10,-8 6,-12 0,-12 Z" fill="#ff4d00" />
                <circle r="4.5" fill="white" cy="-2" />
                <rect x="-45" y="18" width="90" height="15" rx="3" fill="#1e1b18" />
                <text x="0" y="28" fill="white" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="var(--font-sans)">RENTACARD TRUJILLO</text>
              </g>
            </svg>
          </div>

        </div>

        {/* Custom Contact Form (5/12 cols) */}
        <div className="lg:col-span-5" id="custom-request-block">
          <div className="bg-[#f7f1eb] rounded-3xl border border-[#ebdcd0]/60 p-6 shadow-xs">
            <h3 className="font-display font-black text-sm uppercase text-[#1e1b18] tracking-tight border-b border-[#ebdcd0]/80 pb-3 mb-4">
              ¿Deseas una tarifa corporativa o a medida?
            </h3>
            <p className="text-xs text-[#7c7267] mb-5 leading-relaxed">
              Completa el formulario y uno de nuestros agentes te enviará una propuesta de alquiler personalizada en menos de 15 minutos vía correo o WhatsApp.
            </p>

            {isSent ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center flex flex-col items-center">
                <CheckCircle className="w-12 h-12 text-emerald-500 mb-3" />
                <h4 className="font-display font-bold text-emerald-950 text-base">¡Mensaje enviado con éxito!</h4>
                <p className="text-xs text-emerald-800 mt-2">
                  Gracias por comunicarte con Rentacard Trujillo. Un agente comercial te escribirá por WhatsApp enseguida. ¡Mantente atento!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#7c7267]">Nombre completo</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Carlos André"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-white border border-[#ebdcd0] rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#7c7267]">Correo electrónico</label>
                  <input 
                    type="email" 
                    placeholder="Ej. carlos@correo.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white border border-[#ebdcd0] rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#7c7267]">Detalles de tu solicitud</label>
                  <textarea 
                    rows={4}
                    placeholder="Cuéntanos: ¿qué fechas necesitas, deseas entrega en aeropuerto de Huanchaco, o necesitas un auto premium?"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="bg-white border border-[#ebdcd0] rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18] resize-none"
                  ></textarea>
                </div>

                <div className="bg-white/60 p-3.5 rounded-xl border border-[#ebdcd0]/40 flex items-start gap-2.5 text-[11px] text-[#7c7267] mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Tratamiento de datos personales 100% seguro de acuerdo con la legislación peruana.</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1e1b18] hover:bg-[#ff4d00] text-white py-3 rounded-xl font-bold tracking-wider uppercase text-xs transition-colors flex items-center justify-center gap-2"
                  id="btn-submit-contact-form"
                >
                  <Send className="w-3.5 h-3.5" />
                  Enviar Solicitud
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
