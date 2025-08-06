import { Code, Palette, Sparkles, Heart, Star, Zap, Coffee, Music, Camera } from 'lucide-react';

export function FloatingIcons() {
  const icons = [
    { Icon: Code, position: 'top-1/4 left-[10%]', delay: '0s', size: 20, animation: 'animate-bounce-cute' },
    { Icon: Palette, position: 'top-1/3 right-[15%]', delay: '1s', size: 24, animation: 'animate-wiggle' },
    { Icon: Sparkles, position: 'top-2/3 left-[20%]', delay: '2s', size: 18, animation: 'animate-spin-slow' },
    { Icon: Heart, position: 'bottom-1/4 right-[10%]', delay: '0.5s', size: 22, animation: 'animate-heart-beat' },
    { Icon: Star, position: 'top-1/2 left-[5%]', delay: '1.5s', size: 16, animation: 'animate-float' },
    { Icon: Zap, position: 'bottom-1/3 right-[25%]', delay: '2.5s', size: 20, animation: 'animate-wobble' },
    { Icon: Coffee, position: 'top-3/4 left-[15%]', delay: '3s', size: 18, animation: 'animate-bounce-cute' },
    { Icon: Music, position: 'top-1/5 right-[30%]', delay: '1.2s', size: 19, animation: 'animate-float-slow' },
    { Icon: Camera, position: 'bottom-1/5 left-[30%]', delay: '2.8s', size: 17, animation: 'animate-wiggle' },
  ];

  const cuteEmojis = [
    { emoji: '🌸', position: 'top-1/6 left-[25%]', delay: '0.8s' },
    { emoji: '🦋', position: 'top-2/5 right-[20%]', delay: '1.3s' },
    { emoji: '🌟', position: 'bottom-2/5 left-[35%]', delay: '1.8s' },
    { emoji: '🎀', position: 'top-3/5 right-[35%]', delay: '2.3s' },
    { emoji: '🌈', position: 'bottom-1/6 right-[15%]', delay: '2.8s' },
    { emoji: '💫', position: 'top-4/5 left-[40%]', delay: '3.3s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Lucide Icons */}
      {icons.map(({ Icon, position, delay, size, animation }, index) => (
        <div
          key={index}
          className={`absolute ${position} opacity-20 text-purple-400 hover:opacity-40 transition-opacity duration-300`}
          style={{
            animationDelay: delay,
          }}
        >
          <Icon 
            size={size} 
            className={`${animation} transform hover:scale-110 transition-transform duration-300`} 
          />
        </div>
      ))}
      
      {/* Cute Emoji Elements */}
      {cuteEmojis.map(({ emoji, position, delay }, index) => (
        <div
          key={`emoji-${index}`}
          className={`absolute ${position} text-2xl opacity-60 animate-float hover:opacity-80 transition-opacity duration-300 hover:animate-bounce-cute cursor-pointer`}
          style={{
            animationDelay: delay,
          }}
        >
          {emoji}
        </div>
      ))}
      
      {/* Additional decorative dots with cute animations */}
      <div className="absolute top-10 right-1/4 w-2 h-2 bg-pink-300 rounded-full animate-heart-beat opacity-60" 
           style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-1/2 left-1/3 w-1 h-1 bg-purple-300 rounded-full animate-bounce-cute opacity-50" 
           style={{ animationDelay: '1.2s' }} />
      <div className="absolute top-3/4 right-1/2 w-3 h-3 bg-indigo-300 rounded-full animate-wiggle opacity-40" 
           style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-pink-400 rounded-full animate-float opacity-50" 
           style={{ animationDelay: '1.7s' }} />
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-yellow-300 rounded-full animate-spin-slow opacity-60" 
           style={{ animationDelay: '2.5s' }} />
           
      {/* Cute trailing sparkles */}
      <div className="absolute top-1/4 left-1/2 opacity-30">
        <div className="flex space-x-1">
          <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0s' }} />
          <div className="w-1 h-1 bg-pink-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.2s' }} />
          <div className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse-soft" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );
}