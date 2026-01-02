
import React, { useState, useEffect } from 'react';
import { Menu, X, Camera, Newspaper, Settings, ShoppingBag, Users, History, HelpCircle, Globe, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onProgramClick?: () => void;
  onViewChange?: (view: 'home' | 'gallery' | 'blog' | 'dashboard' | 'shop' | 'members' | 'timeline' | 'faq') => void;
  currentView?: string;
  currentLang: string;
  onLangChange: (lang: 'fr' | 'en' | 'pl') => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onProgramClick, 
  onViewChange, 
  currentView, 
  currentLang, 
  onLangChange,
  isDarkMode,
  toggleDarkMode
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const labels: any = {
    fr: { home: 'Accueil', history: 'Histoire', staff: 'Membres', shop: 'Boutique', faq: 'FAQ', blog: 'Blog', gallery: 'Galerie', admin: 'Admin' },
    en: { home: 'Home', history: 'History', staff: 'Members', shop: 'Shop', faq: 'FAQ', blog: 'Blog', gallery: 'Gallery', admin: 'Admin' },
    pl: { home: 'Jaɓɓorgo', history: 'Tarik', staff: 'Yimɓe', shop: 'Yeeyirde', faq: 'FAQ', blog: 'Kabaaru', gallery: 'Nate', admin: 'Admin' }
  };

  const navLinks = [
    { name: labels[currentLang].home, href: '#home', view: 'home' },
    { name: labels[currentLang].history, href: '#timeline', view: 'timeline', icon: <History size={16} /> },
    { name: labels[currentLang].staff, href: '#members', view: 'members', icon: <Users size={16} /> },
    { name: labels[currentLang].shop, href: '#shop', view: 'shop', icon: <ShoppingBag size={16} /> },
    { name: labels[currentLang].faq, href: '#faq', view: 'faq', icon: <HelpCircle size={16} /> },
    { name: labels[currentLang].blog, href: '#blog', view: 'blog' },
    { name: labels[currentLang].gallery, href: '#gallery-full', view: 'gallery' },
    { name: labels[currentLang].admin, href: '#dashboard', view: 'dashboard', icon: <Settings size={16} /> },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: any) => {
    e.preventDefault();
    setIsOpen(false);
    if (onViewChange) onViewChange(link.view as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 bg-fibeg-yellow dark:bg-fibeg-dark border-b-4 border-black shadow-md transition-all duration-300 ${isScrolled ? 'py-1' : 'py-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-300 ${isScrolled ? 'h-14' : 'h-20'}`}>
          <div
            className="flex-shrink-0 flex items-center gap-2 group cursor-pointer"
            onClick={() => { if (onViewChange) onViewChange('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <div className={`rounded-full border-2 border-black overflow-hidden bg-fibeg-orange flex items-center justify-center transition-all duration-300 ${isScrolled ? 'w-8 h-8' : 'w-10 h-10 group-hover:rotate-12'}`}>
              <img
                src="https://raw.githubusercontent.com/TIADRA432/FIBEG/refs/heads/main/mascotedim.png"
                alt="Logo FIBEG"
                className="w-full h-full object-cover"
              />
            </div>
            <span className={`font-comic-header tracking-wide uppercase transition-all duration-300 dark:text-white ${isScrolled ? 'text-xl' : 'text-2xl md:text-3xl'}`}>
              FIBEG 2025
            </span>
          </div>
          
          <div className="hidden lg:flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`font-comic-body font-bold rounded-md hover:text-white hover:bg-black dark:hover:bg-fibeg-yellow dark:hover:text-black transition-all border-2 border-transparent hover:border-white dark:text-gray-300 flex items-center gap-1 ${currentView === link.view && link.view !== 'home' ? 'text-fibeg-red underline decoration-wavy' : ''} ${isScrolled ? 'text-sm px-2 py-1' : 'text-base px-3 py-2'}`}
                >
                  {link.icon}
                  {link.name}
                </a>
              ))}
            </div>

            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-md border-2 border-black bg-white dark:bg-fibeg-yellow shadow-comic hover:scale-110 transition-transform flex items-center justify-center"
            >
              {isDarkMode ? <Sun size={18} className="text-black" /> : <Moon size={18} className="text-black" />}
            </button>

            {/* Language Switcher */}
            <div className="ml-2 flex items-center gap-1 bg-black p-1 rounded-md border-2 border-black shadow-comic">
               {(['fr', 'en', 'pl'] as const).map(l => (
                 <button 
                  key={l} 
                  onClick={() => onLangChange(l)}
                  className={`px-3 py-1 text-xs font-comic-header tracking-tighter uppercase transition-all ${currentLang === l ? 'bg-fibeg-yellow text-black' : 'text-white hover:text-fibeg-yellow'}`}
                 >
                   {l}
                 </button>
               ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2 lg:hidden">
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-md border-2 border-black bg-white dark:bg-fibeg-yellow shadow-comic"
            >
              {isDarkMode ? <Sun size={16} className="text-black" /> : <Moon size={16} className="text-black" />}
            </button>

            {/* Language Switcher - Mobile */}
            <div className="flex gap-1 bg-black p-1 rounded-md border-2 border-black">
              {(['fr', 'en', 'pl'] as const).map(l => (
                <button 
                  key={l} 
                  onClick={() => onLangChange(l)} 
                  className={`px-2 py-1 text-[10px] font-comic-header uppercase transition-colors ${currentLang === l ? 'bg-fibeg-yellow text-black' : 'text-white'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-black dark:text-white hover:bg-black hover:text-white border-2 border-black shadow-comic"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-fibeg-dark border-b-4 border-black animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="text-black dark:text-white hover:bg-fibeg-orange hover:text-white block px-3 py-2 rounded-md text-xl font-comic-header border-b-2 border-dashed border-gray-200 dark:border-gray-700"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
