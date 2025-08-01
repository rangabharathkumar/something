import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Code, 
  Database, 
  Globe, 
  Shield, 
  Cpu, 
  Palette,
  Server,
  GitBranch
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="h-6 w-6" />,
      skills: [
        { name: "Python", level: 90 },
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "C++", level: 75 },
        { name: "SQL", level: 80 }
      ]
    },
    {
      title: "Web Development",
      icon: <Globe className="h-6 w-6" />,
      skills: [
        { name: "React.js", level: 85 },
        { name: "Node.js", level: 80 },
        { name: "HTML/CSS", level: 90 },
        { name: "FastAPI", level: 75 },
        { name: "REST APIs", level: 80 }
      ]
    },
    {
      title: "Database & Tools",
      icon: <Database className="h-6 w-6" />,
      skills: [
        { name: "MongoDB", level: 80 },
        { name: "MySQL", level: 75 },
        { name: "Git", level: 85 },
        { name: "Docker", level: 70 },
        { name: "Linux", level: 75 }
      ]
    },
    {
      title: "Cybersecurity",
      icon: <Shield className="h-6 w-6" />,
      skills: [
        { name: "Blockchain", level: 85 },
        { name: "Cryptography", level: 75 },
        { name: "Network Security", level: 70 },
        { name: "Ethical Hacking", level: 65 },
        { name: "Security Auditing", level: 70 }
      ]
    },
    {
      title: "Machine Learning",
      icon: <Cpu className="h-6 w-6" />,
      skills: [
        { name: "TensorFlow", level: 75 },
        { name: "Scikit-learn", level: 80 },
        { name: "Pandas", level: 85 },
        { name: "NumPy", level: 80 },
        { name: "Data Analysis", level: 75 }
      ]
    },
    {
      title: "Design & Creative",
      icon: <Palette className="h-6 w-6" />,
      skills: [
        { name: "UI/UX Design", level: 70 },
        { name: "Graphic Design", level: 80 },
        { name: "Photoshop", level: 75 },
        { name: "Figma", level: 70 },
        { name: "Logo Design", level: 75 }
      ]
    }
  ];

  const certifications = [
    "The Bits and Bytes Computer Networking (Coursera)",
    "Blockchain Development Fundamentals",
    "Cybersecurity Essentials",
    "Machine Learning Basics"
  ];

  return (
    <section id="skills" className="py-20 bg-black relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-r from-green-500/5 to-blue-500/5 rounded-full blur-2xl"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-800/10 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light text-white mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks I use to build secure, scalable solutions
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-300 transform hover:scale-105">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-white">
                  <span className="text-blue-400 mr-3">{category.icon}</span>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <div className="text-center">
          <h3 className="text-3xl font-light text-white mb-8">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="px-4 py-2 text-gray-300 border-gray-600 hover:border-blue-500 hover:text-blue-400 transition-colors duration-300"
              >
                {cert}
              </Badge>
            ))}
          </div>
        </div>

        {/* Tech Stack Icons */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-light text-white mb-8">Tech Stack</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-2 text-gray-400">
              <Server className="h-8 w-8" />
              <span>Backend</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Globe className="h-8 w-8" />
              <span>Frontend</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Database className="h-8 w-8" />
              <span>Database</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Shield className="h-8 w-8" />
              <span>Security</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <GitBranch className="h-8 w-8" />
              <span>DevOps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;