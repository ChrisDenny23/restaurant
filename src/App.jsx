import React from 'react';
import BookingPage from './BookingPage';
import MenuPage from './FoodMenu';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
import { Star, Sparkles, Zap, X,  Phone, Mail, MapPin, Facebook, Instagram, Twitter  } from 'lucide-react';

// Animated floating particle component
function FloatingParticle({ delay, duration, size, left, top }) {
  return (
    <div
      className="absolute rounded-full bg-orange-500"
      style={{
        width: size,
        height: size,
        left: left,
        top: top,
        animation: `float ${duration}s ease-in-out infinite`,
        animationDelay: delay,
        opacity: 0.3
      }}
    />
  );
}

// Header Component
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`top-0 left-0 right-0 z-50 border-b border-orange-500/20 relative overflow-hidden transition-all duration-300 ${scrolled ? 'shadow-2xl' : ''}`}
        style={{
          backgroundColor: '#0a1f1f'
        }}
      >
        {/* Animated gradient line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-orange-500 to-transparent opacity-50">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-orange-300 to-transparent animate-pulse"></div>
        </div>

        {/* Decorative background patterns */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-32 h-32 border-2 border-orange-500 rounded-full transform translate-x-16 -translate-y-16 animate-spin" style={{animationDuration: '20s'}}></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 border-2 border-orange-500 transform -translate-x-12 translate-y-12 rotate-45 animate-pulse"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between relative">
          {/* Logo with enhanced styling */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/30 blur-xl rounded-full animate-pulse"></div>
              <img 
                src="/assets/logo.png" 
                alt="Kerala On Hills Logo" 
                className="w-8 h-8 sm:w-12 sm:h-12 relative transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 object-contain"
              />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-serif text-white tracking-wide block transition-colors duration-300 group-hover:text-orange-400">കേരളം On Hills</span>
              <span className="text-xs text-orange-400 tracking-widest">AUTHENTIC FLAVOURS</span>
            </div>
          </div>

          {/* Navigation - Hidden on mobile, visible on desktop */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {['HOME', 'ABOUT', 'MENU', 'CONTACT'].map((item, idx) => (
              <a 
                key={item}
                href="#" 
                className={`${idx === 0 ? 'text-white' : 'text-slate-300'} hover:text-orange-500 transition-all duration-300 font-semibold text-sm lg:text-base tracking-wide relative group`}
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                <span className="absolute -top-1 -right-1 w-1 h-1 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button - Only visible on mobile */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-5 py-2.5 flex items-center gap-2 transition-all duration-300 hover:scale-105 text-sm font-semibold tracking-wide shadow-lg hover:shadow-orange-500/50 relative overflow-hidden group"
          >
            <span className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <Menu size={18} className="relative z-10" />
            <span className="relative z-10">MENU</span>
          </button>

          {/* Desktop Book Table Button - Hidden on mobile */}
          <button className="hidden md:flex bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-5 sm:px-7 py-2.5 sm:py-3 items-center gap-2 transition-all duration-300 hover:scale-105 text-sm sm:text-base font-semibold tracking-wide shadow-lg hover:shadow-orange-500/50 relative overflow-hidden group">
            <span className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <span className="relative z-10">LOGIN</span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 transition-opacity duration-300 md:hidden ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div 
          className={`fixed right-0 top-0 bottom-0 w-72 transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          style={{ backgroundColor: '#0a1f1f' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-orange-500 transition-colors"
          >
            <X size={24} />
          </button>

          {/* Menu Header */}
          <div className="p-6 border-b border-orange-500/20">
            <div className="flex items-center gap-3">
              <img 
                src="src/assets/logo.png" 
                alt="Kerala On Hills Logo" 
                className="w-10 h-10 object-contain"
              />
              <div>
                <span className="text-2xl font-serif text-white tracking-wide block">Kerala On Hills</span>
                <span className="text-xs text-orange-400 tracking-widest">AUTHENTIC FLAVOURS</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col p-6 gap-6">
            {['HOME', 'ABOUT', 'MENU', 'CONTACT'].map((item, idx) => (
              <a
                key={item}
                href="#"
                className="text-white hover:text-orange-500 transition-all duration-300 font-semibold text-lg tracking-wide relative group"
                style={{
                  animation: `slideInRight 0.3s ease-out ${idx * 0.1}s`,
                  animationFillMode: 'backwards'
                }}
              >
                <span className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  {item}
                </span>
              </a>
            ))}
          </nav>

          {/* Login Button */}
          <div className="absolute bottom-6 left-6 right-6">
            <button className="w-full bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 font-bold transition-all duration-300 hover:scale-105 text-sm shadow-2xl hover:shadow-orange-500/50 tracking-wide relative overflow-hidden group">
              <span className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
              <span className="relative z-10">LOGIN</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}


// Hero Component
function Hero({ onBookingClick }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div 
      className="min-h-[70vh] sm:min-h-[75vh] pt-8 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 relative flex items-start overflow-hidden"
      style={{
        backgroundColor: '#0a1f1f'
      }}
    >
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-15px) translateX(5px); }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes sway {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
      `}</style>

      {/* Floating particles */}
      <FloatingParticle delay="0s" duration="4" size="8px" left="10%" top="20%" />
      <FloatingParticle delay="0.5s" duration="5" size="6px" left="85%" top="15%" />
      <FloatingParticle delay="1s" duration="6" size="10px" left="15%" top="70%" />
      <FloatingParticle delay="1.5s" duration="4.5" size="7px" left="90%" top="60%" />
      <FloatingParticle delay="2s" duration="5.5" size="9px" left="50%" top="25%" />
      <FloatingParticle delay="0.3s" duration="6" size="5px" left="75%" top="80%" />

      {/* Animated Coconut palm leaves pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10 animate-pulse" style={{animationDuration: '4s'}}>
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path d="M100,100 Q120,60 140,40 Q130,70 120,90 Q110,70 100,50 Q90,70 80,90 Q70,70 60,40 Q80,60 100,100 Z" fill="#F97316" />
          <path d="M100,100 Q130,110 160,120 Q130,115 110,110 Q120,120 130,140 Q115,125 100,110 Q85,125 70,140 Q80,120 90,110 Q70,115 40,120 Q70,110 100,100 Z" fill="#F97316" />
        </svg>
      </div>
      
      {/* Spices - Chili peppers floating */}
      <div className="absolute top-1/4 right-1/4 opacity-10 hidden lg:block" style={{animation: 'float 6s ease-in-out infinite'}}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M25,30 Q20,25 20,20 Q20,15 25,15 Q30,15 30,20 L35,50 Q37,60 30,65 Q25,68 20,65 Q15,62 15,55 Z" fill="#DC2626" />
          <path d="M23,18 Q25,10 28,8" stroke="#16A34A" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* Coconut illustration */}
      <div className="absolute top-1/3 left-1/4 opacity-8 hidden lg:block animate-pulse" style={{animationDuration: '5s'}}>
        <svg width="70" height="70" viewBox="0 0 70 70" fill="none">
          <circle cx="35" cy="35" r="25" fill="#92400E" />
          <circle cx="30" cy="30" r="8" fill="#78350F" />
          <circle cx="40" cy="35" r="6" fill="#78350F" />
          <circle cx="35" cy="42" r="7" fill="#78350F" />
          <path d="M35,10 Q40,5 45,10" stroke="#16A34A" strokeWidth="3" fill="none" />
        </svg>
      </div>

      {/* Curry leaves branch - swaying */}
      <div className="absolute bottom-1/4 right-1/3 opacity-10 hidden md:block" style={{animation: 'sway 3s ease-in-out infinite'}}>
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <path d="M50,80 Q50,60 50,40" stroke="#16A34A" strokeWidth="2" />
          <ellipse cx="35" cy="45" rx="8" ry="12" fill="#16A34A" transform="rotate(-20 35 45)" />
          <ellipse cx="45" cy="35" rx="8" ry="12" fill="#16A34A" transform="rotate(-10 45 35)" />
          <ellipse cx="55" cy="35" rx="8" ry="12" fill="#16A34A" transform="rotate(10 55 35)" />
          <ellipse cx="65" cy="45" rx="8" ry="12" fill="#16A34A" transform="rotate(20 65 45)" />
          <ellipse cx="50" cy="25" rx="8" ry="12" fill="#16A34A" />
        </svg>
      </div>

      {/* Multiple curry leaves floating */}
      <div className="absolute top-1/4 left-1/3 opacity-8" style={{animation: 'float 5s ease-in-out infinite'}}>
        <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
          <ellipse cx="20" cy="25" rx="10" ry="15" fill="#16A34A" />
        </svg>
      </div>

      <div className="absolute bottom-1/3 right-1/4 opacity-8" style={{animation: 'float 6s ease-in-out infinite', animationDelay: '1s'}}>
        <svg width="35" height="45" viewBox="0 0 40 50" fill="none">
          <ellipse cx="20" cy="25" rx="10" ry="15" fill="#16A34A" />
        </svg>
      </div>

      {/* Banana illustration */}
      <div className="absolute bottom-1/3 left-1/3 opacity-8 hidden lg:block" style={{animation: 'float 5s ease-in-out infinite', animationDelay: '2s'}}>
        <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
          <path d="M30,20 Q20,25 15,40 Q12,55 18,65 Q22,70 28,68 Q35,66 38,55 Q42,40 38,28 Q35,20 30,20 Z" fill="#FCD34D" />
          <path d="M30,20 L30,15 Q32,10 35,12" stroke="#92400E" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* Rice grains pattern */}
      <div className="absolute top-1/2 right-1/4 opacity-8 hidden md:block">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <ellipse cx="20" cy="20" rx="3" ry="8" fill="#F3F4F6" transform="rotate(15 20 20)" />
          <ellipse cx="30" cy="22" rx="3" ry="8" fill="#F3F4F6" transform="rotate(-10 30 22)" />
          <ellipse cx="40" cy="20" rx="3" ry="8" fill="#F3F4F6" transform="rotate(20 40 20)" />
          <ellipse cx="25" cy="35" rx="3" ry="8" fill="#F3F4F6" transform="rotate(-15 25 35)" />
          <ellipse cx="35" cy="37" rx="3" ry="8" fill="#F3F4F6" transform="rotate(10 35 37)" />
        </svg>
      </div>

      {/* Masala/Spice powder swirl */}
      <div className="absolute top-1/2 left-1/4 opacity-8 hidden lg:block animate-spin" style={{animationDuration: '30s'}}>
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
          <circle cx="45" cy="45" r="30" fill="none" stroke="#DC2626" strokeWidth="1" opacity="0.3" />
          <circle cx="45" cy="45" r="25" fill="none" stroke="#F97316" strokeWidth="1" opacity="0.4" />
          <circle cx="45" cy="45" r="20" fill="none" stroke="#FCD34D" strokeWidth="1" opacity="0.5" />
          <circle cx="45" cy="45" r="15" fill="none" stroke="#DC2626" strokeWidth="1" opacity="0.4" />
        </svg>
      </div>

      {/* Fish illustration */}
      <div className="absolute bottom-1/4 left-1/4 opacity-10 hidden md:block" style={{animation: 'float 6s ease-in-out infinite', animationDelay: '1.5s'}}>
        <svg width="80" height="50" viewBox="0 0 80 50" fill="none">
          <ellipse cx="40" cy="25" rx="25" ry="15" fill="#64748B" />
          <path d="M15,25 L5,15 L5,35 Z" fill="#64748B" />
          <circle cx="50" cy="20" r="3" fill="#0F172A" />
          <path d="M35,15 Q40,18 45,15" stroke="#475569" strokeWidth="2" />
          <path d="M35,25 Q40,28 45,25" stroke="#475569" strokeWidth="2" />
        </svg>
      </div>

      {/* Dosa/Appam illustration */}
      <div className="absolute top-1/3 right-1/3 opacity-8 hidden lg:block" style={{animation: 'float 7s ease-in-out infinite', animationDelay: '0.5s'}}>
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
          <circle cx="45" cy="45" r="35" fill="#FEF3C7" />
          <circle cx="45" cy="45" r="30" fill="#FDE68A" />
          <circle cx="30" cy="35" r="4" fill="#F59E0B" opacity="0.3" />
          <circle cx="55" cy="40" r="3" fill="#F59E0B" opacity="0.3" />
          <circle cx="45" cy="55" r="5" fill="#F59E0B" opacity="0.3" />
        </svg>
      </div>

      {/* Tamarind pod */}
      <div className="absolute top-2/3 right-1/4 opacity-10 hidden lg:block" style={{animation: 'sway 4s ease-in-out infinite', animationDelay: '1s'}}>
        <svg width="70" height="30" viewBox="0 0 70 30" fill="none">
          <path d="M10,15 Q20,5 35,8 Q50,11 60,15 Q50,19 35,22 Q20,25 10,15 Z" fill="#92400E" />
          <path d="M15,15 L25,15 M30,15 L40,15 M45,15 L55,15" stroke="#78350F" strokeWidth="1" />
        </svg>
      </div>

      {/* Rotating Spice elements */}
      <div className="absolute left-10 top-1/4 opacity-5 hidden md:block">
        <div className="w-32 h-32 border-4 border-orange-500 rounded-full animate-spin" style={{animationDuration: '15s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-4 border-orange-500 rounded-full animate-spin" style={{animationDuration: '10s', animationDirection: 'reverse'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border-4 border-orange-500 rounded-full animate-spin" style={{animationDuration: '8s'}}></div>
      </div>
      
      {/* Gradient overlays with animation */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-orange-900/5"></div>
      <div className="absolute inset-0 bg-linear-to-r from-orange-900/10 via-transparent to-orange-900/10 animate-pulse" style={{animationDuration: '5s'}}></div>
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 opacity-10" style={{
        background: 'linear-gradient(90deg, transparent, rgba(249, 115, 22, 0.3), transparent)',
        backgroundSize: '1000px 100%',
        animation: 'shimmer 8s infinite'
      }}></div>

      {/* Decorative border pattern */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-orange-500/50 to-transparent">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-orange-300/50 to-transparent animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto w-full pt-8 sm:pt-12 md:pt-16 relative z-10">
        {/* Decorative top accent with animation */}
        <div className={`flex justify-center mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animation: 'scaleIn 0.8s ease-out'}}>
          <div className="flex items-center gap-3">
            <div className="w-16 h-px bg-linear-to-r from-transparent to-orange-500"></div>
            <div className="relative">
              <svg width="20" height="20" viewBox="0 0 20 20" className="text-orange-500 animate-spin" style={{animationDuration: '4s'}}>
                <circle cx="10" cy="10" r="3" fill="currentColor" />
                <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
              <div className="absolute inset-0 bg-orange-500/30 blur-lg rounded-full animate-pulse"></div>
            </div>
            <div className="w-16 h-px bg-linear-to-l from-transparent to-orange-500"></div>
          </div>
        </div>
        
        {/* Hero Content */}
        <div className="text-center relative">
        
          
          {/* Main heading with slide animation */}
          <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-white mb-3 sm:mb-4 leading-tight drop-shadow-2xl relative transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animation: 'slideInLeft 1s ease-out'}}>
            Delicious <span className="text-orange-500 inline-block hover:scale-110 transition-transform duration-300 cursor-default">Kerala</span> food
          </h1>
          
          {/* Subheading with slide animation */}
          <p className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-white mb-6 sm:mb-8 leading-tight drop-shadow-2xl relative transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animation: 'slideInRight 1s ease-out 0.2s', animationFillMode: 'backwards'}}>
            & wonderful eating experience
          </p>
          
          {/* Decorative divider with animation */}
          <div className={`flex justify-center items-center gap-3 mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animation: 'fadeInUp 1s ease-out 0.4s', animationFillMode: 'backwards'}}>
            <div className="w-12 h-px bg-linear-to-r from-transparent to-orange-500/50"></div>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
              <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
              <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
            </div>
            <div className="w-12 h-px bg-linear-to-l from-transparent to-orange-500/50"></div>
          </div>
          
          {/* Description with fade animation */}
          <p className={`text-slate-200 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 drop-shadow-md max-w-2xl mx-auto relative transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animation: 'fadeInUp 1s ease-out 0.6s', animationFillMode: 'backwards'}}>
            We serve authentic Kerala flavours, warmth & laughter
          </p>
          
              {/* CTA button with scale animation */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animation: 'scaleIn 1s ease-out 0.8s', animationFillMode: 'backwards'}}>
            <button 
              onClick={onBookingClick}
              className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-10 sm:px-12 py-3.5 sm:py-4 font-bold transition-all duration-300 hover:scale-110 text-sm sm:text-base shadow-2xl hover:shadow-orange-500/70 tracking-wide relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              <Sparkles className="inline-block w-5 h-5 mr-2 animate-pulse" />
              <span className="relative z-10">BOOK A TABLE</span>
            </button>
          </div>
          
          {/* Bottom decorative element with staggered animation */}
          <div className={`flex justify-center mt-12 gap-2 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animation: 'fadeInUp 1s ease-out 1s', animationFillMode: 'backwards'}}>
            <div className="w-2 h-2 bg-orange-500 rounded-full opacity-50 animate-bounce" style={{animationDelay: '0s', animationDuration: '2s'}}></div>
            <div className="w-2 h-2 bg-orange-500 rounded-full opacity-70 animate-bounce" style={{animationDelay: '0.2s', animationDuration: '2s'}}></div>
            <div className="w-2 h-2 bg-orange-500 rounded-full opacity-90 animate-bounce" style={{animationDelay: '0.4s', animationDuration: '2s'}}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Experience Section
function ExperienceSection({ onMenuClick }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-32"
      style={{
        backgroundColor: '#FFFFFF'
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Image */}
 <div 
            className="relative"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0) scale(1)' : 'translateX(-50px) scale(0.95)',
              transition: 'all 0.8s ease-out'
            }}
          >
            <div className="aspect-square rounded-full overflow-hidden">
              <img 
                src="/assets/thali.png" 
                alt="Traditional Kerala Thali"
                className="w-full h-full object-contain hover:scale-110 transition-transform duration-700"
                style={{
                  transform: isVisible ? 'scale(1)' : 'scale(1.1)',
                  transition: 'transform 1s ease-out'
                }}
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
              transition: 'all 0.8s ease-out 0.2s'
            }}
          >
            <div 
              className="flex items-center gap-4 mb-6 text-orange-600 text-xs sm:text-sm font-semibold tracking-wider"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease-out 0.4s'
              }}
            >
              <span>🍛</span>
              <span>SERVE KERALA FLAVOURS & TRADITION</span>
            </div>
            
            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-serif mb-6 leading-tight" 
              style={{ 
                color: '#1a1a1a',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease-out 0.5s'
              }}
            >
              Immerse yourself in a<br />Kerala experience.
            </h2>
            
            <p 
              className="text-slate-600 mb-4 text-base sm:text-lg leading-relaxed"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease-out 0.6s'
              }}
            >
              Savor authentic Kerala cooking—crafted with coastal spices, artisanal, and house favorites.
            </p>
            
            <p 
              className="text-slate-600 mb-8 text-base sm:text-lg leading-relaxed"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease-out 0.7s'
              }}
            >
              Our recipes blend family tradition with fresh, local produce for a truly memorable meal.
            </p>
            
            <button 
              onClick={() => {
                console.log('FOOD MENU clicked');
                if (onMenuClick) {
                  onMenuClick();
                } else {
                  console.error('onMenuClick is not defined');
                }
              }}
              className="bg-black hover:bg-orange-600 text-white px-8 sm:px-10 py-3 sm:py-3.5 font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm sm:text-base tracking-wide"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease-out 0.8s'
              }}
            >
              FOOD MENU
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Popular Category Section
function PopularCategory() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    {
      tag: 'QUALITY STARTER',
      title: 'Puttu & Kadala',
      image: '/assets/puttu.jpg'
    },
    {
      tag: 'MID-QUARTER',
      title: 'Sadhya & Thali',
      image: '/assets/sadhya.jpg'
    },
    {
      tag: 'HEAVY DISH',
      title: "Mandi Biriyani",
      image: '/assets/mandi.jpg'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: '#f5f1e8'
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div 
          className="text-center mb-12 sm:mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out'
          }}
        >
          <div 
            className="flex items-center justify-center gap-3 mb-6 text-orange-600 text-xs sm:text-sm font-semibold tracking-wider"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'scale(1)' : 'scale(0.8)',
              transition: 'all 0.6s ease-out 0.2s'
            }}
          >
            <span className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white">🍛</span>
            <span>POPULAR CATEGORY</span>
          </div>
          
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif leading-tight" 
            style={{ 
              color: '#1a1a1a',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s ease-out 0.3s'
            }}
          >
            Immerse yourself in<br />a Kerala experience.
          </h2>
        </div>

        {/* Category Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible && hoveredIndex !== index 
                  ? 'translateY(0) scale(1)' 
                  : isVisible && hoveredIndex === index
                  ? 'translateY(-12px) scale(1.02)'
                  : 'translateY(50px) scale(0.95)',
                transition: `all 0.5s ease-out ${0.4 + index * 0.15}s`
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                  style={{
                    opacity: isVisible ? 1 : 0.5,
                    transform: hoveredIndex === index ? 'scale(1.15)' : 'scale(1)',
                    transition: `all 0.7s ease-out ${0.6 + index * 0.15}s`
                  }}
                />
              </div>
              
              {/* Card Content */}
              <div className="p-6 sm:p-8 text-center">
                <p 
                  className="text-orange-600 text-xs sm:text-sm font-semibold tracking-wider mb-3 transition-colors duration-300"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                    transition: `all 0.6s ease-out ${0.7 + index * 0.15}s`,
                    color: hoveredIndex === index ? '#ea580c' : '#f97316'
                  }}
                >
                  {category.tag}
                </p>
                <h3 
                  className="text-2xl sm:text-3xl lg:text-4xl font-serif mb-6 transition-colors duration-300" 
                  style={{ 
                    color: hoveredIndex === index ? '#ea580c' : '#1a1a1a',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                    transition: `all 0.6s ease-out ${0.8 + index * 0.15}s`
                  }}
                >
                  {category.title}
                </h3>
                <a 
                  href="#" 
                  className="inline-block text-sm font-semibold tracking-wider border-b-2 pb-1 transition-all duration-300"
                  style={{ 
                    color: hoveredIndex === index ? '#ea580c' : '#1a1a1a',
                    borderColor: hoveredIndex === index ? '#ea580c' : '#1a1a1a',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                    transition: `all 0.6s ease-out ${0.9 + index * 0.15}s`
                  }}
                >
                  OUR MENU
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// Menu Section
function MenuSection() {
  const [visibleItems, setVisibleItems] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const menuItems = [
    {
      name: 'Karimeen Pollichathu',
      price: '₹0',
      description: 'Marinated pearl spot wrapped in banana leaf and roasted'
    },
    {
      name: 'Kerala Prawn Roast',
      price: '₹0',
      description: 'Pan roasted prawns with coconut & roasted spices'
    },
    {
      name: 'Puttu & Kadala',
      price: '₹0',
      description: 'Steamed rice cylinders with spiced black chickpea curry'
    },
    {
      name: 'Appam & Stew (Veg/Chicken)',
      price: '₹0',
      description: 'Lacy appams served with creamy stew.',
      subPrice: '₹0'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      menuItems.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems(prev => [...prev, index]);
        }, index * 150);
      });
    }
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Menu Items */}
          <div>
            <div 
              className="mb-8 sm:mb-12 transition-all duration-700"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
              }}
            >
              <p className="text-orange-600 text-xs sm:text-sm font-semibold tracking-wider mb-6">
                OUR ASSORTED MENU
              </p>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight mb-8" style={{ color: '#1a1a1a' }}>
                Famous Kerala dishes
              </h2>
            </div>

            {/* Menu Items */}
            <div className="space-y-6">
              {menuItems.map((item, index) => (
                <div 
                  key={index} 
                  className="border-b border-slate-200 pb-6 transition-all duration-500 cursor-pointer"
                  style={{
                    opacity: visibleItems.includes(index) ? 1 : 0,
                    transform: visibleItems.includes(index) ? 'translateX(0)' : 'translateX(-30px)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(8px)';
                    e.currentTarget.style.borderColor = '#ea580c';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl sm:text-2xl font-serif transition-colors duration-300" style={{ color: '#1a1a1a' }}>
                      {item.name}
                    </h3>
                    <span className="text-xl sm:text-2xl font-serif ml-4 text-orange-600 font-semibold">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base">
                    {item.description}
                  </p>
                  {item.subPrice && (
                    <p className="text-slate-500 text-sm mt-1">
                      {item.subPrice}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Image */}
          <div 
            className="relative order-first lg:order-last transition-all duration-1000"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'scale(1)' : 'scale(0.95)'
            }}
          >
            <div className="aspect-4/3 rounded-lg overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-300">
              <img 
                src="/assets/masala-dosa.jpg" 
                alt="Famous Kerala dishes"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Sea Fish Section
function SeaFishSection() {
  const [visibleItems, setVisibleItems] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const menuItems = [
    {
      name: 'Crispy Kerala Chicken',
      price: '₹0',
      description: 'Spice-roasted chicken with curry leaves.'
    },
    {
      name: 'Fish Fry Kerala Style',
      price: '₹0',
      description: 'Slow-roasted black pepper beef, a Malabar favorite.'
    },
    {
      name: "Tommy's Masala Roast (Veg)",
      price: '₹0',
      description: 'Mixed vegetables in Kerala-style roast masala'
    },
    {
      name: 'Kadamba Kozhi (Spicy Chicken Curry)',
      price: '₹0',
      description: 'Traditional spicy chicken curry with aromatic spices'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      menuItems.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems(prev => [...prev, index]);
        }, index * 150);
      });
    }
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Image */}
          <div 
            className="relative transition-all duration-1000"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'scale(1)' : 'scale(0.95)'
            }}
          >
            <div className="aspect-4/3 rounded-lg overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-300">
              <img 
                src="/assets/fish.jpg" 
                alt="Sea food delights"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right side - Menu Items */}
          <div>
            <div 
              className="mb-8 sm:mb-12 transition-all duration-700"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <p className="text-orange-600 text-xs sm:text-sm font-semibold tracking-wider">
                  SEA FISH 
                </p>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight mb-8" style={{ color: '#1a1a1a' }}>
                Sea food delights
              </h2>
            </div>

            {/* Menu Items */}
            <div className="space-y-6">
              {menuItems.map((item, index) => (
                <div 
                  key={index} 
                  className="border-b border-slate-300 pb-6 transition-all duration-500 cursor-pointer"
                  style={{
                    opacity: visibleItems.includes(index) ? 1 : 0,
                    transform: visibleItems.includes(index) ? 'translateX(0)' : 'translateX(30px)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(-8px)';
                    e.currentTarget.style.borderColor = '#ea580c';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.borderColor = '#cbd5e1';
                  }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl sm:text-2xl font-serif flex-1 transition-colors duration-300" style={{ color: '#1a1a1a' }}>
                      {item.name}
                    </h3>
                    <span className="text-xl sm:text-2xl font-serif ml-4 text-orange-600 font-semibold">
                      {item.price}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-slate-600 text-sm sm:text-base">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// Mission Section with animations
function MissionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hoveredElement, setHoveredElement] = useState(null);

  useEffect(() => {
    // Trigger entrance animations
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: '#0a1f1f'
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="text-white">
            {/* Badge with animation */}
            <div 
              className={`flex items-center gap-3 mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              <span 
                className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm transform transition-all duration-500 hover:scale-110 hover:rotate-12 cursor-pointer"
                onMouseEnter={() => setHoveredElement('icon')}
                onMouseLeave={() => setHoveredElement(null)}
                style={{
                  animation: hoveredElement === 'icon' ? 'none' : 'float 3s ease-in-out infinite'
                }}
              >
                🍛
              </span>
              <p className="text-orange-500 text-xs sm:text-sm font-semibold tracking-wider">
                OUR MISSION
              </p>
            </div>
            
            {/* Quote with staggered word animation */}
            <blockquote className="mb-12">
              <p className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif leading-tight mb-8">
                {'"Authentic Kerala cuisine, expertly crafted with care, tradition, and exceptional flavors"'.split(' ').map((word, index) => (
                  <span
                    key={index}
                    className={`inline-block transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ 
                      transitionDelay: `${200 + index * 50}ms`,
                      marginRight: '0.25em'
                    }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </blockquote>

            {/* Author section with slide-in animation */}
            <div 
              className={`border-t border-slate-700 pt-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: '900ms' }}
              onMouseEnter={() => setHoveredElement('author')}
              onMouseLeave={() => setHoveredElement(null)}
            >
              <p className="text-slate-400 text-xs sm:text-sm font-semibold tracking-wider mb-2 transition-colors duration-300">
                HEAD OF IDEA
              </p>
              <p className={`text-2xl sm:text-3xl font-serif transition-all duration-300 ${
                hoveredElement === 'author' ? 'text-orange-400 translate-x-2' : ''
              }`}>
                Chris Denny
              </p>
            </div>
          </div>

          {/* Right side - Image with parallax-like effect */}
          <div 
            className={`relative order-first lg:order-last transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-8 scale-95'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div 
              className="aspect-4/3 rounded-lg overflow-hidden relative group cursor-pointer"
              onMouseEnter={() => setHoveredElement('image')}
              onMouseLeave={() => setHoveredElement(null)}
            >
              {/* Loading shimmer effect */}
              {!imageLoaded && (
                <div className="absolute inset-0 bg-linear-to-r from-slate-800 via-slate-700 to-slate-800 animate-pulse">
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-slate-600 to-transparent animate-shimmer"></div>
                </div>
              )}
              
              <img 
                src="/assets/interior.jpg" 
                alt="Restaurant Interior"
                className={`w-full h-full object-cover transition-all duration-700 ${
                  hoveredElement === 'image' ? 'scale-110' : 'scale-100'
                } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
              />
              
              {/* Overlay on hover */}
              <div className={`absolute inset-0 bg-linear-to-t from-orange-900/40 to-transparent transition-opacity duration-500 ${
                hoveredElement === 'image' ? 'opacity-100' : 'opacity-0'
              }`}></div>
              
              {/* Decorative corner accents */}
              <div className={`absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-orange-400 transition-all duration-500 ${
                hoveredElement === 'image' ? 'scale-110 opacity-100' : 'scale-100 opacity-0'
              }`}></div>
              <div className={`absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-orange-400 transition-all duration-500 ${
                hoveredElement === 'image' ? 'scale-110 opacity-100' : 'scale-100 opacity-0'
              }`}></div>
            </div>

            {/* Floating decorative element */}
            <div 
              className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-500 rounded-full opacity-20 blur-2xl"
              style={{
                animation: 'pulse 4s ease-in-out infinite'
              }}
            ></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  );
}


// Blog Section
function BlogSection() {
  const blogPosts = [
    {
      date: 'JULY 24, 2025',
      title: 'Affordable hacks for perfect home-style fish curry',
      image: '/assets/fish-curry.jpg'
    },
    {
      date: 'JULY 24, 2025',
      title: 'How to make the perfect puttu: tips from a Malabar chef',
      image: '/assets/puttu2.jpg'
    },
    {
      date: 'JULY 24, 2025',
      title: 'Festival feasts: a guide to Kerala Sadhya at home',
      image: '/assets/sadhya2.jpg'
    }
  ];

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: '#FFFFFF'
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm">📰</span>
            <p className="text-orange-600 text-xs sm:text-sm font-semibold tracking-wider">
              NEWS & INSIGHTS
            </p>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif leading-tight" style={{ color: '#1a1a1a' }}>
            Restaurant blog & update
          </h2>
        </div>

        {/* Blog Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="bg-white hover:shadow-xl transition-all duration-300">
              {/* Image */}
              <div className="aspect-4/3 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Card Content */}
              <div className="p-6 sm:p-8">
                <p className="text-orange-600 text-xs sm:text-sm font-semibold tracking-wider mb-4">
                  {post.date}
                </p>
                <h3 className="text-xl sm:text-2xl font-serif mb-6 leading-tight" style={{ color: '#1a1a1a' }}>
                  {post.title}
                </h3>
                <a 
                  href="#" 
                  className="inline-block text-sm font-semibold tracking-wider border-b-2 border-black pb-1 hover:text-orange-600 hover:border-orange-600 transition-all duration-300"
                  style={{ color: '#1a1a1a' }}
                >
                  READ MORE
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-orange-500/20" style={{ backgroundColor: '#0a1f1f' }}>
      {/* Decorative background patterns */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-40 h-40 border-2 border-orange-500 rounded-full animate-pulse" style={{animationDuration: '3s'}}></div>
        <div className="absolute bottom-0 right-1/4 w-32 h-32 border-2 border-orange-500 transform rotate-45" style={{animationDuration: '4s'}}></div>
      </div>

      {/* Animated gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-orange-500 to-transparent opacity-50">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-orange-300 to-transparent animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-orange-500/30 blur-lg rounded-full animate-pulse"></div>
                <img 
                  src="src/assets/logo.png" 
                  alt="Kerala On Hills Logo" 
                  className="w-12 h-12 relative transition-transform duration-300 group-hover:scale-110 object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-serif text-white tracking-wide">Kerala On Hills</h3>
                <p className="text-xs text-orange-400 tracking-widest">AUTHENTIC FLAVOURS</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Experience the authentic taste of Kerala with our traditional recipes passed down through generations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-110">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-110">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-110">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Our Menu', 'Reservations', 'Gallery', 'Blog'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors duration-300 text-sm flex items-center gap-2 group">
                    <span className="w-0 h-px bg-orange-500 group-hover:w-4 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 tracking-wide">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm group">
                <MapPin size={18} className="text-orange-500 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-white transition-colors">123 somewhere, Dehradun</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm group">
                <Phone size={18} className="text-orange-500 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-white transition-colors">+91 1111111111</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm group">
                <Mail size={18} className="text-orange-500 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-white transition-colors">info@keralaonhills.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 tracking-wide">Opening Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between text-sm">
                <span className="text-slate-400">Monday - Friday</span>
                <span className="text-orange-500 font-semibold">11am - 10pm</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-slate-400">Saturday</span>
                <span className="text-orange-500 font-semibold">10am - 11pm</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-slate-400">Sunday</span>
                <span className="text-orange-500 font-semibold">10am - 11pm</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
              <p className="text-orange-400 text-xs font-semibold mb-1">SPECIAL OFFER</p>
              <p className="text-white text-sm">Get 20% off on takeaway orders!</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-orange-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © 2025 Kerala On Hills. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
export default function App() {
  const [showBooking, setShowBooking] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div style={{ backgroundColor: '#0a1f1f' }}>
      <Header onBookingClick={() => setShowBooking(true)} />
      
      {showBooking ? (
        <BookingPage onBackClick={() => setShowBooking(false)} />
      ) : showMenu ? (
        <MenuPage onBackClick={() => setShowMenu(false)} />
      ) : (
        <>
          <Hero onBookingClick={() => setShowBooking(true)} />
          <ExperienceSection onMenuClick={() => setShowMenu(true)} />
          <PopularCategory />
          <MenuSection />
          <SeaFishSection />
          <MissionSection />
          <BlogSection />
        </>
      )}
      
      <Footer />
    </div>
  );
}