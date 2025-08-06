import { Github, Linkedin, Sparkles, ArrowDown, Heart, Star } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="hero" className="pt-16 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Cute decorative elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute top-20 left-1/2 transform -translate-x-1/2"
          >
            <Sparkles className="text-purple-400 w-8 h-8 animate-spin-slow" />
          </motion.div>

          {/* Floating cute emojis */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-32 right-1/4 text-2xl animate-float"
          >
            ✨
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="absolute top-40 left-1/4 text-xl animate-bounce-cute"
          >
            💖
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 relative"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 tracking-tight hover:animate-wobble cursor-default">
              <span className="text-gradient-rainbow animate-pulse-soft">Mehak</span>{' '}
              <span className="text-gray-700">Kanoria</span>
            </h1>
            <div className="relative group">
              <p className="text-xl md:text-3xl text-gray-600 mb-8 font-medium group-hover:text-gradient-rainbow transition-all duration-500">
                Frontend Developer | Final-Year B.Tech CSE Student
              </p>
              <div className="absolute -top-2 -right-4 md:-right-8">
                <div className="w-4 h-4 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full animate-heart-beat opacity-60" />
              </div>
              <div className="absolute -bottom-2 -left-4 md:-left-8">
                <Star className="w-5 h-5 text-yellow-400 animate-spin-slow opacity-70" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-12"
          >
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed font-light hover:text-gradient transition-all duration-500 cursor-default">
              Passionate about creating beautiful, functional web experiences that delight users. 
              Currently pursuing B.Tech in Computer Science at SRM University while building 
              innovative digital solutions. 
              <Heart className="inline w-5 h-5 text-pink-500 mx-2 animate-heart-beat" />
            </p>
            
            {/* Feature highlights with cute animations */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12">
              {[
                { text: 'UI/UX Enthusiast', emoji: '🎨', delay: 0.5 },
                { text: 'Problem Solver', emoji: '🧩', delay: 0.6 },
                { text: 'Team Player', emoji: '🤝', delay: 0.7 }
              ].map((skill, index) => (
                <motion.div
                  key={skill.text}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: skill.delay }}
                  className="bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-gray-700 border border-purple-200/50 shadow-sm hover:shadow-md transition-all duration-300 hover:animate-bounce-cute group cursor-default"
                >
                  <span className="mr-2 group-hover:animate-wiggle inline-block">{skill.emoji}</span>
                  <span className="group-hover:text-gradient">{skill.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="lg"
                className="border-purple-300 hover:border-purple-500 hover:text-purple-600 hover:bg-purple-50 rounded-2xl transition-all duration-300 backdrop-blur-sm bg-white/70 group hover:animate-bounce-cute"
                onClick={() => window.open('https://github.com/MEH2708', '_blank')}
              >
                <Github className="mr-2 group-hover:animate-spin-slow" size={20} />
                <span className="group-hover:text-gradient">GitHub</span>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-purple-300 hover:border-purple-500 hover:text-purple-600 hover:bg-purple-50 rounded-2xl transition-all duration-300 backdrop-blur-sm bg-white/70 group hover:animate-bounce-cute"
                onClick={() => window.open('https://www.linkedin.com/in/mehak-kanoria-0a704027b/', '_blank')}
              >
                <Linkedin className="mr-2 group-hover:animate-heart-beat" size={20} />
                <span className="group-hover:text-gradient">LinkedIn</span>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col items-center"
          >
            <p className="text-sm text-gray-500 mb-4 font-light hover:text-gradient cursor-default">
              Scroll to explore my work 
              <Sparkles className="inline w-4 h-4 ml-2 animate-spin-slow text-purple-400" />
            </p>
            <div className="animate-bounce group cursor-pointer" onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <div className="w-6 h-10 border-2 border-purple-300 rounded-full flex items-start justify-center p-2 group-hover:border-pink-400 transition-colors duration-300 group-hover:animate-wiggle">
                <ArrowDown className="w-3 h-3 text-purple-400 animate-bounce-cute group-hover:text-pink-500" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}