import { useState, useEffect } from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <Button
            onClick={scrollToTop}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full w-16 h-16 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 group relative overflow-hidden animate-bounce-cute hover:animate-wiggle"
          >
            {/* Animated background sparkle */}
            <div className="absolute inset-0 rounded-full bg-gradient-rainbow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Main icon */}
            <ArrowUp size={24} className="relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:animate-bounce-cute" />
            
            {/* Cute decorative elements */}
            <Sparkles 
              size={12} 
              className="absolute top-1 right-1 text-white/60 animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
            />
            
            <Heart 
              size={10} 
              className="absolute bottom-1 left-1 text-white/50 animate-heart-beat opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
            />
            
            {/* Floating hearts on hover */}
            {isHovered && (
              <>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -top-2 -left-2 text-pink-400 animate-heart-float"
                >
                  💖
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -top-3 -right-3 text-purple-400 animate-float"
                >
                  ✨
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -bottom-2 -right-2 text-yellow-400 animate-bounce-cute"
                >
                  🌟
                </motion.div>
              </>
            )}
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}