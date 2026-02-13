import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Stats', href: '#stats' },
  { label: 'Players', href: '#players' },
  { label: 'History', href: '#history' },
  { label: 'News', href: '#highlights' },
  { label: 'Schedule', href: '#schedule' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3"
            >
              <img
                src="https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/mavs-logo.png"
                alt="Dallas Mavericks"
                className={`w-10 h-10 object-contain transition-all ${
                  isScrolled ? 'brightness-100' : 'brightness-0 invert'
                }`}
              />
              <span
                className={`font-black text-lg transition-colors ${
                  isScrolled ? 'text-[#002B5E]' : 'text-white'
                }`}
              >
                MAVS
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    isScrolled
                      ? 'text-gray-600 hover:text-[#00538C] hover:bg-[#00538C]/10'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a
                href="https://www.nba.com/mavericks/tickets"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  isScrolled
                    ? 'bg-[#00538C] text-white hover:bg-[#002B5E]'
                    : 'bg-white text-[#00538C] hover:bg-[#B8C4CA]'
                }`}
              >
                Get Tickets
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                isScrolled ? 'bg-gray-100' : 'bg-white/20 backdrop-blur-md'
              }`}
            >
              {isMobileMenuOpen ? (
                <X className={`w-5 h-5 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              ) : (
                <Menu className={`w-5 h-5 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 w-80 max-w-full h-full bg-white shadow-2xl transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="w-full text-left px-4 py-3 rounded-xl text-gray-800 font-semibold hover:bg-[#00538C]/10 hover:text-[#00538C] transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <a
                href="https://www.nba.com/mavericks/tickets"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full px-5 py-3 bg-[#00538C] text-white rounded-xl font-bold hover:bg-[#002B5E] transition-colors"
              >
                Get Tickets
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
