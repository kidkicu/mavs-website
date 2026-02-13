import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, MapPin, Ticket, ChevronRight, Tv, Bell } from 'lucide-react';

interface Game {
  id: number;
  date: string;
  time: string;
  opponent: string;
  location: 'home' | 'away';
  arena: string;
  broadcast: string;
  ticketsAvailable: boolean;
}

const upcomingGames: Game[] = [
  {
    id: 1,
    date: 'Mar 5, 2024',
    time: '7:30 PM CT',
    opponent: 'Indiana Pacers',
    location: 'home',
    arena: 'American Airlines Center',
    broadcast: 'BSSW',
    ticketsAvailable: true,
  },
  {
    id: 2,
    date: 'Mar 7, 2024',
    time: '8:00 PM CT',
    opponent: 'Chicago Bulls',
    location: 'away',
    arena: 'United Center',
    broadcast: 'ESPN',
    ticketsAvailable: true,
  },
  {
    id: 3,
    date: 'Mar 9, 2024',
    time: '6:00 PM CT',
    opponent: 'Miami Heat',
    location: 'home',
    arena: 'American Airlines Center',
    broadcast: 'ABC',
    ticketsAvailable: false,
  },
  {
    id: 4,
    date: 'Mar 11, 2024',
    time: '7:00 PM CT',
    opponent: 'Detroit Pistons',
    location: 'home',
    arena: 'American Airlines Center',
    broadcast: 'BSSW',
    ticketsAvailable: true,
  },
  {
    id: 5,
    date: 'Mar 13, 2024',
    time: '9:00 PM CT',
    opponent: 'Denver Nuggets',
    location: 'away',
    arena: 'Ball Arena',
    broadcast: 'TNT',
    ticketsAvailable: true,
  },
];

function GameCard({ game, index }: { game: Game; index: number }) {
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
      className={`group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-x-2 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Left Accent */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${game.location === 'home' ? 'bg-[#00538C]' : 'bg-gray-400'}`} />
      
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 pl-4">
        {/* Date & Time */}
        <div className="flex items-center gap-4 md:w-48">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00538C] to-[#002B5E] flex flex-col items-center justify-center text-white">
            <span className="text-xs font-bold uppercase">{game.date.split(' ')[0]}</span>
            <span className="text-xl font-black">{game.date.split(' ')[1].replace(',', '')}</span>
          </div>
          <div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span className="font-semibold">{game.time}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
              <Tv className="w-4 h-4" />
              {game.broadcast}
            </div>
          </div>
        </div>

        {/* Matchup */}
        <div className="flex-1 flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${game.location === 'home' ? 'bg-[#00538C]' : 'bg-gray-400'}`}>
              {game.location === 'home' ? 'DAL' : 'OPP'}
            </div>
            <span className="text-gray-400 font-bold">VS</span>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${game.location === 'away' ? 'bg-[#00538C]' : 'bg-gray-400'}`}>
              {game.location === 'away' ? 'DAL' : 'OPP'}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#002B5E]">{game.opponent}</h3>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <MapPin className="w-4 h-4" />
              {game.arena}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {game.ticketsAvailable ? (
            <button className="flex items-center gap-2 px-4 py-2 bg-[#00538C] text-white rounded-full text-sm font-semibold hover:bg-[#002B5E] transition-colors">
              <Ticket className="w-4 h-4" />
              Tickets
            </button>
          ) : (
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-500 rounded-full text-sm font-semibold cursor-not-allowed">
              <Bell className="w-4 h-4" />
              Notify
            </button>
          )}
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#00538C]/10 hover:text-[#00538C] transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Home/Away Badge */}
      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase ${game.location === 'home' ? 'bg-[#00538C]/10 text-[#00538C]' : 'bg-gray-100 text-gray-500'}`}>
        {game.location}
      </div>
    </div>
  );
}

export function Schedule() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section id="schedule" ref={sectionRef} className="py-20 md:py-32 bg-gradient-to-b from-[#002B5E] to-[#001a3d]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold uppercase tracking-wider mb-4">
            2024-2025 Season
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
            UPCOMING <span className="text-[#B8C4CA]">GAMES</span>
          </h2>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
            Don't miss a single game! Check out the Mavericks' upcoming matchups
          </p>
        </div>

        {/* Games List */}
        <div className="space-y-4">
          {upcomingGames.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>

        {/* Calendar CTA */}
        <div
          className={`mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="https://www.nba.com/mavericks/schedule"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 bg-white text-[#002B5E] rounded-full font-bold hover:bg-[#B8C4CA] transition-colors duration-300"
          >
            <Calendar className="w-5 h-5" />
            Full Schedule
          </a>
          <a
            href="https://www.nba.com/mavericks/tickets"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-full font-bold hover:bg-white/10 transition-colors duration-300"
          >
            <Ticket className="w-5 h-5" />
            Buy Tickets
          </a>
        </div>

        {/* Season Stats Preview */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { label: 'Home Games', value: '41' },
            { label: 'Away Games', value: '41' },
            { label: 'Current Record', value: '28-22' },
            { label: 'Win Streak', value: 'W3' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
              <div className="text-2xl md:text-3xl font-black text-white">{stat.value}</div>
              <div className="text-sm text-white/50 uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
