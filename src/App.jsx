import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Moon, Sun, Github, Linkedin, Twitter, 
  ExternalLink, Mail, Download, ChevronRight, User, Briefcase, FileText,
  MessageSquare, Send, Sparkles, Bot, Loader2, GraduationCap, Calendar
} from 'lucide-react';

// --- API HELPERS ---
const apiKey = "";

const fetchWithBackoff = async (url, options) => {
  const delays = [1000, 2000, 4000, 8000, 16000];
  for (let i = 0; i < 6; i++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      if (i === 5) throw error;
      await new Promise(r => setTimeout(r, delays[i]));
    }
  }
};

const callGemini = async (prompt, systemInstruction = null, jsonSchema = null) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
  };

  if (systemInstruction) {
    payload.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  if (jsonSchema) {
    payload.generationConfig = {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: jsonSchema
      }
    };
  }

  const data = await fetchWithBackoff(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return jsonSchema ? JSON.parse(text) : text;
};


// --- MAIN APP COMPONENT ---
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const navLinks = [
    { id: 'home', label: 'Home', icon: User },
    { id: 'about', label: 'About', icon: FileText },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${darkMode ? 'dark bg-slate-900 text-slate-50' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 top-0 transition-all duration-300 ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'} border-b backdrop-blur-sm`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Custom Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={() => scrollToSection('home')}>
              <svg className="h-8 w-8 mr-2 group-hover:scale-105 transition-transform" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="10" fill="url(#paint0_linear)" />
                <path d="M12 11V29" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
                <path d="M21 11L12.5 20L21 29" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M24 11V29" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
                <path d="M24 11H29C31.7614 11 34 13.2386 34 16C34 18.7614 31.7614 21 29 21H24" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                <defs>
                  <linearGradient id="paint0_linear" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2563EB" />
                    <stop offset="1" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-slate-100">
                Karkuvel<span className="text-blue-600 dark:text-blue-400">.dev</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400 text-slate-600 dark:text-slate-300"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3 border-b dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content Area (Continuous Scroll) */}
      <main className="pt-20 pb-16 space-y-24">
        <section id="home" className="scroll-mt-24">
          <HomeSection navigate={scrollToSection} darkMode={darkMode} />
        </section>
        
        <section id="about" className="scroll-mt-24">
          <AboutSection />
        </section>
        
        <section id="projects" className="scroll-mt-24">
          <PortfolioSection darkMode={darkMode} />
        </section>
        
        <section id="contact" className="scroll-mt-24">
          <ContactSection darkMode={darkMode} />
        </section>
      </main>

      {/* AI Chat Bot Widget */}
      <AIChatBot darkMode={darkMode} />

      {/* Footer */}
      <footer className={`py-8 text-center border-t transition-colors ${darkMode ? 'border-slate-800 bg-slate-900 text-slate-400' : 'border-slate-200 bg-white text-slate-500'}`}>
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
          <div className="flex space-x-6 mb-4">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><Github className="h-5 w-5" /></a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><Linkedin className="h-5 w-5" /></a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><Twitter className="h-5 w-5" /></a>
          </div>
          <p>© {new Date().getFullYear()} Karkuvel Prabakaran. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// --- SECTIONS ---

function HomeSection({ navigate, darkMode }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between min-h-[calc(100vh-8rem)]">
      <div className="md:w-1/2 mt-10 md:mt-0 flex flex-col items-start text-left">
        
        {/* Live Status Badge */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 font-semibold text-sm mb-6 border border-blue-100 dark:border-blue-800/30 shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          Available for Hire
        </div>
        
        {/* Enhanced Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 flex items-center flex-wrap gap-2">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-cyan-500 hover:to-blue-600 transition-all duration-500 cursor-default">Karkuvel Prabakaran</span>
        </h1>
        
        {/* Designation */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-400 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
          Software Developer 
          <span className="hidden lg:inline text-slate-300 dark:text-slate-600">|</span>
          <span className="text-base sm:text-lg md:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">
            React JS, Node JS, MongoDB, PHP, MySQL
          </span>
        </h2>
        
        {/* Summary */}
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg leading-relaxed">
          Software Developer with 2 years of experience building full-stack applications at Rifluxyss Software Solutions. I specialize in writing clean, maintainable code and managing databases to deliver scalable, secure web solutions.
        </p>

        {/* Quick Stats */}
        <div className="flex gap-8 mb-8 text-sm animate-in fade-in slide-in-from-left-4 duration-700 delay-150">
          <div className="flex flex-col">
            <span className="text-3xl font-bold text-slate-800 dark:text-slate-100">2+</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium mt-1">Years Exp.</span>
          </div>
          <div className="w-px bg-slate-200 dark:bg-slate-700"></div>
          <div className="flex flex-col">
            <span className="text-3xl font-bold text-slate-800 dark:text-slate-100">2+</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium mt-1">Projects</span>
          </div>
        </div>
        
        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button 
            onClick={() => navigate('projects')}
            className="group px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore My Work <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => navigate('contact')}
            className={`px-6 py-3 rounded-lg font-medium flex items-center transition-all border-2 hover:-translate-y-0.5 active:translate-y-0 ${
              darkMode 
                ? 'border-slate-700 hover:border-slate-500 text-slate-200 hover:bg-slate-800' 
                : 'border-slate-300 hover:border-slate-400 text-slate-800 hover:bg-slate-50'
            }`}
          >
            Contact Me
          </button>
        </div>

        {/* Quick Socials */}
        <div className="flex items-center space-x-5 text-slate-500 dark:text-slate-400">
          <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><Github className="h-6 w-6" /></a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><Linkedin className="h-6 w-6" /></a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><Twitter className="h-6 w-6" /></a>
        </div>
      </div>
      
      <div className="md:w-1/2 flex justify-center md:justify-end">
        {/* Decorative Photo Area */}
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full blur-2xl opacity-40 animate-pulse"></div>
          <div className={`relative w-full h-full rounded-full border-[6px] ${darkMode ? 'border-slate-800 bg-slate-800' : 'border-white bg-slate-100'} shadow-2xl flex items-center justify-center overflow-hidden group`}>
            
            {/* Professional Photo Container with CSS Filters */}
            <img 
              src="IMG_20260115_165553.png" 
              alt="Karkuvel Prabakaran" 
              className="object-cover w-full h-auto object-top scale-105 transition-all duration-700 group-hover:scale-110 saturate-[0.75] contrast-[1.2] brightness-[1.05]"
              onError={(e) => {
                e.target.onerror = null; 
                e.target.style.display = 'none';
                document.getElementById('fallback-avatar').style.display = 'block';
              }}
            />
            
            {/* Fallback avatar if the image is missing */}
            <User id="fallback-avatar" className={`hidden h-32 w-32 ${darkMode ? 'text-slate-600' : 'text-slate-300'}`} />
            
            {/* Professional studio lighting overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/30 via-transparent to-blue-400/20 mix-blend-overlay pointer-events-none transition-opacity duration-700 group-hover:opacity-75"></div>
            
            {/* Inner ring shadow for depth */}
            <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.3)] pointer-events-none"></div>
          </div>
          
          {/* Floating tech badges - Adjusted for mobile */}
          <div className="absolute top-4 -right-2 sm:right-4 bg-white dark:bg-slate-800 p-2 sm:p-3 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 animate-bounce" style={{ animationDuration: '3s' }}>
            <span className="text-blue-600 dark:text-blue-400 font-bold text-sm sm:text-base">React</span>
          </div>
          <div className="absolute top-1/2 -right-4 sm:-right-6 bg-white dark:bg-slate-800 p-2 sm:p-3 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
            <span className="text-indigo-500 font-bold text-sm sm:text-base">PHP</span>
          </div>
          <div className="absolute bottom-6 sm:bottom-10 -left-2 sm:left-0 bg-white dark:bg-slate-800 p-2 sm:p-3 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
            <span className="text-green-600 dark:text-green-400 font-bold text-sm sm:text-base">MongoDB</span>
          </div>
          <div className="absolute -left-4 sm:-left-4 top-1/4 bg-white dark:bg-slate-800 p-2 sm:p-3 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }}>
            <span className="text-yellow-500 font-bold text-sm sm:text-base">Node.js</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  const skills = [
    'React.js', 
    'Node.js & Express', 
    'PHP', 
    'MongoDB', 
    'MySQL / MariaDB', 
    'HTML, CSS & Tailwind',
    'RESTful APIs',
    'Git & GitHub'
  ];

  const education = [
    {
      degree: "B.E. Computer Science Engineering",
      institution: "New Prince Shri Bhavani College Of Engg & Tech",
      year: "2019 - 2023",
      score: "82.3%"
    },
    {
      degree: "12th Standard (Bio-Maths)",
      institution: "Govt. High. Sec. School Sholinganallur",
      year: "2018 - 2019",
      score: "60.6%"
    },
    {
      degree: "10th Standard (SSLC)",
      institution: "Sri Sankara Matriculation School",
      year: "2016 - 2017",
      score: "82.6%"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4 inline-block relative">
          About Me
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-1 w-16 bg-blue-600 rounded-full"></div>
        </h2>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Story */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase shadow-sm">
            <Sparkles className="h-4 w-4" /> Get to know me
          </div>
          
          <h3 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 leading-tight">
            Building robust solutions with a focus on <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">scalability</span> and <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">clean code</span>.
          </h3>
          
          <div className="space-y-4 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            <p>
              I am a Software Developer with 2 years of professional experience, currently contributing to backend and full-stack development at Rifluxyss Software Solutions.
            </p>
            <p>
              I have a strong foundation in server-side development, database management, and building robust APIs. I am highly motivated to contribute to secure, high-quality software solutions within collaborative development teams.
            </p>
          </div>
          
          {/* Education Timeline */}
          <div className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-blue-100 dark:bg-blue-900/50 rounded-xl text-blue-600 dark:text-blue-400 shadow-sm">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Education History</h3>
            </div>
            
            <div className="space-y-8 pl-5 border-l-2 border-blue-100 dark:border-blue-900/50">
              {education.map((edu, idx) => (
                <div key={idx} className="relative group animate-in slide-in-from-left-4 duration-500" style={{ animationDelay: `${idx * 150}ms`, animationFillMode: 'both' }}>
                  {/* Timeline dot */}
                  <div className="absolute -left-[27px] top-1.5 h-4 w-4 rounded-full bg-blue-500 border-4 border-slate-50 dark:border-slate-900 shadow-sm group-hover:scale-125 group-hover:bg-cyan-400 transition-all duration-300"></div>
                  
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xl leading-tight mb-1">{edu.degree}</h4>
                  <p className="text-slate-600 dark:text-slate-400 font-medium">{edu.institution}</p>
                  
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 text-sm text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 font-medium bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full"><Calendar className="h-4 w-4 text-blue-500" /> {edu.year}</span>
                    <span className="flex items-center gap-1.5 font-medium bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full"><FileText className="h-4 w-4 text-blue-500" /> Score: {edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-800">
            <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto">
              <Download className="h-5 w-5" />
              Download Resume
            </button>
          </div>
        </div>
        
        {/* Right Column: Skills Card */}
        <div className="relative mt-10 lg:mt-0">
          {/* Decorative Glowing Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-cyan-400/10 dark:from-blue-600/20 dark:to-cyan-400/20 rounded-3xl transform rotate-3 scale-105 -z-10 transition-transform duration-500 hover:rotate-6"></div>
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full blur-2xl opacity-50 animate-pulse"></div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-indigo-500 to-purple-400 rounded-full blur-2xl opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
          
          {/* Glassmorphic Skills Card */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
            {/* Subtle top glare effect */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3.5 bg-blue-100 dark:bg-blue-900/50 rounded-xl text-blue-600 dark:text-blue-400 shadow-sm">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Tech Arsenal</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div 
                  key={index}
                  className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm text-slate-700 dark:text-slate-300 font-medium text-sm hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all cursor-default transform hover:-translate-y-1 hover:shadow-md flex items-center gap-2.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 dark:bg-blue-500 group-hover:scale-150 transition-transform"></span>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioSection({ darkMode }) {
  const projects = [
    {
      id: 1,
      title: 'Secure Scan',
      description: 'A full-stack website vulnerability scanning platform. Built responsive UIs, secure backend services, and managed stable data storage with a focus on comprehensive application security.',
      image: '🛡️',
      tech: ['React JS', 'Node JS', 'MySQL'],
      gradient: 'from-cyan-500 to-blue-600',
      demoLink: '#',
      repoLink: '#'
    },
    {
      id: 2,
      title: 'Breakthrough Broker',
      description: 'Contributed to robust backend development and dynamic template creation. Focused heavily on scalable architecture and stable application design to handle complex data structures efficiently.',
      image: '🏢', 
      tech: ['PHP', 'MongoDB', 'Backend'],
      gradient: 'from-indigo-500 to-purple-600',
      demoLink: '#',
      repoLink: '#'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase shadow-sm mb-4">
          <Briefcase className="h-4 w-4" /> Portfolio
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 mb-6">
          Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Projects</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          A showcase of my recent professional work, focusing on scalable architecture, secure backend services, and intuitive user interfaces.
        </p>
      </div>

      {/* Featured Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="flex flex-col items-center text-center bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 rounded-3xl p-8 sm:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
          >
            {/* Subtle background glow for the card */}
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.gradient} rounded-full blur-3xl opacity-5 dark:opacity-10 pointer-events-none group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-500`}></div>

            {/* Image/Icon Block */}
            <div className="w-full flex justify-center relative z-10 mb-8">
              <div className={`relative w-40 h-40 md:w-48 md:h-48 rounded-[2rem] bg-gradient-to-br ${project.gradient} p-1 shadow-lg transform group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500`}>
                <div className="absolute inset-0 bg-white dark:bg-slate-900 rounded-[30px] m-1 flex items-center justify-center text-6xl md:text-7xl shadow-inner overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5 dark:opacity-10`}></div>
                  <span className="transform group-hover:scale-110 transition-transform duration-500">{project.image}</span>
                </div>
              </div>
            </div>
            
            {/* Content Block */}
            <div className="space-y-4 relative z-10 flex-1 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                {project.title}
              </h3>
              
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                {project.description}
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 pt-4 mt-auto">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-3 py-1.5 text-xs font-bold tracking-wide bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-800/50 shadow-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactSection({ darkMode }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
        <p className="text-slate-600 dark:text-slate-400">
          Have a question or want to work together? Feel free to drop a message!
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-6 sm:p-10">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all dark:text-white"
                  placeholder="Karkuvel Prabakaran"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all dark:text-white"
                  placeholder="karkuvel@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea 
                rows="5"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none dark:text-white"
                placeholder="Hello! I'd like to discuss a project..."
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-lg shadow-blue-500/30 flex items-center justify-center"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- AI COMPONENTS ---

function AIChatBot({ darkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hi! I'm Karkuvel's virtual assistant. Click an option below to learn more about his background and availability! ✨" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const faqOptions = [
    {
      q: "What is your core technical expertise?",
      a: "Karkuvel has 2+ years of full-stack experience specializing in React JS, Node JS, PHP, MongoDB, and MySQL, with a strong focus on secure backend architecture."
    },
    {
      q: "What are your key strengths?",
      a: "He is a quick learner, a good listener, and highly punctual. He also brings strong leadership qualities and thrives as a very active person in collaborative team environments."
    },
    {
      q: "Where are you located & are you open to relocate?",
      a: "He is currently based in Karapakkam, Chennai. He is open to discussing remote, hybrid, or relocation opportunities depending on the role."
    },
    {
      q: "What are your career objectives?",
      a: "He is a hardworking and responsible individual looking to drive mutual growth for himself and the organization by building secure, high-quality software solutions."
    },
    {
      q: "How can we contact you for an interview?",
      a: "You can email him directly at karkuvel07@gmail.com or call him at +91 6379271473. You can also use the contact form on this site!"
    }
  ];

  const handleOptionClick = (question, answer) => {
    if (isTyping) return;
    
    // Add user's selected question
    setMessages(prev => [...prev, { role: 'user', text: question }]);
    setIsTyping(true);

    // Simulate a brief "typing" delay for a natural feel
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'model', text: answer }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:scale-110 z-50 animate-bounce hover:animate-none ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'} bg-blue-600 text-white`}
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-6 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 z-50 flex flex-col border origin-bottom-right ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`} style={{ height: '500px', maxHeight: '80vh' }}>
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            <div>
              <div className="font-semibold leading-none">Quick Answers ✨</div>
              <div className="text-xs text-blue-100 mt-1">Interactive FAQ</div>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-2.5 text-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-2xl rounded-br-sm' 
                  : `${darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'} rounded-2xl rounded-bl-sm`
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className={`px-4 py-3 text-sm flex items-center gap-2 rounded-2xl rounded-bl-sm ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <Loader2 className="animate-spin h-4 w-4 text-blue-600" />
                <span className="text-slate-500 dark:text-slate-400">Typing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Clickable Options */}
        <div className={`p-3 border-t flex flex-col gap-2 overflow-y-auto max-h-60 ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-slate-50'}`}>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 px-1 uppercase tracking-wider">Frequently Asked by HR:</span>
          {faqOptions.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOptionClick(opt.q, opt.a)}
              disabled={isTyping}
              className={`text-left text-sm px-4 py-2.5 rounded-xl border transition-all ${
                darkMode 
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:border-slate-500 disabled:opacity-50 disabled:hover:border-slate-700' 
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-blue-300 disabled:opacity-50 disabled:hover:border-slate-200'
              } ${!isTyping && 'hover:shadow-sm hover:-translate-y-[1px]'}`}
            >
              {opt.q}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
