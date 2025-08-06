import { useState, useEffect, useRef } from 'react';
import { Code, Database, Globe, Award, Star } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

export function Skills() {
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

  const technicalSkills = [
    { name: "HTML", level: 90, color: "bg-orange-500" },
    { name: "CSS", level: 85, color: "bg-blue-500" },
    { name: "JavaScript", level: 80, color: "bg-yellow-500" },
    { name: "Core Java", level: 75, color: "bg-red-500" },
    { name: "SQL", level: 70, color: "bg-green-500" },
    { name: "MySQL", level: 75, color: "bg-blue-600" },
  ];

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code className="text-blue-600" size={24} />,
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI/UX Design"],
      color: "border-blue-500"
    },
    {
      title: "Backend Development",
      icon: <Database className="text-green-600" size={24} />,
      skills: ["Core Java", "Advanced Java (Learning)", "SQL", "MySQL", "Database Design"],
      color: "border-green-500"
    },
    {
      title: "Web Technologies",
      icon: <Globe className="text-purple-600" size={24} />,
      skills: ["Web Development", "Cross-browser Compatibility", "Performance Optimization"],
      color: "border-purple-500"
    },
    {
      title: "Soft Skills",
      icon: <Award className="text-orange-600" size={24} />,
      skills: ["Problem Solving", "Team Collaboration", "Communication", "Time Management"],
      color: "border-orange-500"
    }
  ];

  const achievements = [
    "UI Design Enthusiast",
    "Problem Solver",
    "Quick Learner",
    "Team Player"
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Here's an overview of my technical skills and areas of expertise, built through academic learning and hands-on projects.
          </p>
        </motion.div>

        {/* Technical Skills Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Technical Proficiency</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {technicalSkills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">{skill.name}</span>
                  <span className="text-sm text-gray-500">{skill.level}%</span>
                </div>
                <Progress 
                  value={isInView ? skill.level : 0} 
                  className="h-3"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Skill Categories</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.1 * (index + 5) }}
              >
                <Card className={`p-6 h-full border-l-4 ${category.color} hover:shadow-lg transition-shadow duration-300`}>
                  <div className="flex items-center mb-4">
                    <div className="bg-white p-2 rounded-full shadow-sm mr-3">
                      {category.icon}
                    </div>
                    <h4 className="font-semibold text-gray-900">{category.title}</h4>
                  </div>
                  <div className="space-y-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="mr-2 mb-2 bg-gray-100 text-gray-700">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Achievements & Qualities</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: 0.7 + 0.1 * index }}
              >
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 text-sm hover:shadow-lg transition-shadow duration-300">
                  <Star size={14} className="mr-2" />
                  {achievement}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}