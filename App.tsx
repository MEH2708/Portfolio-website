import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { BackToTop } from './components/BackToTop';
import { FloatingIcons } from './components/FloatingIcons';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 relative overflow-hidden">
      {/* Soft gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-white/40 via-purple-50/30 to-pink-50/40 pointer-events-none" />
      
      {/* Floating background shapes with cute animations */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 rounded-full blur-2xl animate-bounce-cute" />
        <div className="absolute bottom-20 left-1/4 w-32 h-32 bg-gradient-to-br from-pink-200/40 to-rose-200/40 rounded-full blur-xl animate-wiggle" />
        <div className="absolute bottom-40 right-1/3 w-40 h-40 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-2xl animate-float-slow" />
        
        {/* Cute floating hearts */}
        <div className="absolute top-1/3 left-1/2 w-4 h-4 bg-pink-300/60 rounded-full animate-heart-float" style={{ clipPath: 'polygon(50% 15%, 85% 0%, 100% 35%, 50% 100%, 0% 35%, 15% 0%)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-purple-300/60 rounded-full animate-heart-float-delayed" style={{ clipPath: 'polygon(50% 15%, 85% 0%, 100% 35%, 50% 100%, 0% 35%, 15% 0%)' }} />
      </div>

      <Navigation activeSection={activeSection} />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Contact />
      </main>
      
      <FloatingIcons />
      <BackToTop />
    </div>
  );
}