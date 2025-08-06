import { useState, useEffect, useRef } from 'react';
import { GraduationCap, BookOpen, Code } from 'lucide-react';
import { Card } from './ui/card';
import { motion } from 'motion/react';

export function About() {
  const useInView = (threshold = 0.1) => {
    const [isInView, setIsInView] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsInView(true);
          }
        },
        { threshold }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }, [threshold]);

    return [ref, isInView];
  };

  const [ref, isInView] = useInView();

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Hello! I'm Mehak Kanoria</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I'm a final-year B.Tech Computer Science Engineering student at SRM University with a passion for frontend development and creating intuitive user interfaces. My journey in technology has been driven by curiosity and a desire to build solutions that make a difference.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Currently, I'm expanding my expertise through Java Full Stack training at QSpiders, where I'm diving deep into advanced Java concepts and full-stack development principles. I believe in continuous learning and staying updated with the latest technologies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              When I'm not coding, you'll find me exploring new web technologies, working on personal projects, or contributing to open-source initiatives. I'm always excited to take on new challenges and collaborate on innovative projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <Card className="p-6 border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <GraduationCap className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Education</h4>
                  <p className="text-gray-600">B.Tech Computer Science Engineering</p>
                  <p className="text-sm text-gray-500">SRM University • Final Year</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-green-500 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <BookOpen className="text-green-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Current Learning</h4>
                  <p className="text-gray-600">Java Full Stack Development</p>
                  <p className="text-sm text-gray-500">QSpiders Training Institute</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <Code className="text-purple-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Specialization</h4>
                  <p className="text-gray-600">Frontend Development & UI Design</p>
                  <p className="text-sm text-gray-500">Web Technologies Enthusiast</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}