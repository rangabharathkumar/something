import React from 'react';
import { Card, CardContent } from './ui/card';
import { GraduationCap, Target, Code, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-32 right-20 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light text-white mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Story */}
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate cybersecurity enthusiast and full-stack developer currently pursuing my Integrated MTech in Computer Science Engineering with a specialization in Cybersecurity at VIT Bhopal University.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              My journey in technology spans across multiple domains - from building secure blockchain-based data sharing platforms to developing AI-driven health applications. I thrive on solving complex problems and creating innovative solutions that make a real impact.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              With expertise in Python, Java, and modern web technologies, I've led teams in developing cutting-edge projects and have been recognized for my contributions in various competitions and hackathons.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <span className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700">
                Problem Solver
              </span>
              <span className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700">
                Team Leader
              </span>
              <span className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700">
                Innovation Focused
              </span>
            </div>
          </div>

          {/* Right Side - Cards */}
          <div className="grid gap-6">
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <GraduationCap className="h-8 w-8 text-blue-400 mr-4" />
                  <h3 className="text-xl font-semibold text-white">Education</h3>
                </div>
                <p className="text-gray-300 mb-2">Integrated MTech (CSE) - Cybersecurity</p>
                <p className="text-gray-400 text-sm">VIT Bhopal University • CGPA: 8.66/10</p>
                <p className="text-gray-500 text-sm">October 2022 - Ongoing</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Shield className="h-8 w-8 text-green-400 mr-4" />
                  <h3 className="text-xl font-semibold text-white">Specialization</h3>
                </div>
                <p className="text-gray-300 mb-2">Cybersecurity & Blockchain</p>
                <p className="text-gray-400 text-sm">Focus on secure systems, data protection, and decentralized technologies</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-purple-400 mr-4" />
                  <h3 className="text-xl font-semibold text-white">Goal</h3>
                </div>
                <p className="text-gray-300 text-sm">
                  To leverage cutting-edge technology in creating secure, scalable solutions that protect digital assets and enhance user experiences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">2+</div>
              <div className="text-gray-400 text-sm">Years of Learning</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">10+</div>
              <div className="text-gray-400 text-sm">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">5+</div>
              <div className="text-gray-400 text-sm">Technologies Mastered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">3</div>
              <div className="text-gray-400 text-sm">Awards Won</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;