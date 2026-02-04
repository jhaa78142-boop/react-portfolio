import React, { useState, useEffect } from 'react';
import { 
  Github, Linkedin, Mail, Code, Database, Brain, ExternalLink, 
  ChevronDown, Award, Phone, Instagram, FileText, Download,
  Eye, Zap, Target, TrendingUp, Users, Activity
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

  const skills = [
    { name: 'Python', level: 90, icon: '🐍', category: 'ML/AI' },
    { name: 'Machine Learning', level: 88, icon: '🤖', category: 'ML/AI' },
    { name: 'Deep Learning', level: 85, icon: '🧠', category: 'ML/AI' },
    { name: 'Computer Vision', level: 87, icon: '👁️', category: 'ML/AI' },
    { name: 'Data Science', level: 90, icon: '📊', category: 'Data' },
    { name: 'SQL/Databases', level: 82, icon: '🗄️', category: 'Data' },
    { name: 'React', level: 85, icon: '⚛️', category: 'Frontend' },
    { name: 'Node.js', level: 80, icon: '🟢', category: 'Backend' },
    { name: 'TensorFlow', level: 83, icon: '🔥', category: 'ML/AI' },
    { name: 'OpenCV', level: 88, icon: '📷', category: 'CV' },
    { name: 'Pandas/NumPy', level: 90, icon: '🐼', category: 'Data' },
    { name: 'FastAPI/Flask', level: 82, icon: '⚡', category: 'Backend' },
  ];

  const projects = [
    {
      title: 'Student Management System',
      description: 'Full-stack system with role-based access for managing students, courses, attendance, and fees. Built with CRUD operations, dashboard KPIs, and CSV/PDF export functionality.',
      tags: ['React', 'Node.js', 'MySQL', 'JWT Auth', 'REST API'],
      icon: Users,
      color: 'from-cyan-500 to-blue-600',
      highlights: ['Role-based Login (Admin/Teacher/Student)', 'Attendance & Fees Tracking', 'Real-time Dashboard', 'Export Reports'],
      github: '#',
      live: '#'
    },
    {
      title: 'Student Result Management',
      description: 'Automated result processing system with grade calculation, SGPA/CGPA computation, and PDF mark sheet generation. Reduces calculation errors by implementing validation rules.',
      tags: ['Python', 'Django', 'PostgreSQL', 'ReportLab', 'PDF'],
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-600',
      highlights: ['Auto Grade Calculation', 'PDF Mark Sheets', 'Teacher Portal', 'Result Analytics'],
      github: '#',
      live: '#'
    },
    {
      title: 'AI Object Detector (Image & Video)',
      description: 'Deep learning pipeline for object detection in images and videos using YOLOv8. Produces annotated outputs with confidence scores and bounding boxes for real-time inference.',
      tags: ['PyTorch', 'YOLOv8', 'OpenCV', 'Computer Vision', 'AI'],
      icon: Eye,
      color: 'from-orange-500 to-red-600',
      highlights: ['Real-time Detection', 'Video Frame Analysis', 'Confidence Scoring', 'Batch Processing'],
      github: '#',
      live: '#'
    },
    {
      title: 'Public Detection System',
      description: 'Computer vision system for crowd monitoring and people detection in public spaces. Features ROI zones, density estimation, and threshold-based alerting for public safety.',
      tags: ['OpenCV', 'YOLO', 'Python', 'Computer Vision', 'Real-time'],
      icon: Activity,
      color: 'from-green-500 to-teal-600',
      highlights: ['People Counting', 'Crowd Density Maps', 'Zone-based Alerts', 'Live Monitoring'],
      github: '#',
      live: '#'
    },
    {
      title: 'Data Science Analytics',
      description: 'End-to-end data science pipeline with EDA, feature engineering, model training, and deployment. Delivers actionable insights with SHAP explainability for business decisions.',
      tags: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'SHAP'],
      icon: Target,
      color: 'from-blue-500 to-indigo-600',
      highlights: ['Predictive Modeling', 'Feature Engineering', 'Model Evaluation', 'Insights Dashboard'],
      github: '#',
      live: '#'
    }
  ];

  const certificates = [
    {
      title: 'Data Analyst Certification',
      issuer: 'One Roadmap',
      date: 'July 2025',
      credentialId: 'CERT-B5D02AFA',
      verifyLink: 'https://oneroadmap.io/skills/da/certificate/CERT-B5D02AFA',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Generative AI for All',
      issuer: 'Wingspan',
      date: 'August 2025',
      credentialId: 'Verified',
      verifyLink: 'https://verify.onwingspan.com',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Prompt Engineering',
      issuer: 'Wingspan',
      date: 'August 2025',
      credentialId: 'Verified',
      verifyLink: 'https://verify.onwingspan.com',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const experience = {
    company: 'AITS',
    role: 'Data Scientist Intern',
    period: 'Present',
    location: 'India',
    highlights: [
      'Developed ML models for predictive analytics and data-driven insights',
      'Built end-to-end data pipelines with Python, Pandas, and SQL',
      'Created interactive dashboards and visualizations for stakeholders',
      'Collaborated with cross-functional teams on AI/ML projects',
      'Implemented computer vision solutions using OpenCV and YOLO'
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden relative">
      
      {/* Advanced Cursor Trail */}
      <div 
        className="cursor-glow pointer-events-none fixed z-0"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="bg-grid opacity-10" />
        {/* Floating Orbs */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              background: `radial-gradient(circle, ${
                i % 3 === 0 ? 'rgba(6, 182, 212, 0.1)' : 
                i % 3 === 1 ? 'rgba(139, 92, 246, 0.1)' : 
                'rgba(236, 72, 153, 0.1)'
              } 0%, transparent 70%)`,
              left: `${20 * i}%`,
              top: `${10 * i}%`,
              animation: `float ${15 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Floating Particles */}
      <div className="particles fixed inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="particle absolute" 
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }} 
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl bg-slate-900/30 border-b border-cyan-500/20 transition-all duration-700 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-glow">
            Ayush Jha
          </div>
          <div className="hidden md:flex gap-8">
            {['home', 'about', 'skills', 'projects', 'certificates', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize hover:text-cyan-400 transition-all duration-300 relative group ${
                  activeSection === item ? 'text-cyan-400' : ''
                }`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section with Photo */}
      <section id="home" className="min-h-screen flex items-center justify-center relative px-6 pt-20">
        <div className={`text-center max-w-6xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Profile Photo with Animation */}
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-glow"></div>
              <img 
                src="/images/ayush-photo.jpeg" 
                alt="Ayush Jha" 
                className="relative w-48 h-48 rounded-full object-cover border-4 border-slate-900 shadow-2xl transform group-hover:scale-105 transition-all duration-500"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          <div className="mb-4 text-cyan-400 text-lg tracking-widest animate-fade-in flex items-center justify-center gap-2">
            <Zap className="w-5 h-5 animate-pulse" />
            HELLO, I'M
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-title inline-block">
              AYUSH JHA
            </span>
          </h1>
          
          <div className="text-2xl md:text-4xl mb-6 text-slate-300 font-light animate-slide-up">
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Data Scientist & ML Engineer
            </span>
          </div>
          
          <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-3xl mx-auto animate-fade-in-delay leading-relaxed">
            <span className="text-cyan-400 font-semibold">SY-AIML</span> @ Thakur College of Science and Commerce
            <br />
            <span className="text-sm md:text-base">Transforming data into actionable insights | Building intelligent AI solutions | Computer Vision Expert</span>
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8 animate-bounce-in">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-110 transform flex items-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Get In Touch
            </a>
            <a 
              href="#projects" 
              className="px-8 py-4 border-2 border-cyan-500 rounded-full font-semibold hover:bg-cyan-500/10 transition-all duration-300 hover:scale-110 transform flex items-center gap-2"
            >
              <Code className="w-5 h-5" />
              View Projects
            </a>
            <a 
              href="#certificates" 
              className="px-8 py-4 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500/10 transition-all duration-300 hover:scale-110 transform flex items-center gap-2"
            >
              <Award className="w-5 h-5" />
              Certificates
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center animate-fade-in-delay">
            <a 
              href="https://www.linkedin.com/in/ayush-jha-291672327"
              target="_blank"
              rel="noopener noreferrer" 
              className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg border border-blue-500/30 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
            >
              <Linkedin className="w-6 h-6 text-blue-400" />
            </a>
            <a 
              href="https://instagram.com/ayushjha.creates"
              target="_blank"
              rel="noopener noreferrer" 
              className="p-3 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-lg border border-pink-500/30 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
            >
              <Instagram className="w-6 h-6 text-pink-400" />
            </a>
            <a 
              href="https://github.com/ayushjha"
              target="_blank"
              rel="noopener noreferrer" 
              className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-500/30 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              <Github className="w-6 h-6 text-purple-400" />
            </a>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyan-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 relative z-10">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
              <p className="animate-slide-in-left backdrop-blur-sm bg-slate-800/30 p-6 rounded-2xl border border-cyan-500/20">
                I'm a passionate <span className="text-cyan-400 font-semibold">Data Scientist</span> and <span className="text-blue-400 font-semibold">Machine Learning Engineer</span> pursuing my SY-AIML degree at Thakur College of Science and Commerce. My mission is to harness the power of AI and data to solve real-world challenges.
              </p>
              
              <p className="animate-slide-in-left animation-delay-200 backdrop-blur-sm bg-slate-800/30 p-6 rounded-2xl border border-blue-500/20">
                Currently working as a <span className="text-purple-400 font-semibold">Data Scientist Intern at AITS</span>, where I'm gaining hands-on experience in building ML models, developing data pipelines, and creating impactful visualizations that drive business decisions.
              </p>
              
              <p className="animate-slide-in-left animation-delay-400 backdrop-blur-sm bg-slate-800/30 p-6 rounded-2xl border border-purple-500/20">
                My expertise spans <span className="text-pink-400 font-semibold">Computer Vision</span>, <span className="text-orange-400 font-semibold">Deep Learning</span>, and <span className="text-green-400 font-semibold">Full-Stack Development</span>. I love building end-to-end AI solutions that combine powerful ML backends with beautiful, intuitive interfaces.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-8 rounded-2xl border border-cyan-500/20 backdrop-blur-xl animate-slide-in-right shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-cyan-500/20 rounded-lg">
                  <Database className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{experience.role}</h3>
                  <div className="text-cyan-400 font-semibold">{experience.company}</div>
                  <div className="text-sm text-slate-400">{experience.period} • {experience.location}</div>
                </div>
              </div>
              
              <ul className="space-y-4">
                {experience.highlights.map((highlight, idx) => (
                  <li 
                    key={idx} 
                    className="flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                    <span className="text-slate-300 group-hover:text-white transition-colors">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20 relative z-10">
        <div className="max-w-7xl w-full">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {skills.map((skill, idx) => (
              <div
                key={skill.name}
                className="skill-card group backdrop-blur-xl"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl transform group-hover:scale-125 transition-transform duration-300">{skill.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">{skill.name}</h3>
                      <span className="text-xs text-slate-500">{skill.category}</span>
                    </div>
                  </div>
                  <span className="text-cyan-400 font-bold text-lg">{skill.level}%</span>
                </div>
                
                <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-full transition-all duration-1000 group-hover:shadow-lg group-hover:shadow-cyan-500/50"
                    style={{ width: `${skill.level}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Expertise Cards */}
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="expertise-card group">
              <div className="mb-4 flex justify-center">
                <div className="p-4 bg-cyan-500/10 rounded-2xl group-hover:bg-cyan-500/20 transition-all">
                  <Database className="w-16 h-16 text-cyan-400 transform group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Data Science</h3>
              <p className="text-slate-400 leading-relaxed">Expert in data analysis, statistical modeling, and predictive analytics with Python and SQL</p>
            </div>
            
            <div className="expertise-card group">
              <div className="mb-4 flex justify-center">
                <div className="p-4 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500/20 transition-all">
                  <Brain className="w-16 h-16 text-purple-400 transform group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Machine Learning</h3>
              <p className="text-slate-400 leading-relaxed">Building intelligent models with TensorFlow, PyTorch, and scikit-learn for real-world applications</p>
            </div>
            
            <div className="expertise-card group">
              <div className="mb-4 flex justify-center">
                <div className="p-4 bg-orange-500/10 rounded-2xl group-hover:bg-orange-500/20 transition-all">
                  <Eye className="w-16 h-16 text-orange-400 transform group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Computer Vision</h3>
              <p className="text-slate-400 leading-relaxed">Developing CV solutions with OpenCV, YOLO, and deep learning for object detection and tracking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20 relative z-10">
        <div className="max-w-7xl w-full">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={project.title}
                className="project-card group"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-slate-800/50 rounded-xl group-hover:scale-110 transition-transform">
                      <project.icon className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div className="flex gap-2">
                      <a 
                        href={project.github}
                        className="p-2 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all hover:scale-110"
                      >
                        <Github className="w-5 h-5 text-slate-400 hover:text-white" />
                      </a>
                      <a 
                        href={project.live}
                        className="p-2 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all hover:scale-110"
                      >
                        <ExternalLink className="w-5 h-5 text-slate-400 hover:text-cyan-400" />
                      </a>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-6 space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-slate-800/50 rounded-full text-sm text-cyan-400 border border-cyan-500/30 hover:bg-slate-700/50 hover:border-cyan-400/50 transition-all"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="min-h-screen flex items-center justify-center px-6 py-20 relative z-10">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {certificates.map((cert, idx) => (
              <div
                key={cert.title}
                className="certificate-card group"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                
                <div className="relative z-10">
                  <div className="flex justify-center mb-6">
                    <div className="p-4 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl group-hover:scale-110 transition-transform">
                      <Award className="w-16 h-16 text-yellow-400" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-white text-center group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h3>
                  
                  <div className="text-center mb-4">
                    <p className="text-cyan-400 font-semibold">{cert.issuer}</p>
                    <p className="text-sm text-slate-400">{cert.date}</p>
                  </div>
                  
                  <div className="text-center mb-4">
                    <p className="text-xs text-slate-500">Credential ID</p>
                    <p className="text-sm text-slate-300 font-mono">{cert.credentialId}</p>
                  </div>
                  
                  <a
                    href={cert.verifyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105"
                  >
                    <FileText className="w-4 h-4" />
                    Verify Certificate
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20 relative z-10">
        <div className="max-w-4xl w-full text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm always excited to discuss new projects, creative ideas, or opportunities to collaborate on innovative AI solutions!
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href="mailto:ayushjha.creates@gmail.com"
              className="contact-card group"
            >
              <Mail className="w-8 h-8 text-cyan-400 mb-3 group-hover:scale-125 transition-transform" />
              <h3 className="text-lg font-semibold mb-1">Email</h3>
              <p className="text-sm text-slate-400">ayushjha.creates@gmail.com</p>
            </a>
            
            <a
              href="tel:+917498361919"
              className="contact-card group"
            >
              <Phone className="w-8 h-8 text-green-400 mb-3 group-hover:scale-125 transition-transform" />
              <h3 className="text-lg font-semibold mb-1">Phone</h3>
              <p className="text-sm text-slate-400">+91 749-836-1919</p>
            </a>
            
            <a
              href="https://www.linkedin.com/in/ayush-jha-291672327"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card group"
            >
              <Linkedin className="w-8 h-8 text-blue-400 mb-3 group-hover:scale-125 transition-transform" />
              <h3 className="text-lg font-semibold mb-1">LinkedIn</h3>
              <p className="text-sm text-slate-400">Connect with me</p>
            </a>
            
            <a
              href="https://instagram.com/ayushjha.creates"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card group"
            >
              <Instagram className="w-8 h-8 text-pink-400 mb-3 group-hover:scale-125 transition-transform" />
              <h3 className="text-lg font-semibold mb-1">Instagram</h3>
              <p className="text-sm text-slate-400">@ayushjha.creates</p>
            </a>
          </div>
          
          <a
            href="mailto:ayushjha.creates@gmail.com"
            className="inline-flex items-center gap-3 px-12 py-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-110 transform"
          >
            <Mail className="w-6 h-6" />
            Send Me a Message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 border-t border-cyan-500/20 relative z-10">
        <p className="mb-2">© 2024 Ayush Jha. All rights reserved.</p>
        <p className="text-sm">Crafted with passion using React, Tailwind CSS, and modern web technologies</p>
      </footer>

      {/* Custom Styles */}
      <style jsx>{`
        .cursor-glow {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.1) 50%, transparent 70%);
          transition: all 0.1s ease;
        }

        .bg-grid {
          position: fixed;
          inset: 0;
          background-image: 
            linear-gradient(rgba(6, 182, 212, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.05) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: gridMove 30s linear infinite;
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }

        .particle {
          width: 3px;
          height: 3px;
          background: rgba(6, 182, 212, 0.8);
          border-radius: 50%;
          animation: float infinite ease-in-out;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.8);
        }

        @keyframes float {
          0%, 100% { 
            transform: translateY(0) translateX(0) scale(1); 
            opacity: 0.8;
          }
          25% { 
            transform: translateY(-80px) translateX(30px) scale(1.2); 
            opacity: 1;
          }
          50% { 
            transform: translateY(-160px) translateX(-30px) scale(0.8); 
            opacity: 0.6;
          }
          75% { 
            transform: translateY(-80px) translateX(50px) scale(1.1); 
            opacity: 0.9;
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3) translateY(50px); }
          50% { opacity: 1; transform: scale(1.05) translateY(-10px); }
          70% { transform: scale(0.95) translateY(5px); }
          100% { transform: scale(1) translateY(0); }
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes title {
          0% { 
            opacity: 0; 
            transform: scale(0.3) rotateY(-90deg); 
            filter: blur(10px);
          }
          100% { 
            opacity: 1; 
            transform: scale(1) rotateY(0); 
            filter: blur(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fadeIn 1.2s ease-out 0.5s backwards;
        }

        .animate-slide-up {
          animation: slideUp 1s ease-out 0.3s backwards;
        }

        .animate-bounce-in {
          animation: bounceIn 1.2s ease-out 0.7s backwards;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out;
        }

        .animate-title {
          animation: title 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .skill-card {
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.05) 0%, rgba(147, 51, 234, 0.05) 100%);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 1.5rem;
          backdrop-filter: blur(20px);
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: slideInLeft 0.6s ease-out backwards;
        }

        .skill-card:hover {
          transform: translateY(-12px) scale(1.02);
          border-color: rgba(6, 182, 212, 0.5);
          box-shadow: 0 25px 50px rgba(6, 182, 212, 0.3);
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%);
        }

        .expertise-card {
          padding: 2.5rem;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 1.5rem;
          backdrop-filter: blur(20px);
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .expertise-card:hover {
          transform: translateY(-15px) scale(1.05);
          border-color: rgba(6, 182, 212, 0.5);
          box-shadow: 0 30px 60px rgba(6, 182, 212, 0.3);
        }

        .project-card {
          padding: 2rem;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 1.5rem;
          backdrop-filter: blur(20px);
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: slideUp 0.6s ease-out backwards;
          position: relative;
          overflow: hidden;
        }

        .project-card:hover {
          transform: translateY(-20px) scale(1.03);
          border-color: rgba(6, 182, 212, 0.6);
          box-shadow: 0 30px 60px rgba(6, 182, 212, 0.4);
        }

        .certificate-card {
          padding: 2rem;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.7) 100%);
          border: 1px solid rgba(234, 179, 8, 0.2);
          border-radius: 1.5rem;
          backdrop-filter: blur(20px);
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: slideUp 0.6s ease-out backwards;
          position: relative;
          overflow: hidden;
        }

        .certificate-card:hover {
          transform: translateY(-15px) scale(1.05) rotate(2deg);
          border-color: rgba(234, 179, 8, 0.5);
          box-shadow: 0 25px 50px rgba(234, 179, 8, 0.3);
        }

        .contact-card {
          padding: 2rem;
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 1.5rem;
          backdrop-filter: blur(20px);
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .contact-card:hover {
          transform: translateY(-10px) scale(1.05);
          border-color: rgba(6, 182, 212, 0.5);
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3);
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
        }

        @media (max-width: 768px) {
          .cursor-glow {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
