import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Star, Trophy, TrendingUp, Calendar, MapPin, Ticket, Mail, Send, CheckCircle, Heart } from 'lucide-react';

// Player data with images from your GitHub repo
const players = [
  {
    id: 1,
    name: 'Luka Dončić',
    number: '77',
    position: 'Guard',
    ppg: 34.5,
    rpg: 8.8,
    apg: 9.6,
    image: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/luka-doncic.png',
    featured: true,
  },
  {
    id: 2,
    name: 'Kyrie Irving',
    number: '11',
    position: 'Guard',
    ppg: 25.7,
    rpg: 5.0,
    apg: 5.3,
    image: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/kyrie-irving.png',
    featured: true,
  },
  {
    id: 3,
    name: 'Dereck Lively II',
    number: '2',
    position: 'Center',
    ppg: 9.0,
    rpg: 7.8,
    apg: 1.3,
    image: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/dereck-lively.png',
  },
  {
    id: 4,
    name: 'Josh Green',
    number: '8',
    position: 'Forward',
    ppg: 8.8,
    rpg: 3.2,
    apg: 2.4,
    image: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/josh-green.png',
  },
  {
    id: 5,
    name: 'Tim Hardaway Jr.',
    number: '10',
    position: 'Guard',
    ppg: 16.4,
    rpg: 3.5,
    apg: 1.8,
    image: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/hardaway-jr.png',
  },
  {
    id: 6,
    name: 'Dwight Powell',
    number: '7',
    position: 'Center',
    ppg: 4.5,
    rpg: 3.8,
    apg: 0.8,
    image: 'https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/glann-powell.png',
  },
];

const stats = [
  { icon: Trophy, value: '28', label: 'Wins', suffix: '' },
  { icon: TrendingUp, value: '56.7', label: 'Win %', suffix: '%' },
  { icon: Star, value: '118.5', label: 'PPG', suffix: '' },
  { icon: Calendar, value: '37.2', label: '3-PT %', suffix: '%' },
  { icon: MapPin, value: '3rd', label: 'West Rank', suffix: '' },
  { icon: Ticket, value: '2011', label: 'Championship', suffix: '' },
];

const games = [
  { date: 'Mar 5', time: '7:30 PM', opponent: 'Indiana Pacers', home: true },
  { date: 'Mar 7', time: '8:00 PM', opponent: 'Chicago Bulls', home: false },
  { date: 'Mar 9', time: '6:00 PM', opponent: 'Miami Heat', home: true },
  { date: 'Mar 11', time: '7:00 PM', opponent: 'Detroit Pistons', home: true },
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => { setSubscribed(false); setEmail(''); }, 3000);
    }
  };

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2">
            <img src="https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/mavs-logo.png" alt="Mavs" className={`w-10 h-10 object-contain transition-all ${isScrolled ? '' : 'brightness-0 invert'}`} />
            <span className={`font-black text-lg ${isScrolled ? 'text-[#002B5E]' : 'text-white'}`}>MAVS</span>
          </a>
          
          <div className="hidden md:flex items-center gap-1">
            {['Stats', 'Players', 'Schedule'].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${isScrolled ? 'text-gray-600 hover:text-[#00538C] hover:bg-[#00538C]/10' : 'text-white/80 hover:text-white hover:bg-white/10'}`}>
                {item}
              </button>
            ))}
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className={`w-5 h-5 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
          <div className="absolute right-0 top-0 w-80 h-full bg-white p-6 pt-20" onClick={(e) => e.stopPropagation()}>
            {['Stats', 'Players', 'Schedule'].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="w-full text-left px-4 py-3 rounded-xl text-gray-800 font-semibold hover:bg-[#00538C]/10 hover:text-[#00538C]">
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative h-screen bg-gradient-to-br from-[#00538C] via-[#002B5E] to-black flex items-center justify-center">
        <div className="text-center px-4">
          <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-8 rounded-full bg-white/10 backdrop-blur border-2 border-white/30 flex items-center justify-center">
            <svg className="w-12 h-12 md:w-16 md:h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4">DALLAS<br/>MAVERICKS</h1>
          <p className="text-xl md:text-2xl text-[#B8C4CA] font-light tracking-widest uppercase mb-8">Mavs Fan For Life</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollTo('players')} className="px-8 py-4 bg-white text-[#00538C] font-bold rounded-full hover:bg-[#B8C4CA] transition-all">Meet The Team</button>
            <button onClick={() => scrollTo('schedule')} className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all">View Schedule</button>
          </div>
        </div>
        <button onClick={() => scrollTo('stats')} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce"><ChevronDown className="w-10 h-10" /></button>
      </section>

      {/* Stats */}
      <section id="stats" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold uppercase mb-4">2024-2025 Season</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#002B5E]">TEAM <span className="text-[#00538C]">STATS</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00538C] to-[#002B5E] flex items-center justify-center">
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-black text-[#002B5E]">{stat.value}<span className="text-[#00538C]">{stat.suffix}</span></div>
                <div className="text-sm text-gray-500 uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Players */}
      <section id="players" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold uppercase mb-4">Roster</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#002B5E]">MEET THE <span className="text-[#00538C]">SQUAD</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {players.map((player) => (
              <div key={player.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200">
                  <img src={player.image} alt={player.name} className="w-full h-full object-contain" />
                  {player.featured && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full">
                      <Star className="w-3 h-3 text-white fill-white" />
                      <span className="text-xs font-bold text-white">STAR</span>
                    </div>
                  )}
                  <div className="absolute bottom-2 left-2 text-5xl font-black text-white/30">#{player.number}</div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-[#002B5E]">{player.name}</h3>
                    <span className="px-3 py-1 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold">{player.position}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t">
                    <div className="text-center"><div className="text-xl font-black text-[#002B5E]">{player.ppg}</div><div className="text-xs text-gray-400">PPG</div></div>
                    <div className="text-center"><div className="text-xl font-black text-[#002B5E]">{player.rpg}</div><div className="text-xs text-gray-400">RPG</div></div>
                    <div className="text-center"><div className="text-xl font-black text-[#002B5E]">{player.apg}</div><div className="text-xs text-gray-400">APG</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="py-20 bg-gradient-to-b from-[#002B5E] to-[#001a3d]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-semibold uppercase mb-4">2024-2025 Season</span>
            <h2 className="text-4xl md:text-5xl font-black text-white">UPCOMING <span className="text-[#B8C4CA]">GAMES</span></h2>
          </div>
          <div className="space-y-4">
            {games.map((game, i) => (
              <div key={i} className="bg-white rounded-xl p-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00538C] to-[#002B5E] flex flex-col items-center justify-center text-white shrink-0">
                  <span className="text-xs font-bold">{game.date.split(' ')[0]}</span>
                  <span className="text-xl font-black">{game.date.split(' ')[1]}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-gray-600 text-sm"><Calendar className="w-4 h-4" />{game.time}</div>
                  <h3 className="text-lg font-bold text-[#002B5E]">{game.opponent}</h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${game.home ? 'bg-[#00538C]/10 text-[#00538C]' : 'bg-gray-100 text-gray-500'}`}>{game.home ? 'HOME' : 'AWAY'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-[#00538C] via-[#002B5E] to-[#001a3d]">
        <div className="max-w-xl mx-auto px-4 text-center">
          <Mail className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">JOIN THE <span className="text-[#B8C4CA]">MAVS NATION</span></h2>
          <p className="text-white/70 mb-8">Subscribe for game updates, highlights, and exclusive content</p>
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-full text-gray-800" required />
              <button type="submit" className="px-6 py-3 bg-[#F4D03F] text-[#002B5E] font-bold rounded-full hover:bg-[#f7dc6f] flex items-center justify-center gap-2"><Send className="w-4 h-4" />Subscribe</button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-2 px-6 py-3 bg-white/20 rounded-full text-white"><CheckCircle className="w-5 h-5 text-[#F4D03F]" />Welcome to Mavs Nation!</div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src="https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/mavs-logo.png" alt="Mavs" className="w-12 h-12 object-contain" />
              <div><h3 className="text-xl font-black">DALLAS</h3><p className="text-sm text-[#B8C4CA] -mt-1">MAVERICKS</p></div>
            </div>
            <p className="text-gray-500 text-sm">Made with <Heart className="w-4 h-4 inline text-red-500 fill-red-500" /> by a Kyrie Irving Fan</p>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Dallas Mavericks Fan Site. Not affiliated with the NBA or Dallas Mavericks.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
