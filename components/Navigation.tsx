import { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  activeSection: string;
}

export function Navigation({ activeSection }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home', emoji: '🏠' },
    { id: 'about', label: 'About', emoji: '✨' },
    { id: 'skills', label: 'Skills', emoji: '💫' },
    { id: 'contact', label: 'Contact', emoji: '💌' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-md border-b border-purple-200/30 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 group">
            <span className="text-xl font-bold text-gradient group-hover:animate-wobble cursor-default">
              Mehak Kanoria
            </span>
            <Heart className="inline-block w-4 h-4 text-pink-400 ml-2 animate-heart-beat" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 text-sm rounded-full transition-all duration-300 font-medium group hover:animate-bounce-cute ${
                    activeSection === item.id
                      ? 'text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg animate-pulse-soft'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50 hover:shadow-sm'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="mr-2 group-hover:animate-wiggle inline-block">{item.emoji}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-full hover:bg-purple-50 hover:animate-wiggle"
            >
              {isMenuOpen ? <X size={20} className="animate-spin-slow" /> : <Menu size={20} className="animate-bounce-cute" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-bounce-cute">
            <div className="px-2 pt-2 pb-3 space-y-2 bg-white/90 backdrop-blur-md border-t border-purple-200/30 rounded-b-2xl shadow-lg">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block px-4 py-3 text-base w-full text-left rounded-xl transition-all duration-300 font-medium hover:animate-wiggle ${
                    activeSection === item.id
                      ? 'text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-md'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="mr-3 animate-heart-beat inline-block">{item.emoji}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}