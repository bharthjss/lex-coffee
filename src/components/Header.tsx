import { useState } from 'react';
import { ShoppingBag, Heart, User, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Easter-Sale', path: '/shop' },
    { label: 'Bundles', path: '/shop' },
    { label: 'Maschinen', path: '/maschinen', dropdown: true },
    { label: 'Mühlen', path: '/shop', dropdown: true },
    { label: 'Bohnen & Pads', path: '/bohnen', dropdown: true },
    { label: 'Zubehör', path: '/shop', dropdown: true },
    { label: 'Barista', path: '/shop' },
    { label: 'Service', path: '/shop' },
    { label: 'Blog', path: '/shop' },
  ];

  return (
    <header className="w-full bg-[#FAFAFA] sticky top-0 z-50 shadow-sm font-['Josefin_Sans']">
      {/* Top Banner */}
      <div className="bg-[#80c2af]/80 py-2 text-center text-xs md:text-sm text-[#211815] tracking-wider">
        Free shipping for orders over €100!
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-4 md:pt-8 pb-3 md:pb-4">
        {/* Main Header Row */}
        <div className="flex items-center justify-between md:justify-center relative mb-4 md:mb-6">
          {/* Mobile: Hamburger button */}
          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="md:hidden text-[#2B201F] p-1"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={26} strokeWidth={2} /> : <Menu size={26} strokeWidth={2} />}
          </button>

          {/* Center: Logo & Tagline */}
          <div className="flex flex-col items-center">
            <Link to="/" className="flex flex-col items-center">
              <img
                src="/images/ec-logo.png"
                alt="Espresso Club"
                className="h-10 md:h-16 object-contain"
              />
            </Link>
            <p className="hidden md:block text-center text-[#211815] font-medium text-sm leading-relaxed mt-3 tracking-wide">
              Kaffee-Bohnen & edle Maschinen
              <br />
              für wahre Liebhaber
            </p>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center space-x-4 md:space-x-6 text-[#2B201F] md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2">
            <div className="relative cursor-pointer hover:text-[#80c2af] transition-colors">
              <ShoppingBag size={20} className="md:hidden" strokeWidth={1.8} />
              <ShoppingBag size={24} className="hidden md:block" strokeWidth={1.8} />
              <span className="absolute -top-2 -right-2 bg-[#D14A47] text-white text-[10px] w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold leading-none">
                0
              </span>
            </div>
            <Heart size={20} strokeWidth={1.8} className="cursor-pointer hover:text-[#80c2af] transition-colors md:hidden" />
            <Heart size={24} strokeWidth={1.8} className="cursor-pointer hover:text-[#80c2af] transition-colors hidden md:block" />
            <User size={20} strokeWidth={1.8} className="cursor-pointer hover:text-[#80c2af] transition-colors md:hidden" />
            <User size={24} strokeWidth={1.8} className="cursor-pointer hover:text-[#80c2af] transition-colors hidden md:block" />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-center space-x-8 pb-3 border-t border-gray-100 pt-3">
          {navItems.map((item) => {
            const isActive =
              (item.label === 'Home' && location.pathname === '/') ||
              (item.label !== 'Home' && location.pathname === item.path);

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center text-[15px] font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#80c2af]'
                    : 'text-[#211815] hover:text-[#80c2af]'
                }`}
              >
                {item.label}
                {item.dropdown && (
                  <ChevronDown size={14} className="ml-1" strokeWidth={2.5} />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Navigation Panel */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="bg-[#FAFAFA] border-t border-gray-200 px-6 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              (item.label === 'Home' && location.pathname === '/') ||
              (item.label !== 'Home' && location.pathname === item.path);

            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-3 px-2 text-[15px] font-semibold tracking-wide border-b border-gray-100 transition-colors ${
                  isActive
                    ? 'text-[#80c2af]'
                    : 'text-[#211815] hover:text-[#80c2af]'
                }`}
              >
                <span>{item.label}</span>
                {item.dropdown && (
                  <ChevronDown size={14} strokeWidth={2.5} />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
