import { useEffect, useRef, useState } from 'react';
import { Trophy, TrendingUp, Target, Shield, Star, Calendar } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  suffix?: string;
  delay: number;
}

function StatCard({ icon, value, label, suffix = '', delay }: StatCardProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const numericValue = parseFloat(value);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(interval);
        } else {
          setCount(Number(current.toFixed(1)));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, numericValue, delay]);

  const displayValue = value.includes('.') ? count.toFixed(1) : Math.floor(count);

  return (
    <div
      ref={cardRef}
      className={`group relative bg-white rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Gradient Border on Hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00538C] to-[#002B5E] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm" />
      
      {/* Top Accent Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-[#00538C] to-[#002B5E] rounded-full" />
      
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-[#00538C] to-[#002B5E] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <div className="text-white">{icon}</div>
        </div>
        
        <div className="text-4xl md:text-5xl font-black text-[#002B5E] mb-2">
          {displayValue}
          <span className="text-[#00538C]">{suffix}</span>
        </div>
        
        <div className="text-sm md:text-base text-gray-500 uppercase tracking-wider font-medium">
          {label}
        </div>
      </div>
    </div>
  );
}

export function Stats() {
  const stats = [
    { icon: <Trophy className="w-7 h-7 md:w-8 md:h-8" />, value: '28', label: 'Wins This Season', suffix: '', delay: 0 },
    { icon: <TrendingUp className="w-7 h-7 md:w-8 md:h-8" />, value: '56.7', label: 'Win Percentage', suffix: '%', delay: 100 },
    { icon: <Target className="w-7 h-7 md:w-8 md:h-8" />, value: '118.5', label: 'Points Per Game', suffix: '', delay: 200 },
    { icon: <Shield className="w-7 h-7 md:w-8 md:h-8" />, value: '37.2', label: '3-PT Percentage', suffix: '%', delay: 300 },
    { icon: <Star className="w-7 h-7 md:w-8 md:h-8" />, value: '3', label: 'Conference Rank', suffix: 'rd', delay: 400 },
    { icon: <Calendar className="w-7 h-7 md:w-8 md:h-8" />, value: '2011', label: 'NBA Championship', suffix: '', delay: 500 },
  ];

  return (
    <section id="stats" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold uppercase tracking-wider mb-4">
            2024-2025 Season
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#002B5E] mb-4">
            TEAM <span className="text-[#00538C]">STATS</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Track the Mavericks' performance throughout the season with real-time statistics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://www.nba.com/mavericks/stats"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#002B5E] text-white rounded-full font-semibold hover:bg-[#00538C] transition-colors duration-300"
          >
            View Full Statistics
            <TrendingUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
