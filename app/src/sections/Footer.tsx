import { Heart, ExternalLink, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

const footerLinks = {
  team: [
    { label: 'Roster', href: '#players' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Stats', href: '#stats' },
    { label: 'History', href: '#history' },
  ],
  resources: [
    { label: 'Tickets', href: 'https://www.nba.com/mavericks/tickets' },
    { label: 'Shop', href: 'https://shop.mavs.com' },
    { label: 'News', href: '#highlights' },
    { label: 'Gallery', href: '#' },
  ],
  community: [
    { label: 'Mavs Foundation', href: '#' },
    { label: 'Youth Programs', href: '#' },
    { label: 'Fan Events', href: '#' },
    { label: 'Volunteer', href: '#' },
  ],
};

const socialLinks = [
  { icon: <Twitter className="w-5 h-5" />, href: 'https://twitter.com/dallasmavs', label: 'Twitter' },
  { icon: <Instagram className="w-5 h-5" />, href: 'https://instagram.com/dallasmavs', label: 'Instagram' },
  { icon: <Facebook className="w-5 h-5" />, href: 'https://facebook.com/dallasmavs', label: 'Facebook' },
  { icon: <Youtube className="w-5 h-5" />, href: 'https://youtube.com/dallasmavs', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className="bg-[#000000] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="https://raw.githubusercontent.com/kidkicu/mavs-web/main/www/assets/images/mavs-logo.png"
                alt="Dallas Mavericks"
                className="w-14 h-14 object-contain"
              />
              <div>
                <h3 className="text-xl font-black">DALLAS</h3>
                <p className="text-sm text-[#B8C4CA] -mt-1">MAVERICKS</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              The official fan hub for the Dallas Mavericks. Stay connected with your favorite team, players, and the Mavs Nation community.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00538C] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#B8C4CA] mb-4">Team</h4>
            <ul className="space-y-3">
              {footerLinks.team.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#B8C4CA] mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    {link.href.startsWith('http') && <ExternalLink className="w-3 h-3" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#B8C4CA] mb-4">Community</h4>
            <ul className="space-y-3">
              {footerLinks.community.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              Made with <Heart className="w-4 h-4 inline text-red-500 fill-red-500" /> by a Kyrie Irving Fan
            </p>
            <p className="text-gray-600 text-xs text-center md:text-right">
              &copy; {new Date().getFullYear()} Dallas Mavericks Fan Site. Not affiliated with the NBA or Dallas Mavericks.
              <br />
              All team logos and trademarks are property of their respective owners.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
