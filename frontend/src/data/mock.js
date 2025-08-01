// Mock data for the portfolio - will be replaced with backend API calls

export const mockProjects = [
  {
    id: 1,
    title: "Blockchain-based Secure Data Sharing Platform",
    description: "Implemented a decentralized system leveraging blockchain technology to ensure immutable and auditable data transactions, enhancing security and trust in data sharing.",
    technologies: ["React.js", "HTML", "CSS", "JavaScript", "Blockchain", "MetaMask", "Solidity"],
    duration: "Jan 2024 - May 2024",
    role: "Project Lead, Frontend Developer, Blockchain Integration",
    teamSize: 5,
    status: "Completed",
    features: [
      "Decentralized data storage with blockchain immutability",
      "Smart contract integration for automated transactions",
      "MetaMask wallet integration for secure authentication",
      "Real-time transaction tracking and audit trails",
      "User-friendly interface for non-technical users"
    ],
    achievements: [
      "Achieved Top 5 selection in VIT Bhopal project expo",
      "Successfully implemented end-to-end blockchain integration",
      "Led a team of 5 members to project completion"
    ],
    githubUrl: "https://github.com/rangabharathkumar/blockchain-data-sharing",
    liveUrl: null,
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Health Oracle - AI-Driven Health Assistant",
    description: "Developing a 'Health Oracle,' an AI-driven mobile application that analyzes data from wearable devices to predict potential diseases and provide personalized health assistance.",
    technologies: ["Kotlin", "Machine Learning (ML) Models", "AI for Personalized Experiences", "FastAPI"],
    duration: "July 2024 - Ongoing",
    role: "Project Lead, Machine Learning Model Developer",
    teamSize: 8,
    status: "In Development",
    features: [
      "Wearable device data integration and analysis",
      "AI-powered disease prediction algorithms",
      "Personalized health recommendations",
      "Real-time health monitoring dashboard",
      "Emergency alert system for critical health indicators"
    ],
    achievements: [
      "Successfully integrated multiple ML models for health prediction",
      "Achieved 85% accuracy in preliminary disease prediction tests",
      "Currently leading a team of 8 members"
    ],
    githubUrl: "https://github.com/rangabharathkumar/health-oracle",
    liveUrl: null,
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Cybersecurity Awareness Platform",
    description: "A comprehensive web platform designed to educate users about cybersecurity best practices, featuring interactive modules and real-world scenario simulations.",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT Authentication"],
    duration: "Sep 2023 - Dec 2023",
    role: "Full-Stack Developer",
    teamSize: 3,
    status: "Completed",
    features: [
      "Interactive cybersecurity learning modules",
      "Real-world phishing simulation exercises",
      "Progress tracking and certification system",
      "Community forum for security discussions",
      "Mobile-responsive design for accessibility"
    ],
    achievements: [
      "Implemented comprehensive user authentication system",
      "Created engaging interactive content for cybersecurity education",
      "Designed responsive UI/UX for optimal user experience"
    ],
    githubUrl: "https://github.com/rangabharathkumar/cybersecurity-platform",
    liveUrl: "https://cybersecurity-awareness.demo.com",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Smart Campus Navigation System",
    description: "An intelligent campus navigation mobile app using machine learning to provide optimal routes, real-time updates, and location-based services for students and visitors.",
    technologies: ["React Native", "Python", "Flask", "Google Maps API", "Machine Learning"],
    duration: "Mar 2023 - Jun 2023",
    role: "Mobile App Developer, ML Integration",
    teamSize: 4,
    status: "Completed",
    features: [
      "AI-powered route optimization",
      "Real-time location tracking and updates",
      "Campus event and facility information",
      "Offline map functionality",
      "Integration with university database systems"
    ],
    achievements: [
      "Reduced average navigation time by 30%",
      "Successfully deployed to 500+ beta users",
      "Received positive feedback from university administration"
    ],
    githubUrl: "https://github.com/rangabharathkumar/smart-campus-nav",
    liveUrl: null,
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=500&h=300&fit=crop"
  }
];

export const mockExperience = [
  {
    id: 1,
    company: "Code Sprint",
    position: "Campus Lead",
    duration: "March 2023 - May 2023",
    type: "Internship",
    location: "VIT Bhopal University",
    description: "Led campus-wide coding initiatives and organized competitive programming events to foster technical skills among students.",
    responsibilities: [
      "Organized and conducted weekly coding competitions for 200+ students",
      "Mentored junior students in competitive programming and problem-solving techniques",
      "Coordinated with industry professionals for guest lectures and workshops",
      "Managed event logistics and technical infrastructure for coding competitions",
      "Developed and maintained the campus coding community platform"
    ],
    achievements: [
      "Successfully increased student participation in coding competitions by 150%",
      "Organized 12 coding events with average participation of 180 students",
      "Established partnerships with 5 tech companies for internship opportunities",
      "Created comprehensive coding curriculum for beginners"
    ],
    skills: ["Leadership", "Event Management", "Community Building", "Technical Mentoring", "Project Coordination"],
    companyUrl: "https://codesprint.com"
  }
];

export const mockEducation = [
  {
    id: 1,
    degree: "Integrated MTech (CSE) - Cybersecurity",
    institution: "VIT Bhopal University, Bhopal",
    duration: "October 2022 - Ongoing",
    cgpa: "8.66/10",
    status: "Current",
    coursework: [
      "Advanced Cybersecurity Principles",
      "Blockchain Technology and Applications",
      "Machine Learning and AI",
      "Network Security and Cryptography",
      "Data Structures and Algorithms",
      "Database Management Systems",
      "Software Engineering",
      "Computer Networks"
    ],
    projects: [
      "Blockchain-based Secure Data Sharing Platform",
      "Health Oracle - AI-Driven Health Assistant"
    ],
    activities: [
      "Core Member - Cyber Warriors Club VIT-B",
      "Core Member - Mozilla Firefox Club VIT-B",
      "Active participant in hackathons and coding competitions"
    ]
  },
  {
    id: 2,
    degree: "Class XII",
    institution: "Sri Chaitanya Kalasala, RK Puram",
    duration: "March 2022",
    percentage: "86.0%",
    status: "Completed",
    stream: "Science (PCM with Computer Science)"
  },
  {
    id: 3,
    degree: "Class X",
    institution: "Sri Chaitanya School, Badangpet",
    duration: "March 2020",
    percentage: "10/10 GPA",
    status: "Completed"
  }
];

export const mockAchievements = [
  {
    id: 1,
    title: "Second Place - VIT Bhopal University Model Making Competition",
    category: "Academic Competition",
    date: "2023",
    description: "Achieved second place in the Model Making Competition organized on the occasion of National Mathematics Day, 2023.",
    impact: "Recognized for innovative problem-solving and technical excellence"
  },
  {
    id: 2,
    title: "Top 5 Selection - Blockchain Project Expo",
    category: "Project Competition",
    date: "August 3, 2024",
    description: "Achieved Top 5 selection for the project 'Blockchain-Based Secure Data Sharing Platform' in a project expo conducted by VIT Bhopal.",
    impact: "Project recognized for technical innovation and real-world applicability"
  },
  {
    id: 3,
    title: "State Level Sports Achievement",
    category: "Sports",
    date: "2019",
    description: "Represented Sri Chaitanya School, Badangpet at Running and Tennikoit state level tournament.",
    impact: "Demonstrated excellence in sports alongside academic pursuits"
  },
  {
    id: 4,
    title: "Campus Lead - Code Sprint",
    category: "Leadership",
    date: "March 2023 - May 2023",
    description: "Successfully led campus-wide coding initiatives and organized competitive programming events.",
    impact: "Increased student participation in coding competitions by 150%"
  }
];

export const mockContactInfo = {
  name: "Ranga Bharath Kumar",
  email: "rangabharathkumar1@gmail.com",
  phone: "+91 6304300048",
  location: "Bhopal, India",
  linkedin: "https://www.linkedin.com/in/ranga-bharath-kumar-aab97a250",
  github: "https://github.com/rangabharathkumar",
  leetcode: "https://leetcode.com/u/rangabharathkumar1/",
  hackerrank: "https://www.hackerrank.com/profile/rangabharathkum1",
  instagram: "https://www.instagram.com/bharath_kumar_ranga/"
};

export const mockLeetCodeStats = {
  username: "rangabharathkumar1",
  totalSolved: 156,
  easySolved: 89,
  mediumSolved: 52,
  hardSolved: 15,
  acceptanceRate: 67.8,
  ranking: 45287,
  contributionPoints: 1024,
  streak: 12,
  submissions: 324,
  lastActivityDate: "2024-12-15"
};

// Additional mock data for testimonials (if needed)
export const mockTestimonials = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    position: "Professor, Computer Science",
    company: "VIT Bhopal University",
    content: "Ranga has consistently demonstrated exceptional technical skills and leadership qualities. His blockchain project showcased innovative thinking and practical implementation skills.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Priya Sharma",
    position: "Team Member",
    company: "Health Oracle Project",
    content: "Working with Ranga on the Health Oracle project was an incredible experience. His ability to integrate complex ML models and lead the team effectively is remarkable.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
  }
];