import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContent = () => {
    document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Animated Background */}
      <div 
        ref={heroRef}
        className="absolute inset-0 bg-gradient-to-br from-[#00538C] via-[#002B5E] to-[#000000]"
      >
        {/* Floating Basketball Pattern */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <svg
              key={i}
              className="absolute text-white animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${20 + Math.random() * 40}px`,
                height: `${20 + Math.random() * 40}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
          ))}
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        {/* Logo Badge */}
        <div className="mb-8 animate-bounce">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/10 backdrop-blur-md border-2 border-white/30 flex items-center justify-center">
            <svg
              className="w-12 h-12 md:w-16 md:h-16 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-4 animate-fade-in">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-[#B8C4CA] to-white">
            DALLAS
          </span>
          <br />
          <span className="text-white">MAVERICKS</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-[#B8C4CA] font-light tracking-widest uppercase mb-8 animate-fade-in-delay">
          Mavs Fan For Life
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delay-2">
          <a
            href="#players"
            className="px-8 py-4 bg-white text-[#00538C] font-bold rounded-full hover:bg-[#B8C4CA] transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Meet The Team
          </a>
          <a
            href="#schedule"
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
          >
            View Schedule
          </a>
        </div>

        {/* Stats Preview */}
        <div className="mt-16 grid grid-cols-3 gap-8 md:gap-16">
          {[
            { value: '1', label: 'Championship' },
            { value: '3', label: 'Conf. Titles' },
            { value: '44', label: 'Seasons' },
          ].map((stat, index) => (
            <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
              <div className="text-3xl md:text-5xl font-black text-white">{stat.value}</div>
              <div className="text-xs md:text-sm text-[#B8C4CA] uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll to content"
      >
        <ChevronDown className="w-10 h-10" />
      </button>
    </section>
  );
}
