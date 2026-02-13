import { useEffect, useRef, useState } from 'react';
import { Play, ExternalLink, TrendingUp, Flame, Award, Calendar } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  featured?: boolean;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Luka's Historic 73-Point Game",
    excerpt: 'Luka Dončić delivered one of the greatest scoring performances in NBA history, dropping 73 points against the Atlanta Hawks.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=500&fit=crop',
    category: 'Record Breaking',
    date: 'Jan 26, 2024',
    featured: true,
  },
  {
    id: 2,
    title: 'Mavs Return to NBA Finals',
    excerpt: 'The Dallas Mavericks made an incredible playoff run to reach the 2024 NBA Finals, showcasing resilience and star power.',
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&h=500&fit=crop',
    category: 'Playoffs',
    date: 'May 30, 2024',
    featured: true,
  },
  {
    id: 3,
    title: 'Kyrie Irving Trade Impact',
    excerpt: 'Since joining the Mavericks, Kyrie Irving has formed a dynamic partnership with Luka Dončić.',
    image: 'https://images.unsplash.com/photo-1519861531473-920026393112?w=800&h=500&fit=crop',
    category: 'Trade',
    date: 'Feb 6, 2023',
  },
  {
    id: 4,
    title: 'Dereck Lively II Rookie Season',
    excerpt: 'The rookie center has made an immediate impact with his defensive presence and athleticism.',
    image: 'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=800&h=500&fit=crop',
    category: 'Rookie Watch',
    date: 'Dec 15, 2023',
  },
];

function NewsCard({ item, index, featured = false }: { item: NewsItem; index: number; featured?: boolean }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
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

  if (featured) {
    return (
      <div
        ref={cardRef}
        className={`group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
        style={{ transitionDelay: `${index * 100}ms` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Image */}
        <div className="relative h-96 md:h-[500px]">
          <img
            src={item.image}
            alt={item.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          {/* Play Button */}
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </button>
          </div>
          
          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-[#00538C] text-white rounded-full text-xs font-bold uppercase">
                {item.category}
              </span>
              <span className="flex items-center gap-1 text-white/70 text-sm">
                <Calendar className="w-4 h-4" />
                {item.date}
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-white/80 text-sm md:text-base max-w-xl">{item.excerpt}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-[#00538C] text-white rounded-full text-xs font-bold uppercase">
            {item.category}
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <Calendar className="w-4 h-4" />
          {item.date}
        </div>
        <h3 className="text-lg font-bold text-[#002B5E] mb-2 group-hover:text-[#00538C] transition-colors">
          {item.title}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2">{item.excerpt}</p>
        
        <button className="mt-4 flex items-center gap-2 text-[#00538C] font-semibold text-sm hover:gap-3 transition-all">
          Read More
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function Highlights() {
  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  return (
    <section id="highlights" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold uppercase tracking-wider mb-4">
            Latest Updates
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#002B5E] mb-4">
            NEWS & <span className="text-[#00538C]">HIGHLIGHTS</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Stay up to date with the latest news, highlights, and memorable moments from the Mavericks
          </p>
        </div>

        {/* Featured News Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {featuredNews.map((item, index) => (
            <NewsCard key={item.id} item={item} index={index} featured />
          ))}
        </div>

        {/* Regular News Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {regularNews.map((item, index) => (
            <NewsCard key={item.id} item={item} index={index + featuredNews.length} />
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <TrendingUp className="w-5 h-5" />, value: '2.5M+', label: 'Social Followers' },
            { icon: <Flame className="w-5 h-5" />, value: '15', label: 'Playoff Appearances' },
            { icon: <Award className="w-5 h-5" />, value: '3', label: 'Division Titles' },
            { icon: <Calendar className="w-5 h-5" />, value: '44', label: 'Seasons' },
          ].map((stat, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-[#00538C]/5 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#00538C]/10 flex items-center justify-center text-[#00538C]">
                {stat.icon}
              </div>
              <div>
                <div className="text-xl font-black text-[#002B5E]">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <a
            href="https://www.nba.com/mavericks/news"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#002B5E] text-white rounded-full font-bold hover:bg-[#00538C] transition-colors duration-300"
          >
            View All News
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
