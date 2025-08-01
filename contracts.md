# Portfolio Website - Backend Implementation Contracts

## Overview
This document defines the API contracts and implementation plan for the full-stack portfolio website conversion from mock data to real backend integration.

## Required Integrations

### 1. LeetCode API Integration
**Endpoint**: `/api/leetcode/{username}`
**Purpose**: Real-time LeetCode stats with streak calendar
**Features**:
- Live problem-solving streak display
- Activity heatmap (GitHub contributions style)
- Daily automatic updates
- Real-time statistics (total solved, difficulty breakdown)
- Recent submissions feed

### 2. Contact Form Functionality
**Endpoint**: `/api/contact`
**Purpose**: Handle contact form submissions with email notifications
**Features**:
- Form validation
- Email notifications
- Storage in MongoDB
- Success/error handling

### 3. Resume Download
**Endpoint**: `/api/resume/download`
**Purpose**: Serve resume PDF file
**Features**:
- File serving
- Download tracking (optional)

## Data Transformation Plan

### Current Mock Data to Remove
1. **mockProjects** - Replace with resume-based project data only
2. **mockLeetCodeStats** - Replace with real LeetCode API calls
3. **mockTestimonials** - Remove completely (user didn't provide testimonials)
4. **mockExperience** - Clean up to match resume exactly
5. **mockEducation** - Keep as-is (matches resume)

### Resume-Only Data Structure
```javascript
// Projects from resume
const projects = [
  {
    id: 1,
    title: "Blockchain-based Secure Data Sharing Platform",
    duration: "Jan 2024 - May 2024",
    technologies: ["React.js", "HTML", "CSS", "JavaScript", "Blockchain", "MetaMask", "Solidity"],
    role: "Project Lead, Frontend Developer, Blockchain Integration",
    teamSize: 5,
    status: "Completed",
    description: "Implemented a decentralized system leveraging blockchain technology to ensure immutable and auditable data transactions, enhancing security and trust in data sharing.",
    achievements: ["Achieved Top 5 selection in VIT Bhopal project expo"]
  },
  {
    id: 2,
    title: "Health Oracle - AI-Driven Health Assistant", 
    duration: "July 2024 - Ongoing",
    technologies: ["Kotlin", "Machine Learning (ML) Models", "AI for Personalized Experiences", "FastAPI"],
    role: "Project Lead, Machine Learning model Developer",
    teamSize: 8,
    status: "In Development",
    description: "Developing a 'Health Oracle,' an AI-driven mobile application that analyzes data from wearable devices to predict potential diseases and provide personalized health assistance."
  }
];

// Experience from resume
const experience = [
  {
    company: "Code Sprint",
    position: "Campus Lead", 
    duration: "March 2023 - May 2023",
    type: "Internship",
    description: "Campus lead at Code Sprint"
  }
];
```

## Frontend Updates Required

### 1. Hero Section Changes
- Move profile picture down from current centered position
- Improve alignment and spacing
- Keep social links but align properly

### 2. Skills Section Modifications  
- Remove percentage indicators completely
- Keep skills short and concise
- Organize by categories but without progress bars
- Use simple badge/chip display

### 3. Coding Activity Integration
- Replace mock LeetCode data with real API calls
- Implement streak calendar/heatmap display
- Show real-time daily updates
- Display current streak prominently

### 4. 3D Background Enhancements
- Add more pronounced 3D elements
- Implement floating geometric shapes
- Enhanced particle effects
- Subtle animations and rotations

### 5. Certificate Display
- Create blank hover popups for certificates
- Placeholder for future certificate additions
- Hover animation effects
- Modal/tooltip display

## Backend API Endpoints to Implement

### LeetCode Integration
```python
@app.get("/api/leetcode/{username}")
async def get_leetcode_data(username: str) -> LeetCodeData

@app.get("/api/leetcode/{username}/streak")  
async def get_current_streak(username: str) -> StreakData

@app.get("/api/leetcode/{username}/heatmap")
async def get_activity_heatmap(username: str, year: int) -> List[ActivityDay]
```

### Contact Form
```python
@app.post("/api/contact")
async def submit_contact_form(contact_data: ContactForm) -> ContactResponse
```

### Resume Download
```python
@app.get("/api/resume/download")
async def download_resume() -> FileResponse
```

## Environment Variables Required
```
LEETCODE_SESSION=<session_cookie>
CSRF_TOKEN=<csrf_token>
EMAIL_HOST=<smtp_host>
EMAIL_PORT=<smtp_port>
EMAIL_USERNAME=<email_username>
EMAIL_PASSWORD=<email_password>
```

## Database Schema (MongoDB)

### Contact Submissions
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  message: String,
  submittedAt: Date,
  ipAddress: String (optional),
  status: String (pending/responded)
}
```

### LeetCode Cache
```javascript
{
  _id: ObjectId,
  username: String,
  data: {
    profile: Object,
    recentSubmissions: Array,
    activityHeatmap: Array,
    streak: Number
  },
  lastUpdated: Date,
  expiresAt: Date
}
```

## Implementation Priority
1. **Backend Setup** - LeetCode API integration and basic endpoints
2. **Frontend Data Cleanup** - Remove mock data, use only resume data
3. **UI Improvements** - Hero alignment, skills simplification, 3D backgrounds
4. **LeetCode Integration** - Real-time streak and heatmap display
5. **Contact Form** - Functional form with email notifications
6. **Certificate Placeholders** - Hover displays for future certificates
7. **Testing & Optimization** - Performance and reliability testing

## Success Criteria
- ✅ Real LeetCode streak data updates daily automatically
- ✅ All mock data removed, only resume data used
- ✅ Enhanced 3D backgrounds with better visual effects
- ✅ Functional contact form with email notifications
- ✅ Certificate hover placeholders ready for future use
- ✅ Skills section clean without percentages
- ✅ Profile picture properly aligned in hero section
- ✅ Resume download functionality working