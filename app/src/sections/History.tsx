import { useEffect, useRef, useState } from 'react';
import { Trophy, Calendar, Users, TrendingUp, Star, Award } from 'lucide-react';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  highlight?: boolean;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: '1980',
    title: 'Franchise Founded',
    description: 'The Dallas Mavericks joined the NBA as an expansion team, bringing professional basketball to Dallas.',
    icon: <Calendar className="w-5 h-5" />,
  },
  {
    year: '1998',
    title: 'Dirk Nowitzki Era Begins',
    description: 'The Mavericks acquired Dirk Nowitzki in a draft day trade, forever changing the franchise\'s destiny.',
    icon: <Star className="w-5 h-5" />,
    highlight: true,
  },
  {
    year: '2006',
    title: 'First NBA Finals',
    description: 'Led by Dirk Nowitzki, the Mavs reached their first NBA Finals but fell to the Miami Heat.',
    icon: <TrendingUp className="w-5 h-5" />,
  },
  {
    year: '2011',
    title: 'NBA Champions!',
    description: 'The Mavericks won their first NBA Championship, defeating the Miami Heat in a memorable Finals series.',
    icon: <Trophy className="w-5 h-5" />,
    highlight: true,
  },
  {
    year: '2018',
    title: 'Dirk Retires',
    description: 'Dirk Nowitzki retired after 21 seasons, leaving as the greatest player in franchise history.',
    icon: <Users className="w-5 h-5" />,
  },
  {
    year: '2018',
    title: 'Luka Dončić Arrives',
    description: 'The Mavericks drafted Luka Dončić, ushering in a new era of hope and excitement for the franchise.',
    icon: <Award className="w-5 h-5" />,
    highlight: true,
  },
  {
    year: '2023',
    title: 'Kyrie Irving Joins',
    description: 'The Mavericks acquired Kyrie Irving, forming a dynamic duo with Luka Dončić.',
    icon: <Star className="w-5 h-5" />,
  },
  {
    year: '2024',
    title: 'NBA Finals Return',
    description: 'The Mavericks returned to the NBA Finals, showcasing the incredible talent of their star players.',
    icon: <Trophy className="w-5 h-5" />,
    highlight: true,
  },
];

function TimelineItem({ event, index, isLeft }: { event: TimelineEvent; index: number; isLeft: boolean }) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={itemRef}
      className={`relative flex items-center gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-16 last:mb-0`}
    >
      {/* Content Card */}
      <div
        className={`flex-1 ${isLeft ? 'text-right pr-8' : 'text-left pl-8'} ${
          isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isLeft ? '-translate-x-12' : 'translate-x-12'}`
        } transition-all duration-700`}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        <div
          className={`inline-block p-6 rounded-2xl ${
            event.highlight
              ? 'bg-gradient-to-br from-[#00538C] to-[#002B5E] text-white shadow-xl'
              : 'bg-white text-gray-800 shadow-lg'
          }`}
        >
          <div className="flex items-center gap-3 mb-2 justify-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${event.highlight ? 'bg-white/20' : 'bg-[#00538C]/10'}`}>
              <div className={event.highlight ? 'text-white' : 'text-[#00538C]'}>{event.icon}</div>
            </div>
            <span className={`text-3xl font-black ${event.highlight ? 'text-white' : 'text-[#00538C]'}`}>
              {event.year}
            </span>
          </div>
          <h3 className={`text-xl font-bold mb-2 ${event.highlight ? 'text-white' : 'text-[#002B5E]'}`}>
            {event.title}
          </h3>
          <p className={`text-sm leading-relaxed ${event.highlight ? 'text-white/80' : 'text-gray-500'}`}>
            {event.description}
          </p>
        </div>
      </div>

      {/* Center Dot */}
      <div className="relative z-10">
        <div
          className={`w-6 h-6 rounded-full border-4 border-white shadow-lg ${
            event.highlight ? 'bg-[#F4D03F]' : 'bg-[#00538C]'
          }`}
        />
      </div>

      {/* Empty Space for Alignment */}
      <div className="flex-1" />
    </div>
  );
}

export function History() {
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
    <section id="history" ref={sectionRef} className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-[#002B5E]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 bg-[#00538C]/10 text-[#00538C] rounded-full text-sm font-semibold uppercase tracking-wider mb-4">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#002B5E] mb-4">
            MAVS <span className="text-[#00538C]">HISTORY</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            From our founding in 1980 to becoming NBA Champions, explore the journey of the Dallas Mavericks
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00538C] via-[#002B5E] to-[#00538C] -translate-x-1/2 rounded-full" />

          {/* Timeline Items */}
          <div className="relative py-8">
            {timelineEvents.map((event, index) => (
              <TimelineItem
                key={index}
                event={event}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>

        {/* Championship Banner */}
        <div
          className={`mt-20 text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-block p-8 rounded-3xl bg-gradient-to-r from-[#F4D03F] via-yellow-400 to-[#F4D03F] shadow-2xl">
            <Trophy className="w-16 h-16 text-[#002B5E] mx-auto mb-4" />
            <h3 className="text-3xl md:text-4xl font-black text-[#002B5E] mb-2">2011 NBA CHAMPIONS</h3>
            <p className="text-[#002B5E]/80 font-medium">Dirk Nowitzki • Jason Kidd • Jason Terry • Tyson Chandler</p>
          </div>
        </div>
      </div>
    </section>
  );
}
