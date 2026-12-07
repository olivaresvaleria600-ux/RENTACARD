import { Car, RouteDestination, Benefit, Review, OwnerVehicleSubmission, PeruCity, PeruDepartment, CarCategory, ActiveRentalTrip } from './types';

export interface DepartmentMetadata {
  name: PeruDepartment;
  shortName: string;
  cities: string;
  macroRegion: 'Costa' | 'Sierra' | 'Selva';
  platePrefix: string;
  officeAddress: string;
  airportName: string;
  tagline: string;
  heroSubtitle: string;
  featuredRoutes: Array<{
    name: string;
    distance: string;
    time: string;
    difficulty: 'Fácil' | 'Moderado' | 'Aventura';
    description: string;
    image: string;
    tags: string[];
  }>;
}

export const PERU_DEPARTMENTS_LIST: DepartmentMetadata[] = [
  {
    name: 'La Libertad (Trujillo / Huanchaco)',
    shortName: 'La Libertad',
    cities: 'Trujillo, Huanchaco, Pacasmayo, Chepén, Otuzco',
    macroRegion: 'Costa',
    platePrefix: 'T',
    officeAddress: 'Av. Larco 1240, Urb. Los Pinos, Trujillo',
    airportName: 'Aeropuerto Cap. FAP Carlos Martínez de Pinillos (Huanchaco)',
    tagline: 'Capital de la Eterna Primavera',
    heroSubtitle: 'Recorre libremente Huanchaco, Chan Chan, las Huacas del Sol y la Luna, Pacasmayo y la Laguna de Conache.',
    featuredRoutes: [
      {
        name: 'Balneario de Huanchaco y Chan Chan (Trujillo)',
        distance: '13 km',
        time: '20 min',
        difficulty: 'Fácil',
        description: 'Famoso por los milenarios Caballitos de Totora, la ciudadela de barro de Chan Chan y el mejor ceviche norteño.',
        image: 'https://images.unsplash.com/photo-1589979482837-e74f2e145060?auto=format&fit=crop&q=80&w=600',
        tags: ['Playa', 'Arqueología', 'Gastronomía']
      },
      {
        name: 'Laguna de Conache y Huacas de Moche',
        distance: '15 km',
        time: '30 min',
        difficulty: 'Moderado',
        description: 'Oasis rodeado de inmensas dunas de arena para sandboarding y templos policromados Moche.',
        image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=600',
        tags: ['Dunas', 'Moche', 'Aventura']
      }
    ]
  },
  {
    name: 'Lima (Miraflores / Surco / Norte)',
    shortName: 'Lima',
    cities: 'Miraflores, San Isidro, Surco, Barranco, Huacho, Cañete',
    macroRegion: 'Costa',
    platePrefix: 'B',
    officeAddress: 'Av. Larco 880, Miraflores, Lima',
    airportName: 'Terminal Metropolitano / Conexión Jorge Chávez',
    tagline: 'Costa Verde, Negocios y Escapadas al Sur y Norte Chico',
    heroSubtitle: 'Muévete con seguridad por Miraflores, San Isidro y Barranco o viaja hacia Punta Hermosa, Asia, Lunahuaná y Caral.',
    featuredRoutes: [
      {
        name: 'Circuito de Playas Costa Verde, Miraflores y Barranco',
        distance: '10 km',
        time: '20 min',
        difficulty: 'Fácil',
        description: 'Recorre los malecones frente al Océano Pacífico, el Puente de los Suspiros y los mejores restaurantes del mundo.',
        image: 'https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&q=80&w=600',
        tags: ['Costa Verde', 'Gastronomía', 'Ciudad']
      },
      {
        name: 'Escapada a Lunahuaná, Punta Hermosa y Caral',
        distance: '140 km',
        time: '2h 10m',
        difficulty: 'Moderado',
        description: 'Canotaje y viñedos en el valle de Cañete (Lunahuaná) o visita a la ciudad más antigua de América en Supe.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
        tags: ['Sol', 'Canotaje', 'Panamericana']
      }
    ]
  },
  {
    name: 'Callao (La Punta / Aeropuerto)',
    shortName: 'Callao',
    cities: 'Callao Monumental, La Punta, Bellavista, Ventanilla',
    macroRegion: 'Costa',
    platePrefix: 'C',
    officeAddress: 'Av. Elmer Faucett 2800 (Frente al Aeropuerto Jorge Chávez)',
    airportName: 'Aeropuerto Internacional Jorge Chávez (Callao)',
    tagline: 'Entrega Inmediata en Aeropuerto y Balneario La Punta',
    heroSubtitle: 'Recoge tu vehículo apenas aterrices en el Aeropuerto Jorge Chávez y recorre La Punta, el Real Felipe y toda la costa.',
    featuredRoutes: [
      {
        name: 'Fortaleza del Real Felipe, Callao Monumental y La Punta',
        distance: '9 km',
        time: '18 min',
        difficulty: 'Fácil',
        description: 'Arte urbano, historia virreinal en el Real Felipe y brisa marina frente a las Islas Palomino en La Punta.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
        tags: ['Puerto', 'Historia', 'Mar']
      }
    ]
  },
  {
    name: 'Cusco (Cusco / Valle Sagrado)',
    shortName: 'Cusco',
    cities: 'Cusco, Urubamba, Ollantaytambo, Pisac, Sicuani',
    macroRegion: 'Sierra',
    platePrefix: 'X',
    officeAddress: 'Av. El Sol 540, Centro Histórico, Cusco',
    airportName: 'Aeropuerto Internacional Alejandro Velasco Astete',
    tagline: 'Valle Sagrado de los Incas y Rutas Andinas',
    heroSubtitle: 'Explora Pisac, Ollantaytambo, Maras, Moray, Chinchero y el Valle Sur a tu propio ritmo con autos y 4x4 verificados.',
    featuredRoutes: [
      {
        name: 'Valle Sagrado: Pisac, Urubamba y Ollantaytambo',
        distance: '62 km',
        time: '70 min',
        difficulty: 'Moderado',
        description: 'Ruta escénica asfaltada entre montañas sagradas, mercados artesanales e imponentes fortalezas incas.',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=600',
        tags: ['Valle Sagrado', 'Inca', 'Paisajes']
      },
      {
        name: 'Salineras de Maras, Andenes de Moray y Chinchero',
        distance: '48 km',
        time: '55 min',
        difficulty: 'Aventura',
        description: 'Laboratorios agrícolas circulares incas y miles de pozas de sal milenaria con vista a la cordillera Urubamba.',
        image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=600',
        tags: ['Salineras', 'Arqueología', '4x4']
      }
    ]
  },
  {
    name: 'Arequipa (Arequipa / Camaná)',
    shortName: 'Arequipa',
    cities: 'Arequipa, Yanahuara, Cayma, Camaná, Chivay, Mollendo',
    macroRegion: 'Sierra',
    platePrefix: 'V',
    officeAddress: 'Av. Ejército 710, Yanahuara, Arequipa',
    airportName: 'Aeropuerto Internacional Alfredo Rodríguez Ballón',
    tagline: 'Ciudad Blanca, Volcanes y Cañón del Colca',
    heroSubtitle: 'Viaja con confort hacia la Ruta del Sillar, Mirador de Yanahuara, playas de Camaná/Mollendo y el Valle del Colca.',
    featuredRoutes: [
      {
        name: 'Reserva Salinas, Pampa Cañahuas y Cañón del Colca',
        distance: '150 km',
        time: '2h 40m',
        difficulty: 'Aventura',
        description: 'Atraviesa la reserva nacional avistando vicuñas y el volcán Misti rumbo a los baños termales de Chivay y la Cruz del Cóndor.',
        image: 'https://images.unsplash.com/photo-1518638150341-f8121f87c862?auto=format&fit=crop&q=80&w=600',
        tags: ['Volcanes', 'Colca', 'Cordillera']
      }
    ]
  },
  {
    name: 'Piura (Piura / Máncora / Talara)',
    shortName: 'Piura',
    cities: 'Piura, Máncora, Los Órganos, Talara, Sullana, Paita, Catacaos',
    macroRegion: 'Costa',
    platePrefix: 'P',
    officeAddress: 'Av. Andrés Avelino Cáceres 320, Urb. Miraflores, Piura',
    airportName: 'Aeropuerto Cap. FAP Guillermo Concha Iberico (Piura) / Talara',
    tagline: 'Sol Todo el Año: Máncora, Vichayito y Colán',
    heroSubtitle: 'Disfruta del norte peruano, desde Catacaos y Colán hasta las aguas cálidas de Máncora, Los Órganos y Cabo Blanco.',
    featuredRoutes: [
      {
        name: 'Ruta de Playas del Norte: Colán, El Ñuro y Máncora',
        distance: '180 km',
        time: '2h 15m',
        difficulty: 'Fácil',
        description: 'Recorre las mejores playas de aguas cálidas del Perú, nado con tortugas en El Ñuro y surf en Máncora.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
        tags: ['Playas', 'Surf', 'Sol']
      }
    ]
  },
  {
    name: 'Lambayeque (Chiclayo / Pimentel)',
    shortName: 'Lambayeque',
    cities: 'Chiclayo, Pimentel, Lambayeque, Ferreñafe, Monsefú',
    macroRegion: 'Costa',
    platePrefix: 'M',
    officeAddress: 'Av. José Balta 920, Chiclayo',
    airportName: 'Aeropuerto Internacional Cap. FAP José A. Quiñones',
    tagline: 'Cuna del Señor de Sipán y Balneario de Pimentel',
    heroSubtitle: 'Recorre el Museo Tumbas Reales de Sipán, el muelle de Pimentel, el Bosque de Pómac y la reserva de Chaparrí.',
    featuredRoutes: [
      {
        name: 'Circuito Mochica: Sipán, Túcume y Playa Pimentel',
        distance: '14 km',
        time: '22 min',
        difficulty: 'Fácil',
        description: 'Conecta el centro de Chiclayo con los museos arqueológicos de Lambayeque y el atardecer en el muelle de Pimentel.',
        image: 'https://images.unsplash.com/photo-1589979482837-e74f2e145060?auto=format&fit=crop&q=80&w=600',
        tags: ['Sipán', 'Playa', 'Gastronomía']
      }
    ]
  },
  {
    name: 'Ica (Ica / Paracas / Nazca)',
    shortName: 'Ica',
    cities: 'Ica, Paracas, Pisco, Chincha, Nazca',
    macroRegion: 'Costa',
    platePrefix: 'Y',
    officeAddress: 'Av. Los Maestros 410 (Camino a Huacachina), Ica',
    airportName: 'Aeropuerto Capitán FAP Renán Elías Olivera (Pisco)',
    tagline: 'Oasis de la Huacachina, Reserva de Paracas y Viñedos',
    heroSubtitle: 'Conduce entre viñedos pisqueros, las playas rojas de la Reserva Nacional de Paracas, Huacachina y las Líneas de Nazca.',
    featuredRoutes: [
      {
        name: 'Reserva Nacional de Paracas y Oasis de Huacachina',
        distance: '72 km',
        time: '60 min',
        difficulty: 'Fácil',
        description: 'Pistas escénicas frente al desierto y el mar en Paracas combinadas con la ruta de bodegas de Pisco en Ica.',
        image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=600',
        tags: ['Oasis', 'Paracas', 'Viñedos']
      }
    ]
  },
  {
    name: 'Áncash (Huaraz / Chimbote)',
    shortName: 'Áncash',
    cities: 'Huaraz, Carhuaz, Yungay, Caraz, Chimbote, Casma',
    macroRegion: 'Sierra',
    platePrefix: 'H',
    officeAddress: 'Av. Luzuriaga 680, Huaraz / Av. Pardo 420, Chimbote',
    airportName: 'Aeropuerto Comandante FAP Germán Arias Graziani (Anta - Huaraz)',
    tagline: 'Cordillera Blanca, Callejón de Huaylas y Playas de Tuquillo',
    heroSubtitle: 'Recorre Carhuaz, Yungay, la Laguna de Llanganuco, el Nevado Pastoruri o las playas de Tuquillo en Huarmey.',
    featuredRoutes: [
      {
        name: 'Callejón de Huaylas, Llanganuco y Chavín de Huántar',
        distance: '84 km',
        time: '1h 45m',
        difficulty: 'Aventura',
        description: 'Vistas imponentes del Huascarán, lagunas color turquesa en el Parque Nacional Huascarán y el templo milenario de Chavín.',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=600',
        tags: ['Cordillera Blanca', 'Lagunas', '4x4']
      }
    ]
  },
  {
    name: 'Cajamarca (Cajamarca / Jaén)',
    shortName: 'Cajamarca',
    cities: 'Cajamarca, Baños del Inca, Jaén, Celendín, Chota',
    macroRegion: 'Sierra',
    platePrefix: 'M',
    officeAddress: 'Av. Evitamiento Norte 520, Cajamarca',
    airportName: 'Aeropuerto Mayor General FAP Armando Revoredo Iglesias',
    tagline: 'Baños del Inca, Cumbemayo y Granja Porcón',
    heroSubtitle: 'Explora la campiña cajamarquina, las Ventanillas de Otuzco, el bosque de piedras de Cumbemayo y las aguas termales.',
    featuredRoutes: [
      {
        name: 'Circuito Baños del Inca, Cumbemayo y Granja Porcón',
        distance: '30 km',
        time: '45 min',
        difficulty: 'Moderado',
        description: 'Bosques de pinos, formaciones rocosas preincas en Cumbemayo y relajantes pozas termales.',
        image: 'https://images.unsplash.com/photo-1518638150341-f8121f87c862?auto=format&fit=crop&q=80&w=600',
        tags: ['Termales', 'Bosques', 'Historia']
      }
    ]
  },
  {
    name: 'Junín (Huancayo / Chanchamayo)',
    shortName: 'Junín',
    cities: 'Huancayo, Jauja, Tarma, La Merced, San Ramón (Chanchamayo)',
    macroRegion: 'Sierra',
    platePrefix: 'W',
    officeAddress: 'Av. Ferrocarril 1120, El Tambo, Huancayo',
    airportName: 'Aeropuerto Francisco Carlé (Jauja)',
    tagline: 'Valle del Mantaro y Selva Central de Chanchamayo',
    heroSubtitle: 'Viaja desde Huancayo, Ingenio y la Laguna de Paca hasta las cataratas y cafetales de Tarma, La Merced y San Ramón.',
    featuredRoutes: [
      {
        name: 'Valle del Mantaro, Laguna de Paca y Selva de Chanchamayo',
        distance: '110 km',
        time: '2h 10m',
        difficulty: 'Moderado',
        description: 'Desciende desde los Andes centrales pasando por Tarma ("La Perla de los Andes") hasta las cataratas de La Merced.',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=600',
        tags: ['Valle del Mantaro', 'Selva Central', 'Cataratas']
      }
    ]
  },
  {
    name: 'Puno (Puno / Juliaca)',
    shortName: 'Puno',
    cities: 'Puno, Juliaca, Chucuito, Lampa, Copacabana',
    macroRegion: 'Sierra',
    platePrefix: 'Z',
    officeAddress: 'Av. La Torre 450, Puno / Salida Aeropuerto Juliaca',
    airportName: 'Aeropuerto Internacional Inca Manco Cápac (Juliaca)',
    tagline: 'Lago Titicaca, Sillustani y Ruta del Sol',
    heroSubtitle: 'Conduce bordeando el Lago Titicaca hacia las Chullpas de Sillustani, Aramu Muru, Chucuito y la ciudad rosada de Lampa.',
    featuredRoutes: [
      {
        name: 'Complejo Sillustani, Chucuito y Portal de Aramu Muru',
        distance: '35 km',
        time: '40 min',
        difficulty: 'Fácil',
        description: 'Panorámicas inolvidables de la laguna Umayo y el Lago Titicaca a más de 3,800 m.s.n.m.',
        image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=600',
        tags: ['Titicaca', 'Altiplano', 'Cultura']
      }
    ]
  },
  {
    name: 'San Martín (Tarapoto / Moyobamba)',
    shortName: 'San Martín',
    cities: 'Tarapoto, Lamas, Sauce, Moyobamba, Rioja',
    macroRegion: 'Selva',
    platePrefix: 'S',
    officeAddress: 'Av. Circunvalación 640, Tarapoto',
    airportName: 'Aeropuerto Cadete FAP Guillermo del Castillo Paredes (Tarapoto)',
    tagline: 'Ciudad de las Palmeras, Laguna Azul y Cataratas',
    heroSubtitle: 'Recorre el Castillo de Lamas, las Cataratas de Ahuashiyacu, la Laguna Azul de Sauce y el Alto Mayo (Moyobamba y Rioja).',
    featuredRoutes: [
      {
        name: 'Laguna Azul de Sauce, Lamas y Cataratas de Ahuashiyacu',
        distance: '52 km',
        time: '1h 15m',
        difficulty: 'Moderado',
        description: 'Carretera Fernando Belaúnde Terry rodeada de selva alta, miradores amazónicos y aguas cristalinas.',
        image: 'https://images.unsplash.com/photo-1518638150341-f8121f87c862?auto=format&fit=crop&q=80&w=600',
        tags: ['Laguna Azul', 'Selva Alta', 'Cataratas']
      }
    ]
  },
  {
    name: 'Tacna (Tacna)',
    shortName: 'Tacna',
    cities: 'Tacna, Pocollay, Calana, Pachía, Boca del Río',
    macroRegion: 'Costa',
    platePrefix: 'Z',
    officeAddress: 'Av. Bolognesi 840, Centro Cívico, Tacna',
    airportName: 'Aeropuerto Internacional Coronel FAP Carlos Ciriani Santa Rosa',
    tagline: 'Ciudad Heroica, Valle Viejo y Balneario Boca del Río',
    heroSubtitle: 'Disfruta la ruta del vino y pisco en el Valle Viejo (Pocollay, Calana, Pachía), los petroglifos de Miculla y Boca del Río.',
    featuredRoutes: [
      {
        name: 'Ruta del Valle Viejo, Petroglifos de Miculla y Boca del Río',
        distance: '52 km',
        time: '45 min',
        difficulty: 'Fácil',
        description: 'Sol radiante, campiña vitivinícola, baños termales de Calientes y playas del sur en Boca del Río.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
        tags: ['Valle Viejo', 'Playa', 'Frontera Sur']
      }
    ]
  },
  {
    name: 'Ayacucho (Huamanga / Huanta)',
    shortName: 'Ayacucho',
    cities: 'Ayacucho (Huamanga), Quinua, Huanta, Vilcashuamán',
    macroRegion: 'Sierra',
    platePrefix: 'Y',
    officeAddress: 'Av. Mariscal Cáceres 510, Huamanga, Ayacucho',
    airportName: 'Aeropuerto Coronel FAP Alfredo Mendívil Duarte',
    tagline: 'Aguas Turquesas de Millpu, Quinua y Pampa de Ayacucho',
    heroSubtitle: 'Viaja con total comodidad hacia el Santuario Histórico de la Pampa de Ayacucho, Complejo Wari, Huanta y Millpu.',
    featuredRoutes: [
      {
        name: 'Complejo Wari, Pampa de Ayacucho y Aguas Turquesas de Millpu',
        distance: '37 km',
        time: '45 min',
        difficulty: 'Aventura',
        description: 'Pueblos de maestros artesanos en Quinua y piscinas naturales de color turquesa en Circamarca.',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=600',
        tags: ['Millpu', 'Artesanía', 'Historia']
      }
    ]
  },
  {
    name: 'Tumbes (Tumbes / Punta Sal)',
    shortName: 'Tumbes',
    cities: 'Tumbes, Punta Sal, Zorritos, Puerto Pizarro',
    macroRegion: 'Costa',
    platePrefix: 'P',
    officeAddress: 'Av. Tumbes Norte 410 / Balneario Punta Sal',
    airportName: 'Aeropuerto Cap. FAP Pedro Canga Rodríguez (Tumbes)',
    tagline: 'Paraíso Tropical: Punta Sal, Zorritos y Manglares',
    heroSubtitle: 'Recorre toda la franja costera de aguas tibias en Zorritos, Punta Sal, Cancas y el Santuario de los Manglares de Tumbes.',
    featuredRoutes: [
      {
        name: 'Ruta Costera Zorritos, Punta Sal y Manglares de Tumbes',
        distance: '78 km',
        time: '1h 05m',
        difficulty: 'Fácil',
        description: 'Carretera Panamericana Norte junto al mar con palmeras y playas cálidas todo el año.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
        tags: ['Punta Sal', 'Playa Tropical', 'Manglares']
      }
    ]
  },
  {
    name: 'Huánuco (Huánuco / Tingo María)',
    shortName: 'Huánuco',
    cities: 'Huánuco, Tingo María, Ambo, Tomayquichua',
    macroRegion: 'Sierra',
    platePrefix: 'W',
    officeAddress: 'Jr. General Prado 720, Huánuco / Av. Raimondi, Tingo María',
    airportName: 'Aeropuerto Alf. FAP David Figueroa Fernandini (Huánuco)',
    tagline: 'El Mejor Clima del Mundo, Kotosh y Tingo María',
    heroSubtitle: 'Conduce por el Templo de las Manos Cruzadas de Kotosh, la Casa de la Perricholi y el Parque Nacional Tingo María.',
    featuredRoutes: [
      {
        name: 'Templo de Kotosh y Parque Nacional Tingo María (Bella Durmiente)',
        distance: '120 km',
        time: '2h 15m',
        difficulty: 'Moderado',
        description: 'Conecta el valle primaveral de Huánuco con la Cueva de las Lechuzas y cataratas de Tingo María.',
        image: 'https://images.unsplash.com/photo-1518638150341-f8121f87c862?auto=format&fit=crop&q=80&w=600',
        tags: ['Kotosh', 'Selva Alta', 'Naturaleza']
      }
    ]
  },
  {
    name: 'Ucayali (Pucallpa)',
    shortName: 'Ucayali',
    cities: 'Pucallpa, Yarinacocha, Campo Verde, Aguaytía',
    macroRegion: 'Selva',
    platePrefix: 'U',
    officeAddress: 'Av. Centenario 950, Pucallpa',
    airportName: 'Aeropuerto Internacional Capitán FAP David Abensur Rengifo',
    tagline: 'Laguna de Yarinacocha y Catarata Velo de la Novia',
    heroSubtitle: 'Movilízate con aire acondicionado potente por Pucallpa, el malecón de Yarinacocha y la ruta hacia el Boquerón del Padre Abad.',
    featuredRoutes: [
      {
        name: 'Balneario de Yarinacocha y Boquerón del Padre Abad (Aguaytía)',
        distance: '160 km',
        time: '2h 30m',
        difficulty: 'Moderado',
        description: 'Vía Federico Basadre asfaltada hacia las impresionantes caídas de agua del Velo de la Novia y la Ducha del Diablo.',
        image: 'https://images.unsplash.com/photo-1518638150341-f8121f87c862?auto=format&fit=crop&q=80&w=600',
        tags: ['Amazonía', 'Yarinacocha', 'Cataratas']
      }
    ]
  },
  {
    name: 'Loreto (Iquitos)',
    shortName: 'Loreto',
    cities: 'Iquitos, Punchana, San Juan Bautista, Nauta',
    macroRegion: 'Selva',
    platePrefix: 'L',
    officeAddress: 'Av. Abelardo Quiñones 1040, Iquitos',
    airportName: 'Aeropuerto Internacional Coronel FAP Francisco Secada Vignetta',
    tagline: 'Capital de la Amazonía Peruana y Ruta Iquitos - Nauta',
    heroSubtitle: 'Recorre con confort la ciudad de Iquitos, el complejo de Quistococha, la Reserva Allpahuayo-Mishana y la carretera a Nauta.',
    featuredRoutes: [
      {
        name: 'Carretera Iquitos - Quistococha - Reserva Allpahuayo - Nauta',
        distance: '95 km',
        time: '1h 35m',
        difficulty: 'Fácil',
        description: 'Única autopista amazónica que conecta Iquitos con el puerto de Nauta (origen del río Amazonas) y reservas de biodiversidad.',
        image: 'https://images.unsplash.com/photo-1518638150341-f8121f87c862?auto=format&fit=crop&q=80&w=600',
        tags: ['Río Amazonas', 'Quistococha', 'Reserva']
      }
    ]
  },
  {
    name: 'Amazonas (Chachapoyas)',
    shortName: 'Amazonas',
    cities: 'Chachapoyas, Cocachimba, Lamud, Bagua, Pedro Ruiz',
    macroRegion: 'Selva',
    platePrefix: 'M',
    officeAddress: 'Jr. Amazonas 610, Plaza Mayor, Chachapoyas',
    airportName: 'Aeropuerto de Chachapoyas / Conexión Jaén',
    tagline: 'Fortaleza de Kuélap, Catarata de Gocta y Cañón del Sonche',
    heroSubtitle: 'Explora el reino de los Chachapoyas: conduce hacia Nuevo Tingo (teleférico de Kuélap), Cocachimba (Gocta) y Karajía.',
    featuredRoutes: [
      {
        name: 'Cañón del Sonche, Catarata de Gocta y Teleférico de Kuélap',
        distance: '44 km',
        time: '55 min',
        difficulty: 'Aventura',
        description: 'Rutas escénicas por el valle del Utcubamba hacia una de las cataratas más altas del mundo y la fortaleza de Kuélap.',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=600',
        tags: ['Kuélap', 'Gocta', 'Andes Amazónicos']
      }
    ]
  },
  {
    name: 'Apurímac (Abancay / Andahuaylas)',
    shortName: 'Apurímac',
    cities: 'Abancay, Andahuaylas, Curahuasi, Chalhuanca',
    macroRegion: 'Sierra',
    platePrefix: 'X',
    officeAddress: 'Av. Díaz Bárcenas 520, Abancay / Av. Perú, Andahuaylas',
    airportName: 'Aeropuerto de Andahuaylas',
    tagline: 'Santuario de Ampay, Laguna de Pacucha y Cañón del Apurímac',
    heroSubtitle: 'Recorre los valles interandinos de Abancay, el Mirador de Capitán Rumi en Curahuasi y la hermosa Laguna de Pacucha.',
    featuredRoutes: [
      {
        name: 'Santuario Nacional de Ampay y Laguna de Pacucha',
        distance: '25 km',
        time: '35 min',
        difficulty: 'Moderado',
        description: 'Bosques de intimpa, miradores del Cañón del Apurímac y el complejo arqueológico de Sóndor.',
        image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=600',
        tags: ['Ampay', 'Laguna Pacucha', 'Sierra']
      }
    ]
  },
  {
    name: 'Huancavelica (Huancavelica)',
    shortName: 'Huancavelica',
    cities: 'Huancavelica, Lircay, Pampas, Castrovirreyna',
    macroRegion: 'Sierra',
    platePrefix: 'W',
    officeAddress: 'Av. Celestino Manchego Muñoz 410, Huancavelica',
    airportName: 'Terminal Terrestre Huancavelica',
    tagline: 'Tierra del Mercurio, Seccsachaca y Laguna Choclococha',
    heroSubtitle: 'Viaja con camionetas y autos preparados para altura por Sacsamarca, Uchkus Inkañan y la ruta de los espejos de agua.',
    featuredRoutes: [
      {
        name: 'Complejo de Seccsachaca, Uchkus Inkañan y Choclococha',
        distance: '65 km',
        time: '1h 20m',
        difficulty: 'Aventura',
        description: 'Aguas termales coloniales y lagunas altoandinas espectaculares en la ruta Huancavelica - Castrovirreyna.',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=600',
        tags: ['Altoandino', 'Lagunas', '4x4']
      }
    ]
  },
  {
    name: 'Madre de Dios (Puerto Maldonado)',
    shortName: 'Madre de Dios',
    cities: 'Puerto Maldonado, Tambopata, Tahuamanu',
    macroRegion: 'Selva',
    platePrefix: 'X',
    officeAddress: 'Av. León Velarde 530, Puerto Maldonado',
    airportName: 'Aeropuerto Internacional Padre Aldamiz (Puerto Maldonado)',
    tagline: 'Capital de la Biodiversidad del Perú y Corredor Interoceánico',
    heroSubtitle: 'Conduce por el Puente Billinghurst, el Corredor Vial Interoceánico Sur y los accesos a la Reserva Nacional Tambopata.',
    featuredRoutes: [
      {
        name: 'Corredor Interoceánico, Mirador de la Biodiversidad y Cachuela',
        distance: '18 km',
        time: '25 min',
        difficulty: 'Fácil',
        description: 'Vía asfaltada interoceánica rodeada de castañales y acceso a los embarcaderos turísticos del río Madre de Dios.',
        image: 'https://images.unsplash.com/photo-1518638150341-f8121f87c862?auto=format&fit=crop&q=80&w=600',
        tags: ['Tambopata', 'Interoceánica', 'Selva']
      }
    ]
  },
  {
    name: 'Moquegua (Moquegua / Ilo)',
    shortName: 'Moquegua',
    cities: 'Moquegua, Ilo, Samegua, Torata, Omate',
    macroRegion: 'Costa',
    platePrefix: 'Z',
    officeAddress: 'Av. Balta 620, Moquegua / Malecón Costero, Ilo',
    airportName: 'Aeropuerto de Ilo / Hernán Turcke Podestá',
    tagline: 'Ruta del Pisco Moqueguano, Valle de Torata y Playas de Ilo',
    heroSubtitle: 'Conecta la soleada ciudad de Moquegua y las bodegas coloniales de Samegua/Torata con las playas de Pozo de Lisas en Ilo.',
    featuredRoutes: [
      {
        name: 'Bodegas de Moquegua, Valle de Torata y Puerto de Ilo',
        distance: '92 km',
        time: '1h 10m',
        difficulty: 'Fácil',
        description: 'Excelente carretera costanera y binacional que une la campiña de Torata con el malecón y playas de Ilo.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
        tags: ['Playas de Ilo', 'Ruta del Pisco', 'Sol']
      }
    ]
  },
  {
    name: 'Pasco (Oxapampa / Cerro de Pasco)',
    shortName: 'Pasco',
    cities: 'Oxapampa, Villa Rica, Pozuzo, Huayllay, Cerro de Pasco',
    macroRegion: 'Selva',
    platePrefix: 'W',
    officeAddress: 'Av. San Martín 480, Oxapampa',
    airportName: 'Terminal Oxapampa / Villa Rica',
    tagline: 'Reserva de Biosfera Oxapampa, Pozuzo, Villa Rica y Huayllay',
    heroSubtitle: 'Recorre las colonias austro-alemanas de Oxapampa y Pozuzo, la ruta del café más fino del mundo en Villa Rica y el Bosque de Piedras de Huayllay.',
    featuredRoutes: [
      {
        name: 'Ruta Austro-Alemana: Villa Rica, Oxapampa y Pozuzo',
        distance: '78 km',
        time: '1h 40m',
        difficulty: 'Aventura',
        description: 'Casas tirolesas, cataratas del Parque Nacional Yanachaga-Chemillén, laguna El Oconal y pozas de Agua Salada en Pozuzo.',
        image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=600',
        tags: ['Oxapampa', 'Pozuzo', 'Café Villa Rica']
      }
    ]
  }
];

export const PERU_CITIES_INFO: Record<PeruDepartment, {
  name: PeruDepartment;
  shortName: string;
  cities: string;
  region: string;
  macroRegion: 'Costa' | 'Sierra' | 'Selva';
  officeAddress: string;
  airportName: string;
  tagline: string;
  heroSubtitle: string;
}> = PERU_DEPARTMENTS_LIST.reduce((acc, dept) => {
  acc[dept.name] = {
    name: dept.name,
    shortName: dept.shortName,
    cities: dept.cities,
    region: `${dept.shortName} (${dept.macroRegion})`,
    macroRegion: dept.macroRegion,
    officeAddress: dept.officeAddress,
    airportName: dept.airportName,
    tagline: dept.tagline,
    heroSubtitle: dept.heroSubtitle
  };
  return acc;
}, {} as any);

// 10 distinct base vehicle templates generated for EVERY single one of the 25 Peruvian Departments (250 Cars total!)
interface BaseVehicleTemplate {
  key: string;
  brand: string;
  name: string;
  category: CarCategory;
  basePrice: number;
  transmission: 'manual' | 'automático';
  engine: string;
  fuelType: 'Gasolina' | 'GGL/GNV' | 'Diésel' | 'Híbrido';
  capacity: number;
  luggageCapacity: number;
  year: number;
  image: string;
  rating: number;
  reviewCount: number;
  availabilityPeriod: string;
  descTemplate: (shortCity: string, cities: string) => string;
}

const TEN_VEHICLE_TEMPLATES: BaseVehicleTemplate[] = [
  {
    key: 'kia-picanto',
    brand: 'Kia',
    name: 'Picanto 1.2 LX',
    category: 'Económico',
    basePrice: 75,
    transmission: 'manual',
    engine: '1.2L Dual-CVVT',
    fuelType: 'GGL/GNV',
    capacity: 5,
    luggageCapacity: 2,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=700',
    rating: 4.8,
    reviewCount: 42,
    availabilityPeriod: 'Por días o semanas',
    descTemplate: (shortCity, cities) =>
      `El auto más práctico y económico del Perú. Kia Picanto dual GLP/Gasolina ideal para moverte rápido y ahorrar al máximo en ${shortCity} (${cities}).`
  },
  {
    key: 'hyundai-grand-i10',
    brand: 'Hyundai',
    name: 'Grand i10 Sedán / HB',
    category: 'Económico',
    basePrice: 80,
    transmission: 'manual',
    engine: '1.2L Kappa',
    fuelType: 'GGL/GNV',
    capacity: 5,
    luggageCapacity: 3,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=700',
    rating: 4.9,
    reviewCount: 38,
    availabilityPeriod: 'Por días, semanas o mes',
    descTemplate: (shortCity, cities) =>
      `Hyundai Grand i10 súper rendidor y muy conocido en todo el Perú. Aire acondicionado helado, pantalla táctil y papeles SUNARP/DIPROVE al día en ${shortCity} (${cities}).`
  },
  {
    key: 'kia-soluto',
    brand: 'Kia',
    name: 'Soluto 1.4 Sedán',
    category: 'Económico',
    basePrice: 85,
    transmission: 'manual',
    engine: '1.4L DOHC',
    fuelType: 'GGL/GNV',
    capacity: 5,
    luggageCapacity: 4,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=700',
    rating: 4.9,
    reviewCount: 51,
    availabilityPeriod: 'Por días o semanas',
    descTemplate: (shortCity, cities) =>
      `Uno de los sedanes favoritos en las calles del Perú por su gran maletera de 475L y bajísimo consumo. Perfecto para recorrer ${shortCity} (${cities}).`
  },
  {
    key: 'chevrolet-sail',
    brand: 'Chevrolet',
    name: 'All New Sail / Onix Sedán',
    category: 'Económico',
    basePrice: 90,
    transmission: 'manual',
    engine: '1.5L DVVT',
    fuelType: 'GGL/GNV',
    capacity: 5,
    luggageCapacity: 4,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=700',
    rating: 4.8,
    reviewCount: 36,
    availabilityPeriod: 'Por días o meses',
    descTemplate: (shortCity, cities) =>
      `Chevrolet Sail de nueva generación, cómodo, espacioso y con tarifa súper accesible para viajes familiares o trámites en ${shortCity} (${cities}).`
  },
  {
    key: 'toyota-yaris',
    brand: 'Toyota',
    name: 'Yaris Sedán GLi',
    category: 'Familiar',
    basePrice: 95,
    transmission: 'automático',
    engine: '1.3L / 1.5L Dual VVT-i',
    fuelType: 'GGL/GNV',
    capacity: 5,
    luggageCapacity: 4,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=700',
    rating: 5.0,
    reviewCount: 64,
    availabilityPeriod: 'Por días, semanas o mes',
    descTemplate: (shortCity, cities) =>
      `El sedán número 1 del Perú. Toyota Yaris automático con amplia maletera, repuestos y asistencia en todo el país, ideal para viajar tranquilo por ${shortCity} (${cities}).`
  },
  {
    key: 'hyundai-accent',
    brand: 'Hyundai',
    name: 'Accent New Generation',
    category: 'Familiar',
    basePrice: 100,
    transmission: 'automático',
    engine: '1.4L MPI',
    fuelType: 'Gasolina',
    capacity: 5,
    luggageCapacity: 4,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&q=80&w=700',
    rating: 4.9,
    reviewCount: 45,
    availabilityPeriod: 'Por días o semanas',
    descTemplate: (shortCity, cities) =>
      `Clásico de las familias peruanas. El Hyundai Accent ofrece suavidad en carretera, Apple CarPlay y excelente estabilidad en ${shortCity} (${cities}).`
  },
  {
    key: 'nissan-versa',
    brand: 'Nissan',
    name: 'Versa Sense / Advance',
    category: 'Familiar',
    basePrice: 105,
    transmission: 'automático',
    engine: '1.6L HR16DE',
    fuelType: 'Gasolina',
    capacity: 5,
    luggageCapacity: 4,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=700',
    rating: 4.9,
    reviewCount: 39,
    availabilityPeriod: 'Por días o fin de semana',
    descTemplate: (shortCity, cities) =>
      `Nissan Versa muy popular en todo el Perú por su amplio espacio interior, botón de encendido y máxima seguridad en ruta por ${shortCity} (${cities}).`
  },
  {
    key: 'toyota-avanza',
    brand: 'Toyota',
    name: 'Avanza / Rush (3 Filas - 7 Pasajeros)',
    category: 'SUV',
    basePrice: 125,
    transmission: 'manual',
    engine: '1.5L Dual VVT-i',
    fuelType: 'Gasolina',
    capacity: 7,
    luggageCapacity: 4,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=700',
    rating: 4.9,
    reviewCount: 47,
    availabilityPeriod: 'Por días o semanas',
    descTemplate: (shortCity, cities) =>
      `La camioneta familiar de 3 filas (7 asientos) más solicitada en el Perú para viajar en grupo con precio económico y buena altura en ${shortCity} (${cities}).`
  },
  {
    key: 'hyundai-creta',
    brand: 'Hyundai',
    name: 'Creta / Kia Seltos SUV',
    category: 'SUV',
    basePrice: 140,
    transmission: 'automático',
    engine: '1.5L Smartstream',
    fuelType: 'Gasolina',
    capacity: 5,
    luggageCapacity: 4,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=700',
    rating: 4.9,
    reviewCount: 35,
    availabilityPeriod: 'Por días, semanas o mes',
    descTemplate: (shortCity, cities) =>
      `Camioneta SUV moderna, alta y súper cómoda para paseos familiares, playas y carreteras de ${shortCity} (${cities}).`
  },
  {
    key: 'toyota-hilux',
    brand: 'Toyota',
    name: 'Hilux 4x4 Doble Cabina',
    category: 'Premium',
    basePrice: 185,
    transmission: 'manual',
    engine: '2.8L Turbo Diésel 4x4',
    fuelType: 'Diésel',
    capacity: 5,
    luggageCapacity: 5,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=700',
    rating: 5.0,
    reviewCount: 58,
    availabilityPeriod: 'Por días, semanas o largo plazo',
    descTemplate: (shortCity, cities) =>
      `La pickup 4x4 más famosa y guerrera del Perú. Indispensable para rutas de sierra, selva, costa y viajes de aventura en ${shortCity} (${cities}).`
  }
];

const VERIFIED_OWNER_PROFILES = [
  {
    name: 'Ing. Roberto Villanueva',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Ingeniero Civil Colegiado (CIP)'
  },
  {
    name: 'Dra. Claudia Sánchez',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Médico Cirujana • CMP Activo'
  },
  {
    name: 'Mg. Fernando Alarcón',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Consultor Financiero y Docente'
  },
  {
    name: 'Arq. Valeria Montes',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Arquitecta Urbanista (CAP)'
  },
  {
    name: 'Lic. Diego Zeballos',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Administrador de Empresas'
  },
  {
    name: 'C.P.C. Sofía Seminario',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Contadora Pública Colegiada'
  },
  {
    name: 'Ing. Martín Orbegoso',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Ingeniero Industrial'
  },
  {
    name: 'Emp. Alejandro Tupayachi',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    occupation: 'Empresario Turístico y Hotelero'
  }
];

// Build 10 cars per Department across all 25 Departments of Peru (250 Cars total)
export const PERU_DEPARTMENT_COORDS: Record<PeruDepartment, { lat: number; lng: number }> = {
  'Amazonas (Chachapoyas)': { lat: -6.2317, lng: -77.8690 },
  'Áncash (Huaraz / Chimbote)': { lat: -9.5278, lng: -77.5278 },
  'Apurímac (Abancay / Andahuaylas)': { lat: -13.6339, lng: -72.8814 },
  'Arequipa (Arequipa / Camaná)': { lat: -16.4090, lng: -71.5375 },
  'Ayacucho (Huamanga / Huanta)': { lat: -13.1588, lng: -74.2232 },
  'Cajamarca (Cajamarca / Jaén)': { lat: -7.1638, lng: -78.5003 },
  'Callao (La Punta / Aeropuerto)': { lat: -12.0566, lng: -77.1181 },
  'Cusco (Cusco / Valle Sagrado)': { lat: -13.5320, lng: -71.9675 },
  'Huancavelica (Huancavelica)': { lat: -12.7862, lng: -74.9764 },
  'Huánuco (Huánuco / Tingo María)': { lat: -9.9306, lng: -76.2422 },
  'Ica (Ica / Paracas / Nazca)': { lat: -14.0678, lng: -75.7286 },
  'Junín (Huancayo / Chanchamayo)': { lat: -12.0651, lng: -75.2049 },
  'La Libertad (Trujillo / Huanchaco)': { lat: -8.1116, lng: -79.0288 },
  'Lambayeque (Chiclayo / Pimentel)': { lat: -6.7714, lng: -79.8409 },
  'Lima (Miraflores / Surco / Norte)': { lat: -12.1111, lng: -77.0316 },
  'Loreto (Iquitos)': { lat: -3.7491, lng: -73.2538 },
  'Madre de Dios (Puerto Maldonado)': { lat: -12.5933, lng: -69.1891 },
  'Moquegua (Moquegua / Ilo)': { lat: -17.1938, lng: -70.9357 },
  'Pasco (Oxapampa / Cerro de Pasco)': { lat: -10.6836, lng: -76.2561 },
  'Piura (Piura / Máncora / Talara)': { lat: -5.1945, lng: -80.6328 },
  'Puno (Puno / Juliaca)': { lat: -15.8402, lng: -70.0219 },
  'San Martín (Tarapoto / Moyobamba)': { lat: -6.4825, lng: -76.3727 },
  'Tacna (Tacna)': { lat: -18.0066, lng: -70.2463 },
  'Tumbes (Tumbes / Punta Sal)': { lat: -3.5669, lng: -80.4515 },
  'Ucayali (Pucallpa)': { lat: -8.3791, lng: -74.5539 }
};

export function findNearestDepartmentByCoords(lat: number, lng: number): {
  department: PeruDepartment;
  distanceToCenterKm: number;
} {
  let bestDept: PeruDepartment = 'La Libertad (Trujillo / Huanchaco)';
  let minDist = Infinity;

  (Object.keys(PERU_DEPARTMENT_COORDS) as PeruDepartment[]).forEach((dept) => {
    const coords = PERU_DEPARTMENT_COORDS[dept];
    const R = 6371; // km
    const dLat = ((coords.lat - lat) * Math.PI) / 180;
    const dLng = ((coords.lng - lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat * Math.PI) / 180) *
        Math.cos((coords.lat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    if (d < minDist) {
      minDist = d;
      bestDept = dept;
    }
  });

  // If user is outside Peru (e.g. preview server or international IP), default to nearest Peruvian hub
  return {
    department: bestDept,
    distanceToCenterKm: Math.round(minDist * 10) / 10
  };
}

export const CARS: Car[] = PERU_DEPARTMENTS_LIST.flatMap((dept, deptIdx) =>
  TEN_VEHICLE_TEMPLATES.map((tpl, carIdx) => {
    const owner = VERIFIED_OWNER_PROFILES[(deptIdx + carIdx) % VERIFIED_OWNER_PROFILES.length];
    const plateNum = `${dept.platePrefix}${(deptIdx % 9) + 1}${String.fromCharCode(65 + ((deptIdx + carIdx) % 24))}-${100 + ((deptIdx * 37 + carIdx * 83) % 899)}`;
    const priceAdjustment = dept.macroRegion === 'Selva' || dept.macroRegion === 'Sierra' ? (carIdx >= 7 ? 10 : 0) : 0;
    const cityList = dept.cities.split(',').map((s) => s.trim());
    const subZone = cityList[carIdx % cityList.length] || dept.shortName;
    const distKm = Number((0.6 + carIdx * 0.45 + ((deptIdx % 3) * 0.2)).toFixed(1));
    const etaMin = Math.max(3, Math.round(distKm * 3.2));

    return {
      id: `${dept.shortName.toLowerCase().replace(/\s+/g, '-')}-${tpl.key}-${carIdx + 1}`,
      name: tpl.name,
      brand: tpl.brand,
      category: tpl.category,
      city: dept.name,
      pricePerDay: tpl.basePrice + priceAdjustment,
      transmission: tpl.transmission,
      engine: tpl.engine,
      fuelType: tpl.fuelType,
      ac: true,
      capacity: tpl.capacity,
      luggageCapacity: tpl.luggageCapacity,
      year: tpl.year,
      image: tpl.image,
      rating: tpl.rating,
      reviewCount: tpl.reviewCount + (deptIdx % 11),
      isAvailable: true,
      ownerName: `${owner.name} (${dept.shortName})`,
      ownerPhoto: owner.photo,
      ownerOccupation: `${owner.occupation} • Sede ${dept.shortName}`,
      plateNumber: plateNum,
      legalVerified: true,
      availabilityPeriod: tpl.availabilityPeriod,
      distanceKm: distKm,
      pickupTimeMinutes: etaMin,
      neighborhood: subZone,
      acceptsNegotiation: true,
      description: tpl.descTemplate(dept.shortName, dept.cities)
    };
  })
);

export const DESTINATIONS: RouteDestination[] = PERU_DEPARTMENTS_LIST.flatMap((dept, dIdx) =>
  dept.featuredRoutes.map((route, rIdx) => ({
    id: `dest-${dept.shortName.toLowerCase().replace(/\s+/g, '-')}-${rIdx}`,
    city: dept.name,
    name: route.name,
    distance: route.distance,
    time: route.time,
    description: route.description,
    image: route.image,
    coordinates: {
      x: 15 + ((dIdx * 17 + rIdx * 23) % 70),
      y: 15 + ((dIdx * 19 + rIdx * 29) % 70)
    },
    difficulty: route.difficulty,
    tags: route.tags
  }))
);

export const BENEFITS: Benefit[] = [
  {
    id: 'b-starbucks',
    city: 'Todas',
    title: 'Starbucks y Cafeterías Afiliadas 2x1 Nacional',
    description: 'Disfruta de cualquier bebida grande 2x1 en nuestras cafeterías afiliadas en los 24 departamentos y Callao presentando tu contrato activo.',
    partner: 'Red Café Perú',
    discount: '2x1 Bebidas Grandes',
    code: 'RENTASB2X1',
    category: 'Café',
    bgGradient: 'from-emerald-600 to-teal-800'
  },
  {
    id: 'b-primax',
    city: 'Todas',
    title: 'Descuento en Combustible Primax / Petroperú Nacional',
    description: 'S/ 1.50 de descuento por galón en gasolina de 95, 97 y Diésel en estaciones afiliadas de Costa, Sierra y Selva.',
    partner: 'Primax Perú',
    discount: 'S/ 1.50 menos x Galón',
    code: 'RENTAPRIMAX95',
    category: 'Combustible',
    bgGradient: 'from-orange-500 to-amber-600'
  },
  {
    id: 'b-mochica',
    city: 'Todas',
    title: 'Aperitivo Gratis y 10% en Restaurantes Regionales',
    description: 'Recibe un Pisco Sour o bebida regional de cortesía y 10% de descuento en restaurantes turísticos afiliados en cada departamento.',
    partner: 'Red Gastronómica Nacional',
    discount: '10% Desc + Cortesía',
    code: 'PERURENTA10',
    category: 'Comida',
    bgGradient: 'from-rose-600 to-red-800'
  },
  {
    id: 'b-sandboard',
    city: 'Todas',
    title: 'Pase de Aventura Gratis (Sandboard / Kayak / Termales)',
    description: 'Beneficio turístico incluido en todas las regiones del Perú al viajar en un vehículo verificado de Rentacard.',
    partner: 'Perú Adventure Pass',
    discount: '1 Experiencia Gratis',
    code: 'AVENTURAPERU',
    category: 'Experiencia',
    bgGradient: 'from-cyan-600 to-blue-800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r-1',
    author: 'Mariano Villalobos',
    rating: 5,
    date: '12 de Mayo, 2026',
    comment: 'Alquilamos el auto después de elegir nuestro departamento al ingresar. Nos encantó que cada región del Perú tenga al menos 10 vehículos disponibles y que se vea la foto y profesión del propietario.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'r-2',
    author: 'Elena Mendoza',
    rating: 5,
    date: '28 de Abril, 2026',
    comment: 'Excelente cobertura en todo el Perú. Hemos alquilado en Trujillo, Cusco y Tarapoto con el mismo nivel de seguridad antirrobo y papeles en regla.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'r-3',
    author: 'Carlos André Rios',
    rating: 5,
    date: '15 de Abril, 2026',
    comment: 'Publiqué mi camioneta y el filtro que hacen a los clientes (dónde viven, en qué trabajan, para qué alquilan y su récord MTC/DIPROVE) me da 100% tranquilidad.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  }
];

export const INITIAL_OWNER_SUBMISSIONS: OwnerVehicleSubmission[] = [
  {
    id: 'own-mazda-cx5-trujillo',
    submittedAt: 'Hace 2 horas',
    city: 'La Libertad (Trujillo / Huanchaco)',
    ownerName: 'Ricardo Castañeda Alva',
    ownerPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    ownerDni: '45892104',
    ownerAge: 36,
    ownerPhone: '+51 948 312 900',
    ownerEmail: 'rcastaneda.trujillo@gmail.com',
    ownerOccupation: 'Ingeniero Civil Colegiado',
    ownerWorkplace: 'Constructora del Norte S.A.C.',
    ownerAddress: 'Urb. California, Calle Los Pinos 240, Trujillo',
    payoutMethod: 'Cuenta BCP Soles / Yape',
    brand: 'Toyota',
    name: 'Rush / Avanza 3 Filas (7 Asientos)',
    year: 2024,
    color: 'Plata Metálico',
    mileageKm: 14200,
    category: 'SUV',
    pricePerDay: 130,
    securityDeposit: 300,
    weeklyDiscountPercent: 10,
    availabilityPeriod: 'Por días o semanas (1 a 21 días)',
    minRentalDays: 2,
    maxRentalDays: 21,
    availableDaysSchedule: 'Lunes a Domingo (Todo el mes)',
    pickupZone: 'Oficina Central o Aeropuerto',
    transmission: 'automático',
    fuelType: 'Gasolina',
    engine: '2.5L Skyactiv-G',
    capacity: 5,
    luggageCapacity: 4,
    plateNumber: 'T5K-892',
    vinNumber: 'JM3KFBCM8R0192834',
    propertyCardNumber: 'SUNARP-LL-2024-99812',
    soatActive: true,
    soatCompany: 'Rimac Seguros',
    soatExpiryDate: '2027-03-15',
    techInspectionActive: true,
    citvExpiryDate: '2027-04-10',
    zeroFinesClean: true,
    ownerPoliceRecordClean: true,
    attachedDocuments: ['DNI_Titular.pdf', 'Tarjeta_Propiedad_SUNARP.pdf', 'Poliza_SOAT_Vigente.pdf', 'Certificado_CITV.pdf'],
    swornDeclaration: true,
    description: 'SUV impecable de uso particular. Asientos de cuero Nappa, sonido Bose, sensores 360, GPS activo y mantenimiento al día en concesionario oficial.',
    photos: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600'
    ],
    status: 'aprobado',
    legalChecks: [
      {
        code: 'sunarp',
        label: 'Titularidad Vehicular',
        institution: 'SUNARP Nacional',
        passed: true,
        detail: 'DNI 45892104 coincide al 100% con la Partida Registral.'
      },
      {
        code: 'diprove',
        label: 'Control de Robo e Ilicitud',
        institution: 'PNP / DIPROVE Perú',
        passed: true,
        detail: 'SIN DENUNCIAS por robo, hurto, clonación o requisitoria judicial.'
      },
      {
        code: 'sutran',
        label: 'Papeletas y Capturas',
        institution: 'SAT / SUTRAN Nacional',
        passed: true,
        detail: 'Cero órdenes de captura ni gravámenes vigentes.'
      },
      {
        code: 'soat',
        label: 'SOAT y CITV en Regla',
        institution: 'APESEG / MTC',
        passed: true,
        detail: 'Póliza Rimac activa y certificado de inspección al día.'
      }
    ],
    verificationNotes: 'Titular y vehículo verificados presencial y digitalmente. Publicado en catálogo activo.'
  },
  {
    id: 'own-volkswagen-virtus-lima',
    submittedAt: 'Hace 25 minutos',
    city: 'Lima (Miraflores / Surco / Norte)',
    ownerName: 'Lucía Paredes Salaverry',
    ownerPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    ownerDni: '71204983',
    ownerAge: 31,
    ownerPhone: '+51 949 110 452',
    ownerEmail: 'lucia.paredes@outlook.com',
    ownerOccupation: 'Arquitecta de Interiores',
    ownerWorkplace: 'Estudio Arquitectónico Miraflores S.A.C.',
    ownerAddress: 'Av. 28 de Julio 640, Miraflores, Lima',
    payoutMethod: 'Interbank / Plim',
    brand: 'Volkswagen',
    name: 'Virtus Comfortline',
    year: 2024,
    color: 'Plata Sirius',
    mileageKm: 9800,
    category: 'Familiar',
    pricePerDay: 150,
    securityDeposit: 400,
    weeklyDiscountPercent: 12,
    availabilityPeriod: 'Por semanas o meses (Viajes corporativos/turismo)',
    minRentalDays: 2,
    maxRentalDays: 30,
    availableDaysSchedule: 'Lunes a Domingo',
    pickupZone: 'Miraflores o Aeropuerto Jorge Chávez',
    transmission: 'automático',
    fuelType: 'Gasolina',
    engine: '1.6L MSI',
    capacity: 5,
    luggageCapacity: 4,
    plateNumber: 'B6M-314',
    vinNumber: '9BWDB45U7P0451920',
    propertyCardNumber: 'SUNARP-LIM-2024-77410',
    soatActive: true,
    soatCompany: 'Pacífico Seguros',
    soatExpiryDate: '2026-12-20',
    techInspectionActive: true,
    citvExpiryDate: '2027-01-15',
    zeroFinesClean: true,
    ownerPoliceRecordClean: true,
    attachedDocuments: ['DNI_Lucia_Paredes.pdf', 'Tarjeta_Propiedad_Virtus.pdf', 'SOAT_Pacifico.pdf'],
    swornDeclaration: true,
    description: 'Sedán espacioso con maletera gigante de 521 litros, pantalla táctil Volkswagen Play de 10 pulgadas, aire acondicionado Climatronic y láminas de seguridad antimpacto.',
    photos: [
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600'
    ],
    status: 'en_revision',
    legalChecks: [
      {
        code: 'sunarp',
        label: 'Titularidad Vehicular',
        institution: 'SUNARP Nacional',
        passed: true,
        detail: 'Pre-validación de placa B6M-314 vinculada a DNI 71204983.'
      },
      {
        code: 'diprove',
        label: 'Control de Robo e Ilicitud',
        institution: 'PNP / DIPROVE Perú',
        passed: true,
        detail: 'Pendiente de firma final del perito verificador.'
      },
      {
        code: 'sutran',
        label: 'Papeletas y Capturas',
        institution: 'SAT / SUTRAN Nacional',
        passed: true,
        detail: 'Sin órdenes de captura registradas.'
      },
      {
        code: 'soat',
        label: 'SOAT y CITV en Regla',
        institution: 'APESEG / MTC',
        passed: true,
        detail: 'SOAT Pacífico vigente hasta Diciembre 2026.'
      }
    ],
    verificationNotes: 'Listo para ejecutar auditoría final DIPROVE / SUNARP y activar en el catálogo.'
  },
  {
    id: 'own-flagged-example',
    submittedAt: 'Ayer',
    city: 'Arequipa (Arequipa / Camaná)',
    ownerName: 'Solicitud Retenida #409',
    ownerPhoto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    ownerDni: '09418821',
    ownerAge: 29,
    ownerPhone: '+51 900 123 000',
    ownerEmail: 'observado@registro.pe',
    ownerOccupation: 'Sin ocupación acreditada',
    ownerWorkplace: 'No declarado',
    ownerAddress: 'Dirección no verificada',
    brand: 'Kia',
    name: 'Sportage GT',
    year: 2022,
    color: 'Negro',
    mileageKm: 54000,
    category: 'SUV',
    pricePerDay: 180,
    availabilityPeriod: 'Por días sueltos',
    minRentalDays: 1,
    maxRentalDays: 7,
    availableDaysSchedule: 'Fines de semana',
    transmission: 'automático',
    fuelType: 'Gasolina',
    engine: '2.0L MPI',
    capacity: 5,
    luggageCapacity: 4,
    plateNumber: 'V9X-701',
    vinNumber: 'KNAPN81ABM000192',
    propertyCardNumber: 'OBS-SUNARP-8812',
    soatActive: false,
    techInspectionActive: true,
    zeroFinesClean: false,
    ownerPoliceRecordClean: false,
    swornDeclaration: true,
    description: 'Unidad rechazada preventivamente por el filtro de seguridad legal de Rentacard al no coincidir el titular registral y presentar alerta en el sistema.',
    photos: [
      'https://images.unsplash.com/photo-1562426509-5044a121aa49?auto=format&fit=crop&q=80&w=600'
    ],
    status: 'observado',
    legalChecks: [
      {
        code: 'sunarp',
        label: 'Titularidad Vehicular',
        institution: 'SUNARP Nacional',
        passed: false,
        detail: 'ALERTA: El DNI del solicitante no figura como propietario ni apoderado legal.'
      },
      {
        code: 'diprove',
        label: 'Control de Robo e Ilicitud',
        institution: 'PNP / DIPROVE Perú',
        passed: false,
        detail: 'BLOQUEADO: Placa presenta observación activa por discrepancia de serie de chasis (VIN).'
      },
      {
        code: 'sutran',
        label: 'Papeletas y Capturas',
        institution: 'SAT / SUTRAN Nacional',
        passed: false,
        detail: 'Registra medida cautelar administrativa.'
      },
      {
        code: 'soat',
        label: 'SOAT y CITV en Regla',
        institution: 'APESEG / MTC',
        passed: false,
        detail: 'SOAT vencido.'
      }
    ],
    verificationNotes: 'Publicación bloqueada por protocolo antifraude y antirrobo de Rentacard Perú.'
  }
];

export const INITIAL_ACTIVE_TRIPS: ActiveRentalTrip[] = [
  {
    id: 'trip-active-trujillo-1',
    contractCode: 'RC-PE-84920',
    carId: 'la-libertad-mazda-cx5-9',
    carName: 'CX-5 Touring Skyactiv',
    carBrand: 'Mazda',
    carImage: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=600',
    plateNumber: 'T5K-892',
    city: 'La Libertad (Trujillo / Huanchaco)',
    ownerName: 'Ing. Ricardo Castañeda Alva',
    ownerPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    ownerPhone: '+51 948 312 900',
    renterName: 'Carlos Alberto Mendoza Ríos',
    renterPhone: '+51 944 812 310',
    renterOccupation: 'Ingeniero de Sistemas • Agroindustrial Laredo',
    tripPurpose: 'Turismo familiar y gastronómico',
    tripDestination: 'Trujillo Centro → Chan Chan → Balneario de Huanchaco',
    startDate: '2026-10-04',
    endDate: '2026-10-06',
    returnTimestamp: Date.now() + 18 * 3600 * 1000 + 42 * 60 * 1000 + 15 * 1000, // ~18h 42m remaining
    totalDays: 2,
    totalPrice: 430,
    status: 'en_curso',
    progressPercent: 62,
    currentSpeedKmh: 54,
    fuelLevelPercent: 78,
    odometerKm: 14286,
    geofenceStatus: 'autorizado',
    currentLocationName: 'Av. Mansiche / Vía Evitamiento rumbo a Huanchaco',
    pickupOffice: 'Av. Larco 1240, Urb. Los Pinos, Trujillo',
    waypoints: [
      { name: 'Sede Av. Larco (Trujillo)', lat: -8.1214, lng: -79.0382, mapX: 72, mapY: 68 },
      { name: 'Óvalo Papal / Av. Mansiche', lat: -8.1052, lng: -79.0415, mapX: 58, mapY: 54 },
      { name: 'Complejo Arqueológico Chan Chan', lat: -8.0945, lng: -79.0748, mapX: 42, mapY: 44 },
      { name: 'Muelle y Balneario de Huanchaco', lat: -8.0781, lng: -79.1195, mapX: 24, mapY: 28 }
    ]
  },
  {
    id: 'trip-active-cusco-2',
    contractCode: 'RC-PE-77315',
    carId: 'cusco-toyota-hilux-7',
    carName: 'Hilux 4x4 SRV Doble Cabina',
    carBrand: 'Toyota',
    carImage: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=600',
    plateNumber: 'X4H-549',
    city: 'Cusco (Cusco / Valle Sagrado)',
    ownerName: 'Arq. Valeria Montes (Cusco)',
    ownerPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    ownerPhone: '+51 984 510 220',
    renterName: 'Mariana Solís Huamán',
    renterPhone: '+51 984 221 904',
    renterOccupation: 'Arquitecta Consultora • Proyecto Valle Sagrado',
    tripPurpose: 'Supervisión de obra y ruta turística',
    tripDestination: 'Cusco → Pisac → Urubamba → Ollantaytambo',
    startDate: '2026-10-03',
    endDate: '2026-10-05',
    returnTimestamp: Date.now() + 4 * 3600 * 1000 + 19 * 60 * 1000 + 38 * 1000, // ~4h 19m remaining
    totalDays: 3,
    totalPrice: 855,
    status: 'por_vencer',
    progressPercent: 85,
    currentSpeedKmh: 62,
    fuelLevelPercent: 52,
    odometerKm: 28940,
    geofenceStatus: 'autorizado',
    currentLocationName: 'Carretera Chinchero - Urubamba (Valle Sagrado)',
    pickupOffice: 'Av. El Sol 540, Centro Histórico, Cusco',
    waypoints: [
      { name: 'Sede Av. El Sol (Cusco Centro)', lat: -13.5226, lng: -71.9722, mapX: 78, mapY: 75 },
      { name: 'Mirador de Taray / Pisac', lat: -13.4215, lng: -71.8467, mapX: 64, mapY: 46 },
      { name: 'Valle de Urubamba / Maras', lat: -13.3048, lng: -72.1162, mapX: 43, mapY: 36 },
      { name: 'Fortaleza de Ollantaytambo', lat: -13.2584, lng: -72.2633, mapX: 22, mapY: 25 }
    ]
  }
];

