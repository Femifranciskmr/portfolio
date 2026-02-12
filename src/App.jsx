import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Code, Briefcase, GraduationCap, Award, ChevronRight, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      title: "Voxbay.com",
      description: "Complete company website with dynamic animations, API-based data storage, and PHP backend for lead creation and email functionality.",
      tech: ["HTML", "CSS", "JavaScript", "PHP"],
      role: "Full Stack Developer"
    },
    {
      title: "Website Management Portal",
      description: "Portal to handle website forms, descriptions, and client listings with a focus on modern frontend architecture.",
      tech: ["React.js", "Next.js"],
      role: "Frontend Developer"
    },
    {
      title: "Time Sheet System",
      description: "Employee management system for tracking daily activities and tasks with an intuitive interface.",
      tech: ["React.js"],
      role: "Frontend Developer"
    },
    {
      title: "Autox Project",
      description: "Scalable UI solutions for automotive industry with efficient and modern frontend architecture.",
      tech: ["React.js", "Next.js"],
      role: "Frontend Developer",
      status: "In Progress"
    }
  ];

  const skills = {
    "Programming": ["C", "JavaScript", "PHP"],
    "Frontend": ["React.js", "Next.js", "HTML/CSS", "SASS", "Tailwind CSS", "Bootstrap", "Material-UI", "Redux", "Context API"],
    "Backend": ["Node.js", "Express.js"],
    "Database": ["MySQL", "MongoDB"],
    "Tools": ["Git", "GitHub"]
  };

  const experience = [
    {
      company: "Voxbay Solutions",
      role: "Junior Developer",
      period: "07/2024 - Present",
      achievements: [
        "Developed websites using HTML, JavaScript, and PHP for full-stack solutions",
        "Built and maintained portal using Next.js with smooth data flow",
        "Implemented new features, fixed bugs, and optimized performance",
        "Collaborated with designers, backend developers, and QA teams",
        "Currently working on Autox Project using React.js and Next.js"
      ]
    },
    {
      company: "Luminar Technolab",
      role: "MERN Stack Developer Intern",
      period: "2023-2024",
      achievements: [
        "Developed responsive web applications using MERN stack",
        "Conducted code reviews and provided feedback for code quality",
        "Collaborated between front-end and back-end tasks",
        "Built multiple websites using React.js, Angular, Node.js, and MongoDB",
        "Hands-on experience with RESTful APIs"
      ]
    }
  ];

  const education = [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "University College Of Engineering, Thodupuzha",
      period: "2020-2023"
    },
    {
      degree: "Diploma in Computer Science & Engineering",
      institution: "Government Polytechnic College, Purappuzha",
      period: "2017-2020"
    }
  ];

  const certifications = [
    "Bootcamp on Data Analyst Using Python",
    "Workshop: Android Application Development",
    "Workshop: Flutter Development"
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated gradient background */}
      <div 
        className="fixed inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 59, 48, 0.15), transparent 50%)`
        }}
      />
      
      {/* Noise texture overlay */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px'
      }} />

      {/* Grid pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />

      <div className="relative z-10">
        {/* Header/Hero Section */}
        <header className={`min-h-screen flex items-center justify-center px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-6xl w-full">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
              
              <div className="relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-3xl p-12 md:p-16">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1 space-y-6">
                    <div className="space-y-2">
                      <div className="inline-block px-4 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-sm font-medium mb-4">
                        Available for opportunities
                      </div>
                      <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight">
                        <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                          FEMI
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-red-500 via-orange-500 to-red-600 bg-clip-text text-transparent">
                          FRANCIS
                        </span>
                      </h1>
                      <p className="text-2xl md:text-3xl text-zinc-400 font-light tracking-wide">
                        Junior Developer
                      </p>
                    </div>

                    <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                      B.Tech graduate specializing in modern web development. Passionate about creating 
                      dynamic, responsive applications using the MERN stack and latest frontend technologies.
                    </p>

                    <div className="flex flex-wrap gap-4">
                      <a 
                        href="mailto:femifranciskmr@gmail.com"
                        className="group flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:scale-105"
                      >
                        <Mail size={20} />
                        Get in touch
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                      <a 
                        href="https://github.com/Femifranciskmr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                      >
                        <Github size={20} />
                        GitHub
                      </a>
                      <a 
                        href="https://www.linkedin.com/in/femi-francis-012005254/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                      >
                        <Linkedin size={20} />
                        LinkedIn
                      </a>
                    </div>

                    <div className="flex flex-wrap gap-6 pt-4 text-zinc-400 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-red-500" />
                        Thodupuzha, Idukki
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={16} className="text-red-500" />
                        7558982472
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="sticky top-6 z-50 px-6 mb-12">
          <div className="max-w-6xl mx-auto">
            <div className="bg-zinc-900/80 backdrop-blur-lg border border-zinc-800 rounded-2xl px-4 py-3 flex gap-2 overflow-x-auto">
              {['about', 'projects', 'experience', 'skills', 'education'].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 whitespace-nowrap ${
                    activeSection === section
                      ? 'bg-red-600 text-white shadow-lg shadow-red-500/20'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-6 pb-24 space-y-24">
          
          {/* About Section */}
          {activeSection === 'about' && (
            <section className="animate-fadeIn space-y-8">
              <h2 className="text-5xl font-black flex items-center gap-4">
                <span className="text-red-500">01</span>
                <span>About Me</span>
                <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent" />
              </h2>
              <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 space-y-6">
                <p className="text-xl text-zinc-300 leading-relaxed">
                  I am a B.Tech graduate with a strong foundation in web development and programming. 
                  I have hands-on experience working with <span className="text-red-500 font-semibold">HTML, CSS, JavaScript, React, MongoDB, and Node.js</span>.
                </p>
                <p className="text-xl text-zinc-300 leading-relaxed">
                  I developed a complete website, <span className="text-red-500 font-semibold">Voxbay.com</span>, using HTML, CSS, and PHP, 
                  demonstrating my ability to build functional and dynamic web applications.
                </p>
                <p className="text-xl text-zinc-300 leading-relaxed">
                  I am passionate about coding, problem-solving, and continuously enhancing my skills 
                  to stay updated with the latest technologies in web development.
                </p>
              </div>
            </section>
          )}

          {/* Projects Section */}
          {activeSection === 'projects' && (
            <section className="animate-fadeIn space-y-8">
              <h2 className="text-5xl font-black flex items-center gap-4">
                <span className="text-red-500">02</span>
                <span>Projects</span>
                <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent" />
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="group bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/10 hover:scale-[1.02]"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 className="text-2xl font-bold text-white group-hover:text-red-500 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-sm text-red-500 font-medium">{project.role}</p>
                        </div>
                        {project.status && (
                          <span className="px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-xs font-medium">
                            {project.status}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-zinc-400 leading-relaxed">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.tech.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-zinc-800 rounded-lg text-sm text-zinc-300 border border-zinc-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Experience Section */}
          {activeSection === 'experience' && (
            <section className="animate-fadeIn space-y-8">
              <h2 className="text-5xl font-black flex items-center gap-4">
                <span className="text-red-500">03</span>
                <span>Experience</span>
                <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent" />
              </h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div
                    key={index}
                    className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                        <p className="text-xl text-red-500 font-medium">{exp.company}</p>
                      </div>
                      <span className="text-zinc-400 font-medium mt-2 md:mt-0">{exp.period}</span>
                    </div>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-3 text-zinc-300">
                          <ChevronRight className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills Section */}
          {activeSection === 'skills' && (
            <section className="animate-fadeIn space-y-8">
              <h2 className="text-5xl font-black flex items-center gap-4">
                <span className="text-red-500">04</span>
                <span>Skills</span>
                <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent" />
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(skills).map(([category, items], index) => (
                  <div
                    key={category}
                    className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <h3 className="text-xl font-bold text-red-500 mb-4 flex items-center gap-2">
                      <Code size={24} />
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 border border-zinc-700 hover:border-red-500/50 transition-all duration-300 hover:scale-105"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Award size={24} className="text-red-500" />
                  Certifications
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {certifications.map((cert, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-4 bg-zinc-800/50 rounded-xl border border-zinc-700 hover:border-red-500/50 transition-all duration-300"
                    >
                      <ChevronRight className="text-red-500" size={20} />
                      <span className="text-zinc-300">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Education Section */}
          {activeSection === 'education' && (
            <section className="animate-fadeIn space-y-8">
              <h2 className="text-5xl font-black flex items-center gap-4">
                <span className="text-red-500">05</span>
                <span>Education</span>
                <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent" />
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20">
                        <GraduationCap className="text-red-500" size={32} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                        <p className="text-lg text-zinc-300 mb-1">{edu.institution}</p>
                        <p className="text-zinc-400 font-medium">{edu.period}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">Let's work together</h3>
                <p className="text-zinc-400">Building the future, one line of code at a time.</p>
              </div>
              <div className="flex gap-4">
                <a
                  href="mailto:femifranciskmr@gmail.com"
                  className="p-3 bg-zinc-800 hover:bg-red-600 rounded-xl transition-all duration-300 hover:scale-110"
                  aria-label="Email"
                >
                  <Mail size={24} />
                </a>
                <a
                  href="https://github.com/Femifranciskmr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-zinc-800 hover:bg-red-600 rounded-xl transition-all duration-300 hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/femi-francis-012005254/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-zinc-800 hover:bg-red-600 rounded-xl transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
              <p>© 2026 Femi Francis. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>


    </div>
  );
}
