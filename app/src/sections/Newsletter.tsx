import { useEffect, useRef, useState } from 'react';
import { Mail, Send, CheckCircle, Bell, Gift, Star } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const benefits = [
    { icon: <Bell className="w-5 h-5" />, text: 'Game reminders & alerts' },
    { icon: <Gift className="w-5 h-5" />, text: 'Exclusive merchandise discounts' },
    { icon: <Star className="w-5 h-5" />, text: 'Behind-the-scenes content' },
  ];

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-gradient-to-br from-[#00538C] via-[#002B5E] to-[#001a3d] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-md mb-8">
            <Mail className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            JOIN THE <span className="text-[#B8C4CA]">MAVS NATION</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-8">
            Subscribe to our newsletter and never miss a game, highlight, or exclusive offer
          </p>

          {/* Benefits */}
          <div
            className={`flex flex-wrap justify-center gap-4 mb-10 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/80"
              >
                {benefit.icon}
                <span className="text-sm">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={`max-w-lg mx-auto transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {!isSubmitted ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-12 pr-4 py-4 rounded-full bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#F4D03F] text-[#002B5E] rounded-full font-bold hover:bg-[#f7dc6f] transition-colors flex items-center justify-center gap-2"
                >
                  Subscribe
                  <Send className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3 px-8 py-4 bg-white/20 backdrop-blur-md rounded-full text-white">
                <CheckCircle className="w-6 h-6 text-[#F4D03F]" />
                <span className="font-semibold">Welcome to Mavs Nation! Check your inbox.</span>
              </div>
            )}
          </form>

          <p className="mt-6 text-white/50 text-sm">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
