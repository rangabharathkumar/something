import React from 'react';
import { Button } from './ui/button';
import { ArrowDown, Download, Github, Linkedin, ExternalLink } from 'lucide-react';

const Hero = () => {
  const handleDownloadResume = () => {
    // Mock functionality for now
    console.log('Download resume clicked');
  };

  const handleViewWork = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
      {/* 3D Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-48 h-48 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-lg animate-bounce"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-1/4 right-1/4 w-16 h-16 border border-blue-500/30 rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-1/4 left-1/3 w-12 h-12 border border-green-500/30 rotate-12 animate-pulse"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Profile Image */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-gray-600/50 shadow-2xl">
              <img 
                src="https://customer-assets.emergentagent.com/job_f4c5e7e4-ed56-497b-88e1-1e2716514593/artifacts/w8ar82z9_profile%20pic.jpg" 
                alt="Ranga Bharath Kumar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 border border-blue-500/30 rounded-full animate-spin-slow"></div>
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-6xl lg:text-8xl font-light text-white mb-4 tracking-tight">
          Ranga Bharath
          <span className="block text-5xl lg:text-7xl text-gray-300 mt-2">Kumar</span>
        </h1>
        
        <p className="text-xl lg:text-2xl text-gray-400 mb-2 font-light">
          Full-Stack Developer | Cybersecurity Enthusiast | AI Innovator
        </p>
        
        <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
          MTech CSE Student specializing in Cybersecurity, passionate about blockchain technology and machine learning applications
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            onClick={handleViewWork}
            size="lg"
            className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-medium transition-all duration-300 transform hover:scale-105"
          >
            View My Work
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
          
          <Button 
            onClick={handleDownloadResume}
            variant="outline"
            size="lg"
            className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white px-8 py-3 text-lg font-medium transition-all duration-300"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Resume
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6">
          <a 
            href="https://github.com/rangabharathkumar" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
          >
            <Github className="h-8 w-8" />
          </a>
          <a 
            href="https://www.linkedin.com/in/ranga-bharath-kumar-aab97a250" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
          >
            <Linkedin className="h-8 w-8" />
          </a>
          <a 
            href="https://leetcode.com/u/rangabharathkumar1/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
          >
            <ExternalLink className="h-8 w-8" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;