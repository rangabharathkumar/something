import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { mockExperience, mockEducation, mockAchievements } from '../data/mock';
import { 
  Briefcase, 
  GraduationCap, 
  Trophy, 
  Calendar, 
  MapPin, 
  Users,
  ExternalLink,
  Award,
  BookOpen
} from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-32 w-80 h-80 bg-gradient-to-r from-blue-500/8 to-purple-500/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-20 w-64 h-64 bg-gradient-to-r from-green-500/8 to-blue-500/8 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light text-white mb-4">Experience & Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My academic journey and professional experiences that shaped my expertise in technology and leadership
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Work Experience */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-light text-white mb-8 flex items-center">
              <Briefcase className="h-8 w-8 text-blue-400 mr-3" />
              Professional Experience
            </h3>
            
            <div className="space-y-6">
              {mockExperience.map((exp, index) => (
                <Card key={exp.id} className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-white text-xl mb-2">{exp.position}</CardTitle>
                        <div className="flex items-center text-blue-400 mb-2">
                          <h4 className="text-lg font-semibold">{exp.company}</h4>
                          {exp.companyUrl && (
                            <a 
                              href={exp.companyUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="ml-2 text-gray-400 hover:text-white transition-colors"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {exp.duration}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {exp.location}
                          </div>
                          <Badge variant="outline" className="border-blue-500/30 text-blue-400">
                            {exp.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-gray-300 mb-6">{exp.description}</p>
                    
                    <div className="space-y-6">
                      <div>
                        <h5 className="text-white font-semibold mb-3">Key Responsibilities</h5>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((resp, respIndex) => (
                            <li key={respIndex} className="text-gray-300 text-sm flex items-start">
                              <span className="text-blue-400 mr-2 mt-1">•</span>
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="text-white font-semibold mb-3 flex items-center">
                          <Trophy className="h-4 w-4 mr-2 text-yellow-400" />
                          Key Achievements
                        </h5>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="text-gray-300 text-sm flex items-start">
                              <span className="text-yellow-400 mr-2 mt-1">★</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="text-white font-semibold mb-3">Skills Developed</h5>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="outline" className="border-gray-600 text-gray-300">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Education & Achievements Sidebar */}
          <div className="space-y-8">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-light text-white mb-6 flex items-center">
                <GraduationCap className="h-6 w-6 text-green-400 mr-3" />
                Education
              </h3>
              
              <div className="space-y-4">
                {mockEducation.map((edu, index) => (
                  <Card key={edu.id} className="bg-gray-800/30 border-gray-700">
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <h4 className="text-white font-semibold text-sm">{edu.degree}</h4>
                        <p className="text-gray-300 text-xs">{edu.institution}</p>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-400">{edu.duration}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${edu.status === 'Current' ? 'border-green-500/30 text-green-400' : 'border-gray-600 text-gray-400'}`}
                          >
                            {edu.status}
                          </Badge>
                        </div>
                        {edu.cgpa && (
                          <div className="text-blue-400 text-xs font-medium">
                            CGPA: {edu.cgpa}
                          </div>
                        )}
                        {edu.percentage && (
                          <div className="text-blue-400 text-xs font-medium">
                            {edu.percentage}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Key Achievements */}
            <div>
              <h3 className="text-2xl font-light text-white mb-6 flex items-center">
                <Award className="h-6 w-6 text-yellow-400 mr-3" />
                Achievements
              </h3>
              
              <div className="space-y-4">
                {mockAchievements.slice(0, 4).map((achievement, index) => (
                  <Card key={achievement.id} className="bg-gray-800/30 border-gray-700">
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <h4 className="text-white font-semibold text-sm">{achievement.title}</h4>
                        <p className="text-gray-300 text-xs">{achievement.description}</p>
                        <div className="flex justify-between items-center">
                          <Badge variant="outline" className="border-yellow-500/30 text-yellow-400 text-xs">
                            {achievement.category}
                          </Badge>
                          <span className="text-gray-400 text-xs">{achievement.date}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Club Activities */}
            <div>
              <h3 className="text-2xl font-light text-white mb-6 flex items-center">
                <Users className="h-6 w-6 text-purple-400 mr-3" />
                Activities
              </h3>
              
              <div className="space-y-3">
                <Card className="bg-gray-800/30 border-gray-700">
                  <CardContent className="p-4">
                    <h4 className="text-white font-semibold text-sm mb-1">Cyber Warriors Club VIT-B</h4>
                    <p className="text-gray-400 text-xs">Core Member • Nov 2022 - 2023</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-800/30 border-gray-700">
                  <CardContent className="p-4">
                    <h4 className="text-white font-semibold text-sm mb-1">Mozilla Firefox Club VIT-B</h4>
                    <p className="text-gray-400 text-xs">Core Member • Apr 2024 - Ongoing</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/30 border-gray-700">
                  <CardContent className="p-4">
                    <h4 className="text-white font-semibold text-sm mb-1">Graphics Design</h4>
                    <p className="text-gray-400 text-xs">School Pamphlets, Posters, Logo & Package Designs</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Summary */}
        <div className="text-center">
          <h3 className="text-3xl font-light text-white mb-8">Academic Timeline</h3>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-gray-400">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">2020</div>
              <div className="text-sm">Class X Completed</div>
            </div>
            <div className="hidden md:block text-gray-600">→</div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">2022</div>
              <div className="text-sm">Class XII Completed</div>
            </div>
            <div className="hidden md:block text-gray-600">→</div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">2022-Present</div>
              <div className="text-sm">MTech CSE (Cybersecurity)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;