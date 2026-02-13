import { useEffect, useRef, useState } from 'react';
import { Star, TrendingUp, Award, ChevronLeft, ChevronRight } from 'lucide-react';

interface Player {
  id: number;
  name: string;
  number: string;
  position: string;
  stats: {
    ppg: number;
    rpg: number;
    apg: number;
  };
  image: string;
  accent: string;
  featured?: boolean;
}

// Player images from GitHub repo
const PLAYER_IMAGES = {
  luka: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/luka-doncic.png',
  kyrie: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/kyrie-irving.png',
  lively: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/dereck-lively.png',
  josh: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/josh-green.png',
  hardaway: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/hardaway-jr.png',
  powell: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/glann-powell.png',
};

const players: Player[] = [
  {
    id: 1,
    name: 'Luka Dončić',
    number: '77',
    position: 'Guard',
    stats: { ppg: 34.5, rpg: 8.8, apg: 9.6 },
    image: PLAYER_IMAGES.luka,
    accent: 'from-yellow-400 to-orange-500',
    featured: true,
  },
  {
    id: 2,
    name: 'Kyrie Irving',
    number: '11',
    position: 'Guard',
    stats: { ppg: 25.7, rpg: 5.0, apg: 5.3 },
    image: PLAYER_IMAGES.kyrie,
    accent: 'from-purple-400 to-pink-500',
    featured: true,
  },
  {
    id: 3,
    name: 'Dereck Lively II',
    number: '2',
    position: 'Center',
    stats: { ppg: 9.0, rpg: 7.8, apg: 1.3 },
    image: PLAYER_IMAGES.lively,
    accent: 'from-blue-400 to-cyan-500',
  },
  {
    id: 4,
    name: 'Josh Green',
    number: '8',
    position: 'Forward',
    stats: { ppg: 8.8, rpg: 3.2, apg: 2.4 },
    image: PLAYER_IMAGES.josh,
    accent: 'from-green-400 to-emerald-500',
  },
  {
    id: 5,
    name: 'Tim Hardaway Jr.',
    number: '10',
    position: 'Guard',
    stats: { ppg: 16.4, rpg: 3.5, apg: 1.8 },
    image: PLAYER_IMAGES.hardaway,
    accent: 'from-red-400 to-rose-500',
  },
  {
    id: 6,
    name: 'Dwight Powell',
    number: '7',
    position: 'Center',
    stats: { ppg: 4.5, rpg: 3.8, apg: 0.8 },
    image: PLAYER_IMAGES.powell,
    accent: 'from-indigo-400 to-blue-500',
  },
];

function PlayerCard({ player, index }: { player: Player; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Featured Badge */}
      {player.featured && (
        <div className="absolute top-4 right-4 z-20">
          <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full">
            <Star className="w-3 h-3 text-white fill-white" />
            <span className="text-xs font-bold text-white">STAR</span>
          </div>
        </div>
      )}

      {/* Image Container */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t ${player.accent} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
        
        {/* Number Badge */}
        <div className="absolute bottom-4 left-4">
          <div className="text-6xl md:text-7xl font-black text-white/20 drop-shadow-lg">
            #{player.number}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl md:text-2xl font-bold text-[#002B5E]">{player.name}</h3>
          <span className="px-3 py-1 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold">
            {player.position}
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-[#00538C] mb-1">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div className="text-xl font-black text-[#002B5E]">{player.stats.ppg}</div>
            <div className="text-xs text-gray-400 uppercase">PPG</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-[#00538C] mb-1">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-xl font-black text-[#002B5E]">{player.stats.rpg}</div>
            <div className="text-xs text-gray-400 uppercase">RPG</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-[#00538C] mb-1">
              <Star className="w-4 h-4" />
            </div>
            <div className="text-xl font-black text-[#002B5E]">{player.stats.apg}</div>
            <div className="text-xs text-gray-400 uppercase">APG</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Players() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      checkScroll();
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);

  return (
    <section id="players" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-2 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold uppercase tracking-wider mb-4">
              Roster
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#002B5E]">
              MEET THE <span className="text-[#00538C]">SQUAD</span>
            </h2>
            <p className="text-lg text-gray-500 mt-4 max-w-xl">
              The talented players representing Dallas Mavericks this season
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3 mt-6 md:mt-0">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? 'bg-[#002B5E] text-white hover:bg-[#00538C]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? 'bg-[#002B5E] text-white hover:bg-[#00538C]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Players Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {players.map((player, index) => (
            <div key={player.id} className="flex-shrink-0 w-80 md:w-96 snap-start">
              <PlayerCard player={player} index={index} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <a
            href="https://www.nba.com/mavericks/roster"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#002B5E] text-[#002B5E] rounded-full font-bold hover:bg-[#002B5E] hover:text-white transition-all duration-300"
          >
            View Full Roster
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
