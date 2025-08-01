import React from 'react';
import { mockContactInfo } from '../data/mock';
import { 
  Github, 
  Linkedin, 
  ExternalLink, 
  Mail, 
  Heart, 
  Code, 
  Instagram 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      url: mockContactInfo.github,
      icon: <Github className="h-5 w-5" />
    },
    {
      name: 'LinkedIn',
      url: mockContactInfo.linkedin,
      icon: <Linkedin className="h-5 w-5" />
    },
    {
      name: 'LeetCode',
      url: mockContactInfo.leetcode,
      icon: <ExternalLink className="h-5 w-5" />
    },
    {
      name: 'Instagram',
      url: mockContactInfo.instagram,
      icon: <Instagram className="h-5 w-5" />
    }
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Coding Activity', href: '#coding-activity' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleScrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-950 border-t border-gray-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mr-3">
                <Code className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Ranga Bharath Kumar</h3>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Full-Stack Developer | Cybersecurity Enthusiast | AI Innovator
            </p>
            <p className="text-gray-500 text-sm mb-6 max-w-md">
              Passionate about creating secure, innovative solutions that bridge the gap between 
              cutting-edge technology and real-world applications.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <a 
                href={`mailto:${mockContactInfo.email}`} 
                className="flex items-center text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Mail className="h-4 w-4 mr-2" />
                {mockContactInfo.email}
              </a>
              <p className="text-gray-500">📍 {mockContactInfo.location}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleScrollToSection(link.href)}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="space-y-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  {social.icon}
                  <span className="ml-2">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Summary */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="text-center mb-6">
            <h4 className="text-white font-semibold mb-3">Tech Stack</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Python', 'Java', 'JavaScript', 'React.js', 'Node.js', 
                'Blockchain', 'Machine Learning', 'Cybersecurity', 'MongoDB', 'FastAPI'
              ].map((tech, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-gray-800/50 text-gray-300 rounded-full text-xs border border-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-500 text-sm mb-4 md:mb-0">
            © {currentYear} Ranga Bharath Kumar. All rights reserved.
          </div>
          
          <div className="flex items-center text-gray-500 text-sm">
            <span>Built with</span>
            <Heart className="h-4 w-4 mx-1 text-red-500" fill="currentColor" />
            <span>using React.js & Tailwind CSS</span>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
            <span className="text-green-400 text-sm">Available for new opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;