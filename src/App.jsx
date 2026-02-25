import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Menu, X, Download, Code2, BookOpen } from 'lucide-react'
import profileImg from './assets/profile.jpeg'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
      const scrollPos = window.scrollY + 100
      for (const s of sections) {
        const el = document.getElementById(s)
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(s)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  const navItems = ['home', 'about', 'skills', 'projects', 'experience', 'contact']

  const skills = {
    languages: ['Java', 'C++', 'C', 'JavaScript', 'SQL', 'Python', 'HTML', 'CSS', 'PHP'],
    frameworks: ['Spring Boot', 'React', 'Laravel', 'Spring Security', 'OAuth2', 'JWT'],
    databases: ['PostgreSQL', 'MySQL', 'MongoDB'],
    tools: ['Git', 'Docker', 'Postman', 'Swagger', 'JUnit', 'Mockito', 'Maven', 'LaTeX', 'Cursor', 'Copilot', 'Claude', 'Codex'],
    practices: [
      'RESTful API Design', 'Role-Based Access Control', 'Test-Driven Development',
      'Microservices Architecture', 'CI/CD Pipelines', 'Payment Gateway Integration',
      'OAuth2 / PKCE Flows', 'Agile / Scrum', 'Code Reviews',
      'Database Design & Optimization', 'ML Pipeline Development'
    ]
  }

  const projects = [
    {
      title: 'Farmers-Market',
      subtitle: 'Spring Boot, Spring Security, PayStation, JUnit · 2025',
      image: '/images/farmers-market.jpg',
      description: 'A full-featured agricultural marketplace backend with secure APIs, payment integration, micro-credit system, and automated notifications — built at Baraka Fintech.',
      technologies: ['Spring Boot', 'Spring Security', 'PayStation', 'JUnit', 'PostgreSQL'],
      features: [
        'Secure RESTful APIs with authentication and role-based authorization using DTOs and persistence layers',
        'Integrated PayStation payment gateway for automated transaction lifecycles',
        'Engineered micro-credit logic for loan disbursement and penalty rate calculations',
        'Push notifications and automated email service for transaction alerts',
        'Comprehensive JUnit test suites ensuring system reliability',
      ],
      link: 'https://github.com/kawshik244'
    },
    {
      title: 'AuthSystem — OAuth2 Identity Provider',
      subtitle: 'Spring Boot, OAuth2, JWT, PKCE, PostgreSQL',
      image: '/images/authsystem.jpg',
      description: 'Centralized OAuth2 Identity Provider with PKCE for securing microservices — unified authentication and authorization with JWT-based token management.',
      technologies: ['Spring Boot', 'OAuth2', 'JWT', 'PKCE', 'PostgreSQL'],
      features: [
        'Centralized identity provider securing multiple microservices',
        'PKCE flow implementation for public client security',
        'JWT-based token management with refresh token rotation',
      ],
      link: 'https://github.com/kawshik244/AuthSystem'
    },
    {
      title: 'SOUND-CENSOR',
      subtitle: 'Python, Machine Learning, Speech-to-Text',
      image: '/images/soundcensor.jpg',
      description: 'Automated content moderation tool that detects and censors offensive language in videos using ML-based speech recognition while preserving audio synchronization.',
      technologies: ['Python', 'Machine Learning', 'Speech-to-Text'],
      features: [
        'ML-based speech-to-text for profanity detection',
        'Precise timestamp-level muting of offensive content',
        'Audio synchronization preservation during censoring',
      ],
      link: 'https://github.com/kawshik244/SOUND-CENSOR'
    },
    {
      title: 'QuizApp',
      subtitle: 'Spring Boot, PostgreSQL, JUnit, Mockito',
      image: '/images/quizapp.jpg',
      description: 'Quiz platform enabling admins to create topic-based quizzes and students to attempt them with instant result viewing.',
      technologies: ['Spring Boot', 'PostgreSQL', 'JUnit', 'Mockito'],
      features: [
        'Admin panel for quiz creation and management across topics',
        'Student quiz attempts with instant result display',
        'Full test coverage with JUnit and Mockito',
      ],
      link: 'https://github.com/kawshik244/Spring-Boot-QuizApp'
    },
    {
      title: 'DomJaga — E-Commerce Platform',
      subtitle: 'Laravel, MySQL, PHP',
      image: '/images/domjaga.jpg',
      description: 'Full-stack e-commerce platform with secure transactions, optimized search, and responsive admin dashboard for inventory management.',
      technologies: ['Laravel', 'MySQL', 'PHP'],
      features: [
        'Secure transaction system for high-volume catalogs',
        'Optimized search engine for product discovery',
        'Responsive admin dashboard for inventory management',
      ],
      link: 'https://github.com/kawshik244/DomJaga'
    },
    {
      title: 'Spondon — Health Tracker',
      subtitle: 'Android (Java), Firebase, UI Testing',
      image: '/images/spondon.jpg',
      description: 'Health-tracking Android app with real-time Firebase sync, extensive testing, and accessible UI for users.',
      technologies: ['Java', 'Android', 'Firebase'],
      features: [
        'Real-time Firebase synchronization for health data',
        'Extensive UI and unit testing for data integrity',
        'Accessible and user-friendly interface design',
      ],
      link: 'https://github.com/Ankon0048/Spondon'
    }
  ]

  const barakaBullets = [
    'Designed and developed secure RESTful APIs with Spring Security, DTOs, and persistence layers for the Farmers-Market platform',
    'Implemented Role-Based Access Control (RBAC) to securely manage distinct permissions across user types',
    'Integrated PayStation payment gateway to automate transaction lifecycles end-to-end',
    'Engineered a micro-credit system for loan disbursement and penalty rate calculations',
    'Built push notifications and automated email services for transaction alerts and updates',
    'Ensured system reliability with comprehensive JUnit test suites minimizing regression bugs',
  ]

  const BadgeList = ({ items, color }) => (
    <div className="flex flex-wrap gap-2">
      {items.map(s => <Badge key={s} className={color}>{s}</Badge>)}
    </div>
  )

  const BulletList = ({ items }) => (
    <ul className="space-y-3 text-slate-600 dark:text-slate-300">
      {items.map((item, i) => (
        <li key={i} className="flex items-start">
          <span className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )

  const navClass = (item) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      activeSection === item
        ? 'bg-amber-600 text-white'
        : 'text-slate-700 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400'
    }`

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-orange-50 dark:from-slate-900 dark:to-stone-900">

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-stone-200 dark:border-stone-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => scrollTo('home')} className="text-xl font-bold text-slate-900 dark:text-white hover:opacity-75 transition-opacity">
              Kaisarul Islam
            </button>
            <div className="hidden md:flex ml-10 items-baseline space-x-4">
              {navItems.map(item => (
                <button key={item} onClick={() => scrollTo(item)} className={navClass(item)}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-slate-700 dark:text-slate-300">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-slate-900 border-t border-stone-200 dark:border-stone-700">
            {navItems.map(item => (
              <button key={item} onClick={() => scrollTo(item)} className={`block w-full text-left ${navClass(item)}`}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="pt-16 min-h-screen flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <img src={profileImg} alt="Kaisarul Islam" className="w-32 h-32 mx-auto mb-6 rounded-full object-cover shadow-lg ring-4 ring-amber-500/30" />
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">Kaisarul Islam</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
            Junior Software Engineer at Baraka Fintech building secure, scalable backend systems with Spring Boot. Passionate about clean API design, payment integrations, and solving real-world problems through code.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={() => scrollTo('projects')} className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-3 text-lg">
              View My Work
            </Button>
            <Button variant="outline" className="px-8 py-3 text-lg border-amber-500 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20" onClick={() => scrollTo('contact')}>
              Get In Touch
            </Button>
            <a href="/Kaisarul_Islam_CV.pdf" download>
              <Button variant="outline" className="px-8 py-3 text-lg">
                <Download className="h-4 w-4 mr-2" /> Download CV
              </Button>
            </a>
          </div>
          <div className="flex justify-center space-x-6 mt-8">
            <a href="mailto:mdkaisarulislam.kawshik@gmail.com" className="text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors"><Mail className="h-6 w-6" /></a>
            <a href="https://www.linkedin.com/in/md-kaisarul-islam-7a510927a/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors"><Linkedin className="h-6 w-6" /></a>
            <a href="https://github.com/kawshik244" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors"><Github className="h-6 w-6" /></a>
            <a href="https://codeforces.com/profile/Kaisar244" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 transition-colors"><Code2 className="h-6 w-6" /></a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Backend-focused software engineer with a strong foundation in Java, Spring Boot, and system design. Currently building fintech solutions at Baraka Fintech with a passion for secure, well-tested systems.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">My Journey</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                As a Computer Science graduate from KUET, I've developed a strong foundation in software engineering — from competitive programming with 250+ problems solved on Codeforces and LeetCode, to building production systems at Baraka Fintech.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                My core stack revolves around Java, Spring Boot, and PostgreSQL with deep experience in authentication systems (OAuth2, JWT, PKCE), payment gateway integrations, and test-driven development. I believe in writing clean, secure, and well-documented code.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                My thesis work on RAG architectures for PC hardware support showcases my interest in AI — benchmarking semantic, hybrid, and graph RAG pipelines to reduce AI hallucinations through grounded retrieval.
              </p>
              <div className="flex items-center text-slate-600 dark:text-slate-300 mt-6">
                <MapPin className="h-5 w-5 mr-2 text-amber-500" /> Dhaka, Bangladesh
              </div>
            </div>
            <div className="space-y-6">
              <Card className="border-amber-200 dark:border-amber-800/30">
                <CardHeader><CardTitle className="text-lg">Education</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">BSc in Computer Science & Engineering</h4>
                    <p className="text-slate-600 dark:text-slate-300">Khulna University of Engineering & Technology</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">2020 – 2025</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-amber-200 dark:border-amber-800/30">
                <CardHeader><CardTitle className="text-lg">Thesis</CardTitle></CardHeader>
                <CardContent>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Comparative Analysis of RAG Architectures</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Benchmarked Semantic, Hybrid, and Graph RAG pipelines for PC hardware troubleshooting. Reduced AI hallucinations by grounding responses in verified documentation.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-amber-200 dark:border-amber-800/30">
                <CardHeader><CardTitle className="text-lg">Interests</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {['Competitive Programming', 'System Design', 'AI/ML', 'Fintech', 'Open Source', 'Backend Architecture', 'Security'].map(i => (
                      <Badge key={i} className="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">{i}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Skills & Technologies</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Backend engineering, API design, and full-stack capabilities across Java, Spring, and modern tooling.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader><CardTitle className="text-lg">Programming Languages</CardTitle></CardHeader>
              <CardContent><BadgeList items={skills.languages} color="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200" /></CardContent>
            </Card>
            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader><CardTitle className="text-lg">Frameworks & Libraries</CardTitle></CardHeader>
              <CardContent><BadgeList items={skills.frameworks} color="bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200" /></CardContent>
            </Card>
            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader><CardTitle className="text-lg">Databases</CardTitle></CardHeader>
              <CardContent><BadgeList items={skills.databases} color="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200" /></CardContent>
            </Card>
            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader><CardTitle className="text-lg">Tools & Platforms</CardTitle></CardHeader>
              <CardContent><BadgeList items={skills.tools} color="bg-stone-100 text-stone-800 dark:bg-stone-800 dark:text-stone-200" /></CardContent>
            </Card>
            <Card className="md:col-span-2 border-amber-200 dark:border-amber-800/30">
              <CardHeader><CardTitle className="text-lg">Engineering Practices</CardTitle></CardHeader>
              <CardContent><BadgeList items={skills.practices} color="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200" /></CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              From production fintech systems to ML-powered tools — projects that solve real problems.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group relative h-[480px] rounded-xl overflow-hidden cursor-pointer shadow-md border border-amber-100 dark:border-amber-800/20" style={{ perspective: '1000px' }}>
                <div className="absolute inset-0 transition-all duration-500 ease-in-out" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(0deg)' }}>
                  <div className="w-full h-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-end">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute top-6 left-6 right-6">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map(t => (
                          <Badge key={t} className="bg-white/20 text-white text-xs backdrop-blur-sm">{t}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className="relative p-6">
                      <h3 className="text-white text-xl font-bold mb-1">{project.title}</h3>
                      <p className="text-amber-100 text-xs">{project.subtitle}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-white dark:bg-slate-800 p-5 flex flex-col justify-between opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-in-out overflow-y-auto">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-slate-900 dark:text-white font-bold text-lg">{project.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{project.subtitle}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{project.description}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-slate-900 dark:text-white mb-1">Technologies:</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map(t => <Badge key={t} variant="outline" className="text-xs border-amber-300 text-amber-700 dark:text-amber-300">{t}</Badge>)}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-slate-900 dark:text-white mb-1">Key Features:</h4>
                      <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                        {project.features.map((f, i) => (
                          <li key={i} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-3">
                      <Button variant="outline" className="w-full text-sm border-amber-400 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20">
                        <ExternalLink className="h-3.5 w-3.5 mr-2" /> View Project
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Experience</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Building production fintech systems and solving complex engineering challenges.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-8">
            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader>
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-xl">Junior Software Engineer</CardTitle>
                    <CardDescription className="text-lg">Baraka Fintech</CardDescription>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Dhaka, Bangladesh</p>
                  </div>
                  <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">Jun 2025 – Present</Badge>
                </div>
              </CardHeader>
              <CardContent><BulletList items={barakaBullets} /></CardContent>
            </Card>

            {/* Problem Solving */}
            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader>
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-xl">Competitive Programming</CardTitle>
                    <CardDescription className="text-lg">Codeforces & LeetCode</CardDescription>
                  </div>
                  <Badge variant="outline" className="border-amber-400 text-amber-600">250+ Problems Solved</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 dark:text-slate-300">
                  Active competitive programmer with 250+ problems solved across Codeforces and LeetCode, building strong algorithmic thinking and problem-solving skills applicable to real-world engineering challenges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Get In Touch</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Always open to discussing new opportunities, collaborations, or a chat about backend engineering and system design.
            </p>
          </div>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader>
                <CardTitle className="text-xl">Contact Information</CardTitle>
                <CardDescription>Feel free to reach out through any channel</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: <Mail className="h-5 w-5 text-amber-500" />, label: 'Email', value: 'mdkaisarulislam.kawshik@gmail.com', href: 'mailto:mdkaisarulislam.kawshik@gmail.com' },
                  { icon: <Phone className="h-5 w-5 text-amber-500" />, label: 'Phone', value: '+8801871294953', href: 'tel:+8801871294953' },
                  { icon: <Linkedin className="h-5 w-5 text-amber-500" />, label: 'LinkedIn', value: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/md-kaisarul-islam-7a510927a/' },
                  { icon: <Github className="h-5 w-5 text-amber-500" />, label: 'GitHub', value: 'GitHub Profile', href: 'https://github.com/kawshik244' },
                  { icon: <Code2 className="h-5 w-5 text-amber-500" />, label: 'Codeforces', value: 'Codeforces Profile', href: 'https://codeforces.com/profile/Kaisar244' },
                ].map(({ icon, label, value, href }) => (
                  <div key={label} className="flex items-center space-x-3">
                    {icon}
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{label}</p>
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-amber-600 transition-colors text-sm">{value}</a>
                    </div>
                  </div>
                ))}
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-amber-500" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">Location</p>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">Dhaka, Bangladesh</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-200 dark:border-amber-800/30">
              <CardHeader>
                <CardTitle className="text-xl">Let's Connect</CardTitle>
                <CardDescription>Open to opportunities in backend and full-stack development</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600 dark:text-slate-300">I'm currently interested in:</p>
                <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                  {['Backend Engineering (Java, Spring Boot)', 'Full-Stack Development', 'Fintech & Payment Systems', 'AI/ML Engineering', 'Remote & Cross-functional Teams'].map(item => (
                    <li key={item} className="flex items-center">
                      <span className="w-2 h-2 bg-amber-500 rounded-full mr-3" />{item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Button
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white"
                    onClick={() => window.open('mailto:mdkaisarulislam.kawshik@gmail.com?subject=Portfolio Inquiry', '_blank')}
                  >
                    <Mail className="h-4 w-4 mr-2" /> Send Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 dark:bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Md Kaisarul Islam</h3>
          <p className="text-stone-400 mb-6">Software Engineer · Java & Spring Boot · Fintech</p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="mailto:mdkaisarulislam.kawshik@gmail.com" className="text-stone-400 hover:text-white transition-colors"><Mail className="h-6 w-6" /></a>
            <a href="https://www.linkedin.com/in/md-kaisarul-islam-7a510927a/" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-white transition-colors"><Linkedin className="h-6 w-6" /></a>
            <a href="https://github.com/kawshik244" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-white transition-colors"><Github className="h-6 w-6" /></a>
          </div>
          <div className="border-t border-stone-800 pt-8">
            <p className="text-stone-400 text-sm">&copy; 2025 Md Kaisarul Islam. Built with React and Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App