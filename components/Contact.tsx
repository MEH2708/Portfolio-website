import { useState, useEffect, useRef } from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Send, Heart } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }
    
    // Simulate form submission
    toast.success('Message sent successfully! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail className="text-purple-500" size={24} />,
      title: "Email",
      info: "mehakkanoria@gmail.com",
      action: () => window.open('mailto:mehakkanoria@gmail.com')
    },
    {
      icon: <MapPin className="text-pink-500" size={24} />,
      title: "Location",
      info: "New Delhi, India",
      action: null
    },
    {
      icon: <Phone className="text-indigo-500" size={24} />,
      title: "Status",
      info: "Available for opportunities",
      action: null
    }
  ];

  const socialLinks = [
    {
      icon: <Github size={24} />,
      name: "GitHub",
      url: "https://github.com/MEH2708",
      color: "hover:bg-gray-900 hover:text-white"
    },
    {
      icon: <Linkedin size={24} />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mehak-kanoria-0a704027b/",
      color: "hover:bg-blue-600 hover:text-white"
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white/50 to-purple-50/30 relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-2xl" />
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-br from-indigo-200/20 to-purple-200/20 rounded-full blur-xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd like to work together!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 shadow-xl rounded-3xl bg-white/80 backdrop-blur-sm border border-purple-200/50">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-gray-700">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="mt-2 rounded-xl border-purple-200 focus:border-purple-400 focus:ring-purple-400 bg-white/70"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-gray-700">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="mt-2 rounded-xl border-purple-200 focus:border-purple-400 focus:ring-purple-400 bg-white/70"
                  />
                </div>
                
                <div>
                  <Label htmlFor="message" className="text-gray-700">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    className="mt-2 rounded-xl border-purple-200 focus:border-purple-400 focus:ring-purple-400 bg-white/70"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl py-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  size="lg"
                >
                  <Send className="mr-2" size={20} />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <Card 
                    key={item.title}
                    className={`p-6 hover:shadow-lg transition-all duration-300 rounded-2xl bg-white/60 backdrop-blur-sm border border-purple-200/50 hover:border-purple-300 hover:scale-105 ${item.action ? 'cursor-pointer' : ''}`}
                    onClick={item.action || undefined}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-3 rounded-xl shadow-sm">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{item.title}</h4>
                        <p className="text-gray-600">{item.info}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Connect With Me</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <Button
                    key={social.name}
                    variant="outline"
                    size="lg"
                    onClick={() => window.open(social.url, '_blank')}
                    className={`flex-1 ${social.color} transition-all duration-300 rounded-2xl border-purple-300 hover:border-purple-500 bg-white/70 backdrop-blur-sm hover:scale-105`}
                  >
                    {social.icon}
                    <span className="ml-2">{social.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <Card className="p-6 bg-gradient-to-br from-purple-50/80 to-pink-50/80 border-purple-200 rounded-2xl backdrop-blur-sm">
              <div className="flex items-start space-x-3">
                <Heart className="text-pink-500 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Let's Work Together!</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    I'm currently looking for new opportunities in frontend development and web technologies. 
                    Whether it's an internship, a project collaboration, or just a chat about technology, I'd love to hear from you!
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center mt-16 pt-8 border-t border-purple-200/50"
      >
        <p className="text-gray-600">
          © 2024 Mehak Kanoria. Built with passion and React. <Heart className="inline w-4 h-4 text-pink-500 mx-1" />
        </p>
      </motion.div>
    </section>
  );
}