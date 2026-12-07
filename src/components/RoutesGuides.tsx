import React, { useState, useMemo } from 'react';
import { DESTINATIONS, PERU_DEPARTMENTS_LIST, PERU_CITIES_INFO } from '../data';
import { RouteDestination, PeruCity } from '../types';
import InteractiveMap from './InteractiveMap';
import { Sparkles, Send, Map, Compass, Navigation, Landmark } from 'lucide-react';

interface RoutesGuidesProps {
  selectedCity: PeruCity;
  onChangeCity: (city: PeruCity) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

export default function RoutesGuides({ selectedCity, onChangeCity }: RoutesGuidesProps) {
  const filteredDestinations = useMemo(() => {
    if (selectedCity === 'Todas') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.city === selectedCity);
  }, [selectedCity]);

  const [selectedDest, setSelectedDest] = useState<RouteDestination>(DESTINATIONS[0]);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: '¡Hola! Soy tu guía de rutas Rentacard en los 24 departamentos del Perú y Callao. ¿A qué región o ciudad deseas viajar hoy? Te recomiendo el mejor auto entre los 10+ disponibles en cada sede.'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    '¿Qué auto recomiendan para el Valle Sagrado en Cusco?',
    '¿Cuál es la mejor ruta de playas en Piura y Tumbes?',
    '¿Qué auto alquilar en Huaraz y la Cordillera Blanca?',
    'Ruta recomendada por Tarapoto, Oxapampa o Chachapoyas'
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let responseText = '';
      const lowercaseText = text.toLowerCase();

      if (lowercaseText.includes('cusco') || lowercaseText.includes('valle') || lowercaseText.includes('huaraz') || lowercaseText.includes('ancash')) {
        responseText = 'Para rutas de sierra como **Cusco (Valle Sagrado, Maras)** o **Áncash (Huaraz, Llanganuco)** te recomendamos la **Subaru Crosstrek AWD** o la **Toyota Fortuner 4x4 SRV**. Tienen tracción integral y gran potencia en altura.';
      } else if (lowercaseText.includes('piura') || lowercaseText.includes('tumbes') || lowercaseText.includes('mancora') || lowercaseText.includes('punta sal')) {
        responseText = 'En **Piura (Máncora, Colán)** y **Tumbes (Punta Sal, Zorritos)** la **Mazda CX-5 Touring** o la **Changan CS35 Plus Turbo** son ideales por su aire acondicionado potente y amplio espacio para equipaje de playa.';
      } else if (lowercaseText.includes('tarapoto') || lowercaseText.includes('oxapampa') || lowercaseText.includes('chachapoyas') || lowercaseText.includes('selva')) {
        responseText = 'Para **San Martín (Tarapoto, Sauce)**, **Pasco (Oxapampa, Pozuzo)** o **Amazonas (Kuélap, Gocta)** te sugerimos la **Renault Stepway Crossover** o la **Toyota Fortuner 4x4** por su despeje al suelo y excelente suspensión.';
      } else {
        responseText = 'En cada uno de los **24 departamentos del Perú y el Callao** contamos con al menos **10 vehículos disponibles** (desde el Hyundai Accent, Toyota Yaris y Corolla Híbrido hasta SUVs y 4x4) con propietarios y papeles SUNARP/DIPROVE verificados.';
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: responseText
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 900);
  };

  const activeCityShort = selectedCity !== 'Todas' ? PERU_CITIES_INFO[selectedCity]?.shortName : 'Todo el Perú';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="routes-guides-page">
      
      {/* Title & Department Filter */}
      <div className="mb-8 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-[#ff4d00]/10 text-[#ff4d00] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <Compass className="w-3.5 h-3.5" />
          Guía Nacional de Rutas • {activeCityShort}
        </div>
        <h1 className="font-display font-black text-3xl md:text-4xl text-[#1e1b18] leading-tight italic uppercase">
          Rutas Turísticas en {activeCityShort}
        </h1>
        <p className="text-[#7c7267] text-sm mt-2 mb-5">
          Elige cualquier departamento del Perú para descubrir sus principales destinos turísticos, tiempos de viaje y el vehículo recomendado.
        </p>

        {/* Department Select Dropdown */}
        <div className="flex justify-center">
          <select
            value={selectedCity}
            onChange={(e) => onChangeCity(e.target.value as PeruCity)}
            className="bg-white border-2 border-[#ff4d00] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#1e1b18] focus:outline-none cursor-pointer"
          >
            <option value="Todas">🇵🇪 Ver Rutas de Todos los Departamentos ({DESTINATIONS.length} rutas)</option>
            {PERU_DEPARTMENTS_LIST.map((dept) => (
              <option key={dept.name} value={dept.name}>
                📍 {dept.name} — {dept.cities}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Interactive Map */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <Map className="w-5 h-5 text-[#ff4d00]" />
          <h2 className="font-display font-bold text-lg text-[#1e1b18] uppercase tracking-wide">
            Mapa Interactivo de Destinos y Distancias
          </h2>
        </div>
        <InteractiveMap onSelectDestination={(dest) => setSelectedDest(dest)} />
      </div>

      {/* Bottom Grid: List of destinations filtered by Peru Department & Route Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 flex flex-col gap-4" id="destinations-list">
          <div className="flex items-center justify-between border-b border-[#ebdcd0]/60 pb-3">
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-[#ff4d00]" />
              <h2 className="font-display font-bold text-lg text-[#1e1b18] uppercase tracking-wide">
                Rutas en {activeCityShort} ({filteredDestinations.length})
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDestinations.map((dest) => {
              const isSelected = selectedDest.id === dest.id;
              const shortDept = PERU_CITIES_INFO[dest.city]?.shortName || dest.city;
              return (
                <div 
                  key={dest.id}
                  onClick={() => setSelectedDest(dest)}
                  className={`bg-white p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-3 group ${
                    isSelected 
                      ? 'border-[#ff4d00] ring-1 ring-[#ff4d00]/30 shadow-xs' 
                      : 'border-[#ebdcd0]/60 hover:border-[#ebdcd0] hover:shadow-xs'
                  }`}
                  id={`dest-item-${dest.id}`}
                >
                  <div className="flex gap-3.5 items-center">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 relative">
                      <img 
                        src={dest.image} 
                        alt={dest.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-mono uppercase font-bold text-[#ff4d00] block">
                        📍 {shortDept} • Terreno {dest.difficulty}
                      </span>
                      <h3 className="font-display font-bold text-sm text-[#1e1b18] truncate group-hover:text-[#ff4d00] transition-colors">
                        {dest.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-[#7c7267] font-medium">
                        <span className="flex items-center gap-1">
                          <Navigation className="w-3 h-3 text-[#ff4d00]" />
                          {dest.distance}
                        </span>
                        <span>•</span>
                        <span>{dest.time}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#7c7267] leading-relaxed">
                    {dest.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Route Assistant Box */}
        <div className="bg-[#f7f1eb] rounded-3xl border border-[#ebdcd0]/60 p-5 flex flex-col h-[460px] shadow-sm" id="ai-chat-assistant">
          <div className="flex items-center gap-2 pb-3 border-b border-[#ebdcd0] shrink-0">
            <div className="bg-[#ff4d00]/15 text-[#ff4d00] p-1.5 rounded-lg">
              <Sparkles className="w-4 h-4 fill-[#ff4d00]/10" />
            </div>
            <div>
              <h3 className="font-display font-black text-sm uppercase text-[#1e1b18] tracking-tight">
                Consultor de Rutas Perú
              </h3>
              <span className="block text-[9px] font-mono font-bold text-emerald-600 uppercase tracking-widest">
                ● 25 REGIONES DEL PERÚ
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-3 custom-scrollbar pr-1" id="chat-messages-container">
            {chatMessages.map((msg) => (
              <div 
                key={msg.id}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#ff4d00] text-white self-end font-medium rounded-tr-none'
                    : 'bg-white text-[#1e1b18] border border-[#ebdcd0]/60 self-start rounded-tl-none whitespace-pre-line'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="bg-white/60 text-[#7c7267] self-start rounded-2xl rounded-tl-none px-4 py-2 text-xs border border-[#ebdcd0]/40 flex items-center gap-1.5">
                <span className="font-mono text-[10px]">Calculando ruta en Perú...</span>
              </div>
            )}
          </div>

          <div className="pb-3 overflow-x-auto shrink-0 flex gap-1.5 no-scrollbar py-1">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="bg-white/80 hover:bg-white text-[10px] font-semibold text-[#7c7267] hover:text-[#ff4d00] px-2.5 py-1 rounded-lg border border-[#ebdcd0]/40 whitespace-nowrap shrink-0 transition-colors"
              >
                {q.substring(0, 26)}...
              </button>
            ))}
          </div>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(chatInput);
            }}
            className="flex items-center gap-2 shrink-0 pt-2 border-t border-[#ebdcd0]/60"
          >
            <input 
              type="text"
              placeholder="Consulta sobre rutas en cualquier departamento..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-white border border-[#ebdcd0]/80 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#ff4d00] text-[#1e1b18]"
              id="chat-text-input"
            />
            <button 
              type="submit"
              className="bg-[#ff4d00] hover:bg-[#e03e00] text-white p-2.5 rounded-xl transition-all"
              id="btn-chat-send"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
