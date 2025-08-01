import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Trophy, 
  Target, 
  Calendar, 
  TrendingUp, 
  Code2, 
  Star,
  ExternalLink,
  Award
} from 'lucide-react';

const CodingActivity = () => {
  // Mock data for LeetCode stats - will be replaced with real API data
  const mockStats = {
    totalSolved: 156,
    easySolved: 89,
    mediumSolved: 52,
    hardSolved: 15,
    streak: 12,
    ranking: 45287,
    acceptanceRate: 67.8,
    submissions: 324
  };

  const platforms = [
    {
      name: "LeetCode",
      username: "rangabharathkumar1",
      url: "https://leetcode.com/u/rangabharathkumar1/",
      totalProblems: mockStats.totalSolved,
      streak: mockStats.streak,
      rank: mockStats.ranking,
      badge: "Active Solver"
    },
    {
      name: "HackerRank",
      username: "rangabharathkum1",
      url: "https://www.hackerrank.com/profile/rangabharathkum1",
      totalProblems: 87,
      streak: 8,
      rank: null,
      badge: "Problem Solver"
    },
    {
      name: "GitHub",
      username: "rangabharathkumar",
      url: "https://github.com/rangabharathkumar",
      totalProblems: null,
      streak: null,
      rank: null,
      badge: "Open Source"
    }
  ];

  const recentAchievements = [
    {
      title: "12-Day Streak",
      description: "Consistent daily problem solving",
      icon: <Calendar className="h-5 w-5" />,
      date: "Current"
    },
    {
      title: "150+ Problems Solved",
      description: "Milestone achievement on LeetCode",
      icon: <Trophy className="h-5 w-5" />,
      date: "This Month"
    },
    {
      title: "Medium Level Mastery",
      description: "50+ medium difficulty problems solved",
      icon: <Target className="h-5 w-5" />,
      date: "Recent"
    },
    {
      title: "Algorithm Specialist",
      description: "Strong performance in array and string problems",
      icon: <Award className="h-5 w-5" />,
      date: "Ongoing"
    }
  ];

  const skillDistribution = [
    { category: "Arrays & Strings", solved: 45, total: 60, percentage: 75 },
    { category: "Dynamic Programming", solved: 18, total: 30, percentage: 60 },
    { category: "Trees & Graphs", solved: 28, total: 40, percentage: 70 },
    { category: "Hash Tables", solved: 22, total: 25, percentage: 88 },
    { category: "Two Pointers", solved: 15, total: 20, percentage: 75 },
    { category: "Binary Search", solved: 12, total: 18, percentage: 67 }
  ];

  return (
    <section id="coding-activity" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-32 right-32 w-72 h-72 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light text-white mb-4">Coding Activity</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Track my competitive programming journey and problem-solving achievements across various platforms
          </p>
        </div>

        {/* Platform Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {platforms.map((platform, index) => (
            <Card key={index} className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between text-white">
                  <div className="flex items-center">
                    <Code2 className="h-6 w-6 text-green-400 mr-3" />
                    {platform.name}
                  </div>
                  <a 
                    href={platform.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Username:</span>
                    <span className="text-gray-300 font-mono text-sm">{platform.username}</span>
                  </div>
                  
                  {platform.totalProblems && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Problems Solved:</span>
                      <span className="text-green-400 font-bold">{platform.totalProblems}</span>
                    </div>
                  )}
                  
                  {platform.streak && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Current Streak:</span>
                      <span className="text-blue-400 font-bold">{platform.streak} days</span>
                    </div>
                  )}
                  
                  {platform.rank && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Global Rank:</span>
                      <span className="text-purple-400 font-bold">#{platform.rank.toLocaleString()}</span>
                    </div>
                  )}
                  
                  <Badge variant="outline" className="w-full justify-center border-gray-600 text-gray-300">
                    {platform.badge}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* LeetCode Detailed Stats */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Problem Distribution */}
          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <TrendingUp className="h-6 w-6 text-green-400 mr-3" />
                Problem Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-green-500/10 rounded-lg">
                  <span className="text-gray-300">Easy</span>
                  <span className="text-green-400 font-bold">{mockStats.easySolved}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-yellow-500/10 rounded-lg">
                  <span className="text-gray-300">Medium</span>
                  <span className="text-yellow-400 font-bold">{mockStats.mediumSolved}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-500/10 rounded-lg">
                  <span className="text-gray-300">Hard</span>
                  <span className="text-red-400 font-bold">{mockStats.hardSolved}</span>
                </div>
                <div className="pt-4 border-t border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Acceptance Rate:</span>
                    <span className="text-blue-400 font-bold">{mockStats.acceptanceRate}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Achievements */}
          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Star className="h-6 w-6 text-yellow-400 mr-3" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAchievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-900/50 rounded-lg">
                    <div className="text-blue-400 mt-1">
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{achievement.title}</h4>
                      <p className="text-gray-400 text-sm">{achievement.description}</p>
                      <p className="text-gray-500 text-xs mt-1">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skill Distribution */}
        <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Target className="h-6 w-6 text-purple-400 mr-3" />
              Problem Categories Mastery
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {skillDistribution.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{skill.category}</span>
                    <span className="text-gray-400">{skill.solved}/{skill.total}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500">{skill.percentage}% Complete</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CodingActivity;