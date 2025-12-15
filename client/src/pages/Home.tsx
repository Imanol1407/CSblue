import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Instagram, Facebook, Star, Calendar, Globe, Utensils, ArrowLeft, Clock, Navigation } from 'lucide-react';
import heroImage from '@assets/image_1765828352296.png';
import instagramImage from '@assets/stock_images/restaurant_interior__5229759c.jpg';
import facebookImage from '@assets/stock_images/restaurant_bar_atmos_fb50cdf3.jpg';

const Home = () => {
  const [currentView, setCurrentView] = useState('home'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('entradas');
  const [activeLang, setActiveLang] = useState('es');
  const [isAnimating, setIsAnimating] = useState(false);

  // Efecto para scroll del navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Función de navegación con transición
  const navigateTo = (view: string) => {
    if (view === currentView) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentView(view);
      window.scrollTo(0, 0);
      setIsAnimating(false);
    }, 300); // Duración de la transición
    setIsMenuOpen(false);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLang = () => setActiveLang(prev => prev === 'es' ? 'en' : 'es');

  // --- TEXTOS Y TRADUCCIONES ---
  const t: any = {
    es: {
      navHome: "Inicio",
      navMenu: "Menú Completo",
      navSocial: "Redes Sociales",
      
      subtitle: "Bar & Grill • Est. 1879",
      welcome: "Bienvenido a Puerto Plata",
      heroTitle1: "SABOR &",
      heroTitle2: "TRADICIÓN",
      heroDesc: "Una experiencia gastronómica inolvidable donde la arquitectura victoriana de 1879 abraza la alta cocina moderna.",
      btnMenu: "Ver Menú Completo",
      btnCall: "Llamar Ahora",
      
      featLocTitle: "Ubicación",
      featLocDesc: "Frente al Parque Central,\nPuerto Plata",
      featQualTitle: "Calidad",
      featQualDesc: "Ingredientes frescos y\ncocina de autor.",
      featHistTitle: "Historia",
      featHistDesc: "Desde 1879 sirviendo\ncon excelencia.",
      
      placesTitle: "LUGARES DE INTERÉS CERCANOS",
      placesSubtitle: "Descubre Puerto Plata desde nuestra ubicación privilegiada",
      placeMin: "min",
      placeVehicle: "en vehículo",

      menuMainTitle: "NUESTRO MENÚ",
      backHome: "Volver al Inicio",
      
      socialTitle: "ÚNETE A LA FAMILIA",
      socialSubtitle: "Nuestra comunidad crece cada día",
      instaPhrase: "Comparte tus momentos y etiquétanos en tus historias.",
      fbPhrase: "Mantente al día con nuestros eventos y novedades.",
      followInsta: "SEGUIR EN INSTAGRAM",
      followFb: "SEGUIR EN FACEBOOK",
      
      footerLocTitle: "Ubicación & Contacto",
      footerAddress: "C. Beller No.40, Centro Histórico",
      footerSocial: "Conecta",
      footerRights: "Todos los derechos reservados.",
      footerCountry: "Puerto Plata, Rep. Dom."
    },
    en: {
      navHome: "Home",
      navMenu: "Full Menu",
      navSocial: "Social Media",

      subtitle: "Bar & Grill • Est. 1879",
      welcome: "Welcome to Puerto Plata",
      heroTitle1: "FLAVOR &",
      heroTitle2: "TRADITION",
      heroDesc: "An unforgettable dining experience where 1879 Victorian architecture embraces modern haute cuisine.",
      btnMenu: "View Full Menu",
      btnCall: "Call Now",

      featLocTitle: "Location",
      featLocDesc: "Facing Central Park,\nPuerto Plata",
      featQualTitle: "Quality",
      featQualDesc: "Fresh ingredients and\nsignature cuisine.",
      featHistTitle: "History",
      featHistDesc: "Serving with excellence\nsince 1879.",

      placesTitle: "NEARBY POINTS OF INTEREST",
      placesSubtitle: "Discover Puerto Plata from our prime location",
      placeMin: "min",
      placeVehicle: "by car",

      menuMainTitle: "OUR MENU",
      backHome: "Back to Home",

      socialTitle: "JOIN THE FAMILY",
      socialSubtitle: "Our community grows every day",
      instaPhrase: "Share your moments and tag us in your stories.",
      fbPhrase: "Keep up to date with our events and news.",
      followInsta: "FOLLOW ON INSTAGRAM",
      followFb: "FOLLOW ON FACEBOOK",

      footerLocTitle: "Location & Contact",
      footerAddress: "40 Beller St., Historic Center",
      footerSocial: "Connect",
      footerRights: "All rights reserved.",
      footerCountry: "Puerto Plata, Dom. Rep."
    }
  };

  const text = t[activeLang];

  // Datos de Lugares Cercanos (Dinámicos por idioma)
  const nearbyPlaces = [
    { name: "Fortaleza San Felipe", dist: "1.2 km", time: "4", img: "castle" },
    { name: "Teleférico POP", dist: "2.8 km", time: "10", img: "cablecar" },
    { name: "Malecón POP", dist: "1.5 km", time: "5", img: "ocean" },
    { name: "Playa Dorada Mall", dist: "6.5 km", time: "15", img: "shopping" },
    { name: "Ocean World", dist: "8.0 km", time: "18", img: "dolphin" },
    { name: "Aeropuerto POP", dist: "18.5 km", time: "25", img: "airport" }
  ];

  // Datos del Menú
  const menuItems: any = {
    entradas: [
      { name: "Pumpkin Cream", desc: "Servida con queso parmesano y croutons.", price: "RD$ 395", img: "soup" },
      { name: "Maduritos Mozzarella", desc: "Plátano maduro, Prosciutto, Queso Mozzarella y salsa azul.", price: "RD$ 475", img: "plantain" },
      { name: "Fish Croquettes", desc: "Servidas crujientes sobre Salsa Tártara.", price: "RD$ 395", img: "croquettes" },
      { name: "Grouper & Shrimp Ceviche", desc: "Marinado con limón, cebolla morada y cilantro.", price: "RD$ 795", img: "ceviche" },
      { name: "Eggplant Involtinis", desc: "Berenjena y plátano maduro con Mozzarella y Pomodoro.", price: "RD$ 425", img: "eggplant" },
      { name: "Fried Squid", desc: "Anillos de calamar crujiente con salsa tártara.", price: "RD$ 695", img: "calamari" },
      { name: "Mofonguitos", desc: "Rellenos de cangrejo, chivo o camarones.", price: "RD$ 495", img: "mofongo" }
    ],
    mariscos: [
      { name: "Casita Azul Crabs", desc: "Perfumado con Cilantro y guarnición.", price: "RD$ 995", img: "crab" },
      { name: "Seafood Canoe", desc: "Camarones, mero, calamares, mejillones y pulpo.", price: "RD$ 1,495", img: "seafood" },
      { name: "Grilled Salmon", desc: "Cocinada con salsa teriyaki y miel.", price: "RD$ 1,050", img: "salmon" },
      { name: "Roasted Octopus", desc: "Servido con vegetales al grill.", price: "RD$ 995", img: "octopus" },
      { name: "Grilled Lobster", desc: "Fresca y deliciosa con mantequilla de ajo.", price: "RD$ 1,895", img: "lobster" },
      { name: "Seafood Platter", desc: "Langosta, pescado, camarones, pulpo (Para compartir).", price: "RD$ 3,795", img: "seafood" }
    ],
    carnes: [
      { name: "Churrasco Angus", desc: "Rico corte importado con guarnición.", price: "RD$ 1,645", img: "steak" },
      { name: "Ribeye Angus Prime 12oz", desc: "Exquisito corte de res a la parrilla.", price: "RD$ 2,295", img: "ribeye" },
      { name: "Short Ribs Prime", desc: "Tiras de costillas de res a la parrilla.", price: "RD$ 995", img: "ribs" },
      { name: "Baked Pork Loin", desc: "Cocinado a fuego lento con mostaza y pimienta.", price: "RD$ 875", img: "pork" },
      { name: "Aged Goat", desc: "Chivo al vino tinto (Especialidad local).", price: "RD$ 875", img: "meat" }
    ],
    pastas: [
      { name: "Lobster Risotto", desc: "Dados de langosta con mantequilla francesa.", price: "RD$ 1,875", img: "risotto" },
      { name: "Shrimps Risotto", desc: "Vino blanco, cebolla caramelizada y parmesano.", price: "RD$ 995", img: "shrimp" },
      { name: "Linguini Frutti di Mare", desc: "Mixto de mariscos en salsa Pomodoro.", price: "RD$ 1,395", img: "pasta" },
      { name: "Fetuccini Chicken", desc: "Dados de pechuga en salsa blanca.", price: "RD$ 695", img: "pasta" }
    ],
    ensaladas: [
      { name: "Goat Cheese Salad", desc: "Lechuga romana, queso de cabra, nueces.", price: "RD$ 695", img: "salad" },
      { name: "Caesar Salad", desc: "Crujiente lechuga romana y parmesano reggiano.", price: "RD$ 495", img: "salad" },
      { name: "Caprese", desc: "Mozzarella, tomate confitado y albahaca.", price: "RD$ 495", img: "salad" }
    ]
  };

  return (
    <div className="font-sans text-gray-100 bg-[#0a1120] selection:bg-cyan-500 selection:text-black min-h-screen flex flex-col">
      
      {/* Navbar Global */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || currentView !== 'home' ? 'bg-[#0a1120]/95 backdrop-blur-md shadow-lg border-b border-gray-800' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center h-20">
          
          <div className="cursor-pointer group flex items-center gap-3" onClick={() => navigateTo('home')}>
             <div className="flex flex-col">
               <span className="netflix-font text-2xl md:text-3xl text-white tracking-wide group-hover:text-cyan-400 transition-colors leading-none">
                 CASITA AZUL
               </span>
               <span className="text-[10px] text-gray-400 tracking-[0.3em] font-body uppercase mt-1">
                 {text.subtitle}
               </span>
             </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => navigateTo('home')} 
              className={`text-sm font-bold uppercase tracking-widest hover:text-cyan-400 transition-colors ${currentView === 'home' ? 'text-cyan-400' : 'text-gray-300'}`}
            >
              {text.navHome}
            </button>
            <button 
              onClick={() => navigateTo('menu')} 
              className={`text-sm font-bold uppercase tracking-widest hover:text-cyan-400 transition-colors ${currentView === 'menu' ? 'text-cyan-400' : 'text-gray-300'}`}
            >
              {text.navMenu}
            </button>
            <button 
              onClick={() => {
                navigateTo('home');
                setTimeout(() => {
                  const socialSection = document.getElementById('social-section');
                  if(socialSection) socialSection.scrollIntoView({ behavior: 'smooth' });
                }, 400);
              }} 
              className="text-sm font-bold uppercase tracking-widest hover:text-cyan-400 transition-colors text-gray-300"
            >
              {text.navSocial}
            </button>
            
            <a href="tel:8095863718" className="animate-wave bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all border border-cyan-400/30">
              {text.btnCall}
            </a>
          </div>

          {/* Mobile Button */}
          <button onClick={toggleMenu} className="md:hidden text-white p-2 cursor-pointer">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#0f172a] border-t border-gray-800 shadow-2xl p-6 flex flex-col space-y-4 md:hidden">
            <button onClick={() => navigateTo('home')} className="text-left text-lg font-bold text-gray-200 uppercase p-2 border-b border-gray-800 cursor-pointer">{text.navHome}</button>
            <button onClick={() => navigateTo('menu')} className="text-left text-lg font-bold text-cyan-400 uppercase p-2 border-b border-gray-800 cursor-pointer">{text.navMenu}</button>
            <button onClick={() => {toggleLang(); toggleMenu()}} className="text-left text-sm font-bold text-gray-400 uppercase p-2 flex items-center gap-2 cursor-pointer">
              <Globe size={14} /> Cambiar Idioma / Switch Language
            </button>
          </div>
        )}
      </nav>

      {/* Contenedor Principal con Transición */}
      <div className={`flex-grow flex flex-col view-transition ${isAnimating ? 'exiting' : ''}`}>
        
        {/* === VISTA INICIO === */}
        {currentView === 'home' && (
          <main className="flex-grow">
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a1120]">
              <div className="absolute inset-0 z-0">
                 <img 
                   src={heroImage}
                   alt="Fachada Azul Casita" 
                   className="w-full h-full object-cover opacity-80 scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a1120] via-[#0a1120]/40 to-black/20"></div>
              </div>

              <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto pt-12 animate-fade-in">
                <div className="mb-4 text-cyan-400 text-sm font-bold tracking-[0.3em] uppercase">{text.welcome}</div>
                
                <h1 className="netflix-font text-7xl md:text-9xl text-white mb-6 leading-none drop-shadow-2xl">
                  <span className="block">{text.heroTitle1}</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">{text.heroTitle2}</span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-200 font-body max-w-2xl mx-auto mb-10 font-medium leading-relaxed drop-shadow-md">
                  {text.heroDesc}
                </p>
                
                <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                  <button 
                    onClick={() => navigateTo('menu')}
                    className="group relative px-8 py-4 bg-cyan-600 text-white font-bold text-lg uppercase tracking-widest overflow-hidden rounded-sm hover:bg-cyan-500 transition-all shadow-xl cursor-pointer"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                       <Utensils size={20} /> {text.btnMenu}
                    </span>
                  </button>
                  
                  <button onClick={toggleLang} className="flex items-center gap-2 px-6 py-4 rounded-sm border-2 border-white/20 hover:border-cyan-400 hover:bg-white/5 backdrop-blur-sm text-white font-bold text-lg uppercase tracking-widest transition-all cursor-pointer">
                    <Globe size={20} /> {activeLang === 'es' ? 'English' : 'Español'}
                  </button>
                </div>
              </div>
            </section>

            {/* Características */}
            <section className="py-20 bg-[#0a1120] border-b border-gray-800">
              <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
                <div className="p-8 border border-gray-800 rounded-lg hover:border-cyan-500/50 transition-colors group">
                   <MapPin size={40} className="mx-auto text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
                   <h3 className="text-xl font-header font-bold text-white mb-2 uppercase">{text.featLocTitle}</h3>
                   <p className="text-gray-400 text-sm whitespace-pre-line">{text.featLocDesc}</p>
                </div>
                <div className="p-8 border border-gray-800 rounded-lg hover:border-cyan-500/50 transition-colors group">
                   <Star size={40} className="mx-auto text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
                   <h3 className="text-xl font-header font-bold text-white mb-2 uppercase">{text.featQualTitle}</h3>
                   <p className="text-gray-400 text-sm whitespace-pre-line">{text.featQualDesc}</p>
                </div>
                <div className="p-8 border border-gray-800 rounded-lg hover:border-cyan-500/50 transition-colors group">
                   <Calendar size={40} className="mx-auto text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
                   <h3 className="text-xl font-header font-bold text-white mb-2 uppercase">{text.featHistTitle}</h3>
                   <p className="text-gray-400 text-sm whitespace-pre-line">{text.featHistDesc}</p>
                </div>
              </div>
            </section>

            {/* Lugares Cercanos */}
            <section className="py-20 bg-[#0a1120]">
               <div className="container mx-auto px-6">
                  <div className="text-center mb-16 animate-fade-in">
                     <h2 className="netflix-font text-3xl md:text-5xl text-white mb-4">{text.placesTitle}</h2>
                     <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full mb-4"></div>
                     <p className="text-gray-400 text-lg font-body">{text.placesSubtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {nearbyPlaces.map((place: any, index: number) => (
                        <div key={index} className="bg-[#162032] rounded-xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all group hover:-translate-y-2 card-hover">
                           <div className="h-40 overflow-hidden relative">
                              <img 
                                 src={`https://loremflickr.com/600/400/${place.img}`}
                                 alt={place.name} 
                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                                 onError={(e) => {(e.target as HTMLImageElement).src = `https://placehold.co/600x400/162032/cyan?text=${place.name}`}}
                              />
                              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                                 <Navigation size={12} className="text-cyan-400"/> {place.dist}
                              </div>
                           </div>
                           <div className="p-6">
                              <h3 className="netflix-font text-xl text-white mb-3 group-hover:text-cyan-400 transition-colors">{place.name}</h3>
                              <div className="flex items-center text-gray-400 text-sm font-body gap-2">
                                 <Clock size={16} className="text-cyan-500" />
                                 <span>Aprox. <span className="text-white font-bold">{place.time} {text.placeMin}</span> {text.placeVehicle}</span>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </section>

            {/* SECCIÓN SOCIAL (Solo en Inicio) */}
            <section id="social-section" className="bg-[#020617] py-20 border-t border-gray-800">
              <div className="container mx-auto px-6">
                <div className="text-center mb-16 animate-fade-in">
                  <h2 className="netflix-font text-4xl md:text-5xl text-white mb-4 tracking-wider">
                    {text.socialTitle}
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mb-4"></div>
                  <p className="text-gray-400 text-lg font-body">{text.socialSubtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Instagram */}
                  <div className="relative rounded-2xl overflow-hidden h-[500px] group border border-gray-800 hover:border-pink-500/50 transition-all shadow-2xl">
                    <div className="absolute inset-0 z-0">
                      <img src={instagramImage} alt="Instagram Ambiente" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent"></div>
                    </div>
                    <div className="relative z-10 h-full flex flex-col justify-end p-10 items-center text-center">
                      <div className="bg-white/10 backdrop-blur-md p-4 rounded-full mb-6 group-hover:bg-white/20 transition-all">
                        <Instagram size={40} className="text-pink-500" />
                      </div>
                      <h3 className="netflix-font text-4xl text-white mb-3">INSTAGRAM</h3>
                      <p className="text-gray-200 font-body text-lg mb-8 max-w-sm">{text.instaPhrase}</p>
                      <a href="https://www.instagram.com/lacasitaazulpop" target="_blank" className="animate-wiggle w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 rounded-xl text-center uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-3">
                        <Instagram size={20} /> {text.followInsta}
                      </a>
                    </div>
                  </div>

                  {/* Facebook */}
                  <div className="relative rounded-2xl overflow-hidden h-[500px] group border border-gray-800 hover:border-blue-500/50 transition-all shadow-2xl">
                    <div className="absolute inset-0 z-0">
                      <img src={facebookImage} alt="Facebook Ambiente" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent"></div>
                    </div>
                    <div className="relative z-10 h-full flex flex-col justify-end p-10 items-center text-center">
                      <div className="bg-white/10 backdrop-blur-md p-4 rounded-full mb-6 group-hover:bg-white/20 transition-all">
                        <Facebook size={40} className="text-blue-500" />
                      </div>
                      <h3 className="netflix-font text-4xl text-white mb-3">FACEBOOK</h3>
                      <p className="text-gray-200 font-body text-lg mb-8 max-w-sm">{text.fbPhrase}</p>
                      <a href="https://www.facebook.com/VictorianBarandGrill" target="_blank" className="animate-wiggle w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 text-white font-bold py-4 rounded-xl text-center uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-3">
                        <Facebook size={20} /> {text.followFb}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer (Solo en Inicio) */}
            <footer className="bg-[#020617] text-white pt-16 pb-8 border-t border-gray-900">
              <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12 text-center md:text-left">
                 <div>
                   <h3 className="netflix-font text-2xl mb-4">CASITA AZUL</h3>
                   <p className="text-gray-500 text-sm">{text.footerCountry}</p>
                 </div>
                 <div>
                   <h4 className="font-bold uppercase text-gray-400 text-sm mb-4 tracking-widest">{text.footerLocTitle}</h4>
                   <p className="text-gray-300 text-sm mb-2">{text.footerAddress}</p>
                   <a href="tel:8095863718" className="text-cyan-400 font-bold hover:underline">(809) 586-3718</a>
                 </div>
                 <div>
                   <h4 className="font-bold uppercase text-gray-400 text-sm mb-4 tracking-widest">{text.footerSocial}</h4>
                   <div className="flex justify-center md:justify-start gap-4">
                     <a href="https://instagram.com/lacasitaazulpop" target="_blank" className="p-2 bg-gray-800 rounded hover:bg-cyan-600 transition-colors"><Instagram size={20}/></a>
                     <a href="https://facebook.com/VictorianBarandGrill" target="_blank" className="p-2 bg-gray-800 rounded hover:bg-cyan-600 transition-colors"><Facebook size={20}/></a>
                   </div>
                 </div>
              </div>
              <div className="text-center mt-12 pt-8 border-t border-gray-900 text-gray-600 text-xs uppercase tracking-widest">
                &copy; {new Date().getFullYear()} Casita Azul. {text.footerRights}
              </div>
            </footer>
          </main>
        )}

        {/* === VISTA MENÚ COMPLETO (Sin Footer, Sin Social) === */}
        {currentView === 'menu' && (
          <main className="flex-grow pt-24 bg-[#0a1120] min-h-screen flex flex-col">
            <div className="container mx-auto px-4 max-w-4xl flex-grow pb-16">
              
              <div className="text-center mb-12 animate-fade-in">
                <button onClick={() => navigateTo('home')} className="md:hidden flex items-center justify-center gap-2 text-gray-400 mb-6 mx-auto text-sm uppercase tracking-widest hover:text-cyan-400 transition-colors cursor-pointer">
                  <ArrowLeft size={16} /> {text.backHome}
                </button>
                <h2 className="netflix-font text-5xl md:text-7xl text-white mb-2">{text.menuMainTitle}</h2>
                <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
              </div>

              {/* Navegación de Categorías */}
              <div className="sticky top-20 z-30 bg-[#0a1120]/95 backdrop-blur py-4 mb-8 -mx-4 px-4 border-b border-gray-800 overflow-x-auto no-scrollbar">
                <div className="flex justify-start md:justify-center gap-4 min-w-max px-2">
                  {Object.keys(menuItems).map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-6 py-2 rounded-full font-bold uppercase tracking-wider text-sm transition-all border cursor-pointer ${
                        activeCategory === cat 
                        ? 'bg-cyan-600 text-white border-cyan-600 shadow-lg shadow-cyan-900/50' 
                        : 'bg-transparent text-gray-400 border-gray-700 hover:border-white hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid de Platos (Lista Compacta Izquierda) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                {menuItems[activeCategory].map((item: any, i: number) => (
                  <div key={i} className="card-hover bg-[#162032] rounded-lg overflow-hidden border border-gray-800 group flex h-32 items-center pr-4">
                    {/* Imagen Pequeña Izquierda */}
                    <div className="w-32 h-full shrink-0 relative overflow-hidden">
                      <img 
                        src={`https://loremflickr.com/400/400/${item.img}`} 
                        onError={(e) => {(e.target as HTMLImageElement).src = `https://placehold.co/400x400/162032/cyan?text=${item.name}`}}
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                      />
                    </div>
                    
                    {/* Contenido Alineado Izquierda */}
                    <div className="flex-grow pl-4 flex flex-col justify-center h-full text-left">
                      <div className="flex flex-col mb-1">
                         <h3 className="netflix-font text-lg text-white group-hover:text-cyan-400 transition-colors leading-tight mb-1">{item.name}</h3>
                         <span className="text-cyan-400 font-bold text-base">{item.price}</span>
                      </div>
                      <p className="text-gray-400 text-xs font-body leading-tight line-clamp-2">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
};

export default Home;
