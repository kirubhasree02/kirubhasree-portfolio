
import { useEffect } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Code2,
  BrainCircuit,
  Database,
  Globe,
  Menu,
  X,
  ExternalLink,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  Terminal,
  BookOpen,
  Quote
} from 'lucide-react'

import './styles/global.css'

/* =========================
   PROJECT DATA
========================= */

const projects = [
  {
    number: '01',
    title: 'MemTrace AI',
    category: 'Agentic AI · Context Memory',
    description:
      'An intelligent context-memory system designed to manage long-running AI conversations through KEEP, COMPRESS and DISCARD decisions, with version history and memory retrieval.',
    tags: ['Python', 'Flask', 'SQLite', 'React', 'AI'],
    link: 'https://github.com/kirubhasree02/memtrace-ai',
    featured: true
  },
  {
    number: '02',
    title: 'ModaSnap AI',
    category: 'Computer Vision · Fashion Technology',
    description:
      'An AI-powered fashion design and material detection application that explores clothing materials and supports fashion design through image-based interaction.',
    tags: ['Python', 'OpenCV', 'CNN', 'AI'],
    link: 'https://github.com/kirubhasree02/modasnap-ai'
  },
  {
    number: '03',
    title: 'KnowFlow AI',
    category: 'Knowledge Management · AI',
    description:
      'An AI-assisted knowledge and troubleshooting platform with a knowledge base, incident management and structured technical information.',
    tags: ['Flask', 'React', 'SQLite', 'REST API'],
    link: 'https://github.com/kirubhasree02/KnowFlow-AI'
  },
  {
    number: '04',
    title: 'AI Interior Design',
    category: 'Generative AI · Interior Design',
    description:
      'An AI interior design application exploring room transformations through image input, text and voice-based interaction.',
    tags: ['Python', 'Flask', 'OpenCV', 'TensorFlow']
  },
  {
    number: '05',
    title: 'Return Analyzer AI',
    category: 'AI · Data Analysis',
    description:
      'An AI-powered review analysis application that classifies reviews and recommends whether a product should be kept or returned.',
    tags: ['FastAPI', 'WebSockets', 'AI', 'Analysis'],
    link: 'https://github.com/kirubhasree02/return_analyzer-ai'
  }
]

/* =========================
   SKILLS DATA
========================= */

const skillGroups = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'Java', 'C', 'JavaScript', 'SQL']
  },
  {
    title: 'AI & Data',
    icon: BrainCircuit,
    skills: [
      'Machine Learning',
      'CNN',
      'OpenCV',
      'Generative AI',
      'Ollama',
      'RAG',
      'LLM Prompt Engineering'
    ]
  },
  {
    title: 'Web Development',
    icon: Globe,
    skills: [
      'React',
      'HTML',
      'CSS',
      'Node.js',
      'Express',
      'Flask',
      'FastAPI',
      'REST APIs'
    ]
  },
  {
    title: 'Database & Tools',
    icon: Database,
    skills: [
      'MySQL',
      'SQLite',
      'MongoDB',
      'Git',
      'GitHub',
      'VS Code',
      'PostgreSQL',
      'Docker',
      'Linux'
    ]
  }
]

/* =========================
   EXPERIENCE DATA
========================= */

const internships = [
  {
    role: 'Advanced Generative AI Internship Programme',
    organization: 'Bharat Space Education Research Centre (BSERC)',
    year: 'November 2026 · 15 Days',
    description:
      'Completed an Advanced Generative AI internship programme, practising prompt engineering and exploring AI agents and tool use.'
  },
  {
    role: 'MERN Stack Development Internship',
    organization: 'Gateway Software Solutions · Coimbatore',
    year: 'May 2026 · 15 Days',
    description:
      'Built a Task Manager application with JWT authentication, CRUD operations, filtering, search and a statistics dashboard.'
  }
]

/* =========================
   SECTION LABEL
========================= */

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-line" />
      <span>{children}</span>
    </div>
  )
}

/* =========================
   NAVIGATION
========================= */

function Navbar() {
  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Reading', '#about-more'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Achievements', '#achievements'],
    ['Resume', '#resume'],
    ['Quotes', '#quotes'],
    ['Contact', '#contact']
  ]

  return (
    <header className="navbar">
      <a className="brand" href="#home">
    
      </a>

      <nav className="nav-links">
        {links.map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <a className="nav-contact" href="#contact">
        LET'S CONNECT <ArrowUpRight size={15} />
      </a>

      <details className="mobile-menu">
        <summary>
          <Menu className="menu-open" />
          <X className="menu-close" />
        </summary>

        <nav>
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </details>
    </header>
  )
}

/* =========================
   HOME / HERO
========================= */

function Hero() {
  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>

      <div className="hero-shade" />
      <div className="hero-grain" />

      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </div>

        <p className="hero-intro">HELLO, I'M</p>

        <h1>
          Kirubha<span>sree</span>
        </h1>

        <h2>AI & DATA SCIENCE STUDENT</h2>

        <p className="hero-description">
          Exploring the intersection of artificial intelligence,
          creative technology and meaningful digital experiences.
        </p>

        <div className="hero-actions">
          <a className="button-primary" href="#projects">
            EXPLORE MY WORK <ArrowUpRight size={17} />
          </a>

          <a className="button-outline" href="#contact">
            GET IN TOUCH
          </a>
        </div>

        <div className="hero-bottom-note">
          <span>BASED IN INDIA</span>
          <span className="hero-note-line" />
          <span>BUILDING WITH PURPOSE</span>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>

      <div className="hero-index">01 / 09</div>
    </section>
  )
}

/* =========================
   ABOUT VIDEO
========================= */

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container">
        <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>

        <div className="about-grid">
          <div className="about-visual">
            <video
              className="about-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source
                src="/videos/about-video%20(2).mp4"
                type="video/mp4"
              />
            </video>

            <div className="about-visual-overlay" />
          </div>

          <div className="about-copy">
            <p className="small-kicker">
              CURIOUS MIND. CREATIVE BUILDER.
            </p>

            <h2>
              Turning ideas into
              <span className="accent-text">
                {' '}intelligent experiences.
              </span>
            </h2>

            <p>
              I'm Kirubhasree, a third-year Artificial Intelligence and
              Data Science student at Dr. N.G.P. Institute of Technology.
              I enjoy exploring how technology can solve practical
              problems and create useful experiences.
            </p>

            <p>
              My interests include AI, machine learning, full-stack
              development and building projects that combine technical
              thinking with creativity. I believe in learning by building,
              experimenting and improving every day.
            </p>

            <div className="about-facts">
              <div>
                <span className="fact-number">03</span>
                <span className="fact-label">YEAR STUDENT</span>
              </div>

              <div>
                <span className="fact-number">AI</span>
                <span className="fact-label">CORE INTEREST</span>
              </div>

              <div>
                <span className="fact-number">∞</span>
                <span className="fact-label">IDEAS TO BUILD</span>
              </div>
            </div>

            <a className="text-link" href="#contact">
              LET'S CONNECT <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* =========================
   A LITTLE MORE THAN RESUME
========================= */

function AboutMore() {
  return (
    <section className="section about-more-section" id="about-more">
      <div className="section-container">
        <SectionLabel number="02">A LITTLE MORE THAN THE RÉSUMÉ</SectionLabel>

        <div className="about-more-intro">
          <h2 className="section-title">
            About <span className="accent-text">me.</span>
          </h2>

          <p className="about-more-description">
            Code and coursework fill most of my days. This page is about
            the rest: what I read, the words I keep close, and how I like
            to work.
          </p>
        </div>

        <div className="reading-layout">
          <div className="reading-image-column">
            <div className="book-artwork">
              <div className="book-object">
                <div className="book-spine">A QUIET COLLECTION</div>

                <div className="book-front">
                  <div className="book-cover-title">
                    The Art
                    <br />
                    of Being
                    <br />
                    Alone
                  </div>

                  <svg
                    className="book-cover-illustration"
                    viewBox="0 0 300 350"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Illustration of a tree beneath a crescent moon"
                  >
                    <defs>
                      <linearGradient
                        id="bookSky"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#30202b" />
                        <stop offset="100%" stopColor="#100d11" />
                      </linearGradient>
                    </defs>

                    <rect
                      x="0"
                      y="0"
                      width="300"
                      height="350"
                      fill="url(#bookSky)"
                    />

                    <circle
                      cx="225"
                      cy="76"
                      r="35"
                      fill="#e6cdb5"
                    />

                    <circle
                      cx="242"
                      cy="65"
                      r="34"
                      fill="#30202b"
                    />

                    <path
                      d="M0 260 Q80 220 140 250 T300 225 L300 350 L0 350 Z"
                      fill="#21151b"
                    />

                    <path
                      d="M150 300 L150 180
                         M150 220 L90 155
                         M150 205 L210 135
                         M150 175 L140 115
                         M100 165 L65 125
                         M200 145 L245 100
                         M140 120 L105 85
                         M210 135 L230 170
                         M90 155 L50 175
                         M150 240 L110 220
                         M150 250 L195 220"
                      stroke="#a58a76"
                      strokeWidth="5"
                      strokeLinecap="round"
                      fill="none"
                    />

                    <path
                      d="M150 300 L145 350 L165 350 L155 300"
                      fill="#39242a"
                    />

                    <circle cx="65" cy="78" r="2" fill="#e3c5a7" />
                    <circle cx="45" cy="112" r="1.5" fill="#e3c5a7" />
                    <circle cx="110" cy="50" r="2" fill="#e3c5a7" />
                    <circle cx="265" cy="150" r="2" fill="#e3c5a7" />
                    <circle cx="235" cy="195" r="1.5" fill="#e3c5a7" />
                  </svg>

                  <div className="book-cover-author">
                    REFLECTIONS ON SOLITUDE
                  </div>
                </div>
              </div>

              <div className="book-caption">
                <strong>The Art of Being Alone</strong>
                <span>MY FAVOURITE BOOK · A QUIET REMINDER</span>
              </div>
            </div>
          </div>

          <div className="reading-copy">
            <div className="reading-section-label">
              <span className="reading-letter">A</span>
              <span>OFF THE KEYBOARD</span>
            </div>

            <h3>I am happiest with a book in my hands</h3>

            <p>
              When I am not coding or studying, I am reading. Books are
              where I slow down, think clearly and work out what I actually
              believe. I like writing that makes me stay with one idea
              for a while instead of rushing to the next thing.
            </p>

            <p>
              My favourite book is <strong>The Art of Being Alone</strong>.
              It stays with me because it makes solitude feel like a
              strength and not a gap. Much of my best thinking, and my
              most focused work, happens in that kind of quiet.
            </p>

            <p>
              It is the same habit as my late-evening reading of papers
              and documentation: <em>give an idea enough time and it
              usually opens up.</em>
            </p>

            <div className="reading-signature">
              <span className="reading-signature-line" />
              <span>THOUGHTS, BOOKS & QUIET MOMENTS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* =========================
   SKILLS
========================= */

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-container">
        <SectionLabel number="03">MY TOOLKIT</SectionLabel>

        <div className="section-heading-row">
          <h2 className="section-title">
            Skills & <span className="accent-text">technologies.</span>
          </h2>

          <p className="section-subtitle">
            Technologies I use to learn, experiment and bring ideas to life.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <Icon size={21} />
                  </span>

                  <span className="skill-number">0{index + 1}</span>
                </div>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map(skill => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* =========================
   PROJECTS
========================= */

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-container">
        <SectionLabel number="04">SELECTED WORK</SectionLabel>

        <div className="section-heading-row">
          <h2 className="section-title">
            Projects that <span className="accent-text">define me.</span>
          </h2>

          <p className="section-subtitle">
            A selection of ideas, experiments and applications I've worked on.
          </p>
        </div>

        <div className="projects-list">
          {projects.map(project => (
            <article
              className={`project-row ${
                project.featured ? 'project-featured' : ''
              }`}
              key={project.number}
            >
              <div className="project-number">{project.number}</div>

              <div className="project-main">
                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="project-action">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <ArrowUpRight size={23} />
                  </a>
                ) : (
                  <span className="project-private-label">PROJECT</span>
                )}
              </div>
            </article>
          ))}
        </div>

        <a
          className="all-projects-link"
          href="https://github.com/kirubhasree02"
          target="_blank"
          rel="noreferrer"
        >
          EXPLORE MORE ON GITHUB <ExternalLink size={15} />
        </a>
      </div>
    </section>
  )
}

/* =========================
   EXPERIENCE & EDUCATION
========================= */

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-container">
        <SectionLabel number="05">THE JOURNEY SO FAR</SectionLabel>

        <div className="section-heading-row">
          <h2 className="section-title">
            Learning through <span className="accent-text">experience.</span>
          </h2>

          <p className="section-subtitle">
            Opportunities that help me grow as a developer and technology learner.
          </p>
        </div>

        <div className="experience-grid">
          <div className="experience-column">
            <div className="column-heading">
              <BriefcaseBusiness size={19} />
              <h3>INTERNSHIPS</h3>
            </div>

            {internships.map((item, index) => (
              <article className="timeline-card" key={item.organization}>
                <span className="timeline-index">0{index + 1}</span>
                <p className="timeline-year">{item.year}</p>
                <h4>{item.role}</h4>
                <p className="timeline-organization">{item.organization}</p>
                <p className="timeline-description">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="experience-column">
            <div className="column-heading">
              <GraduationCap size={20} />
              <h3>EDUCATION</h3>
            </div>

            <article className="timeline-card">
              <span className="timeline-index">01</span>
              <p className="timeline-year">2024 — 2028</p>
              <h4>B.Tech – Artificial Intelligence & Data Science</h4>
              <p className="timeline-organization">
                Dr. N.G.P. Institute of Technology
              </p>
              <p className="timeline-description">
                Undergraduate student exploring AI, data science and software
                development.
              </p>
              <p>CGPA: 8.63 / 10</p>
            </article>

            <article className="timeline-card">
              <span className="timeline-index">02</span>
              <p className="timeline-year">SCHOOL EDUCATION</p>
              <h4>TNSS Gandhi Vidhyalaya Matric Higher Secondary School</h4>
              <p className="timeline-description">
                Class 12 — 85.6% · Class 10 — 94.6%
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

/* =========================
   ACHIEVEMENTS
========================= */

function Achievements() {
  return (
    <section className="section achievements-section" id="achievements">
      <div className="section-container">
        <SectionLabel number="06">MILESTONES</SectionLabel>

        <h2 className="section-title">
          Small wins. <span className="accent-text">Big motivation.</span>
        </h2>

        <div className="achievement-grid">
          <article className="achievement-card">
            <Code2 size={25} />
            <span className="achievement-value">400+</span>
            <h3>LeetCode Problems</h3>
            <p>Consistent practice in programming and problem solving.</p>
            <a
              href="https://leetcode.com/u/kiru_48/"
              target="_blank"
              rel="noreferrer"
            >
              VIEW PROFILE <ArrowUpRight size={14} />
            </a>
          </article>

          <article className="achievement-card">
            <Award size={25} />
            <span className="achievement-value">ZEN AI</span>
            <h3>Hackathon</h3>
            <p>Participant in a hackathon focused on AI innovation.</p>
          </article>

          <article className="achievement-card">
            <Sparkles size={25} />
            <span className="achievement-value">AI</span>
            <h3>Continuous Learning</h3>
            <p>Exploring artificial intelligence and emerging technologies.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

/* =========================
   RESUME
========================= */

function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="resume-container">
        <div className="resume-left">
          <SectionLabel number="07">BACKGROUND</SectionLabel>

          <h2>
            My <span>Resume</span>
          </h2>

          <p>
            Education, experience, projects and the skills I've built
            along the way.
          </p>

          <a
            className="resume-download"
            href="/resume/Kirubhasree_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            VIEW FULL RESUME <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="resume-right">
          <details className="resume-item" open>
            <summary>
              <h3>Education</h3>
              <span className="resume-chevron">⌄</span>
            </summary>

            <div className="resume-details">
              <article>
                <h4>Dr. N.G.P. Institute of Technology</h4>
                <p className="resume-meta">
                  B.Tech, Artificial Intelligence & Data Science · 2024–2028
                </p>
                <p>CGPA: 8.63 / 10</p>
              </article>

              <article>
                <h4>TNSS Gandhi Vidhyalaya Matric Higher Sec School</h4>
                <p className="resume-meta">Class 12 · 2023–2024</p>
                <p>Percentage: 85.6%</p>
                <p className="resume-meta">Class 10 · 2021–2022</p>
                <p>Percentage: 94.6%</p>
              </article>
            </div>
          </details>

          <details className="resume-item">
            <summary>
              <h3>Work Experience</h3>
              <span className="resume-chevron">⌄</span>
            </summary>

            <div className="resume-details">
              <article>
                <h4>Advanced Generative AI Internship Programme</h4>
                <p className="resume-meta">
                  Bharat Space Education Research Centre (BSERC) · Nov 2026 · 15 Days
                </p>
                <ul>
                  <li>Completed an Advanced Generative AI internship programme.</li>
                  <li>Practised zero-shot, few-shot and structured prompting.</li>
                  <li>Explored AI agents and tool/API calling.</li>
                </ul>
              </article>

              <article>
                <h4>MERN Stack Intern</h4>
                <p className="resume-meta">
                  Gateway Software Solutions · Coimbatore · May 2026 · 15 Days
                </p>
                <ul>
                  <li>Built a Task Manager application with JWT authentication.</li>
                  <li>Implemented CRUD operations, filtering, search and a statistics dashboard.</li>
                  <li>Prepared an internship project report.</li>
                </ul>
              </article>
            </div>
          </details>

          <details className="resume-item">
            <summary>
              <h3>Selected Projects</h3>
              <span className="resume-chevron">⌄</span>
            </summary>

            <div className="resume-details">
              <article>
                <h4>KnowFlow AI — Knowledge Management Platform</h4>
                <p className="resume-meta">
                  Python · Flask · React · SQLite · REST API
                </p>
                <p>
                  Built an AI-assisted knowledge and troubleshooting platform
                  with a knowledge base and incident management.
                </p>
              </article>

              <article>
                <h4>MemTrace AI — Memory Layer for Long-Running AI Agents</h4>
                <p className="resume-meta">
                  Python · Flask · React · SQLite · Ollama
                </p>
                <p>
                  Built a memory system that scores and manages memories through
                  keep, compress and discard decisions, with retrieval and
                  restorable version history. A five-query test reduced
                  context size by 38.47%.
                </p>
              </article>

              <article>
                <h4>ModaSnap — Material Detection & Costume Design</h4>
                <p className="resume-meta">
                  Python · OpenCV · CNN · OpenAI API
                </p>
                <p>
                  Developed a web app that detects material with a CNN and
                  generates matching costume designs through the OpenAI API.
                </p>
              </article>

              <article>
                <h4>Return Analyzer</h4>
                <p className="resume-meta">
                  FastAPI · WebSockets · HTTPX · Uvicorn
                </p>
                <p>
                  Built a chatbot that analyses product reviews and recommends
                  whether to return or keep a product.
                </p>
              </article>
            </div>
          </details>

          <details className="resume-item">
            <summary>
              <h3>Technical Skills</h3>
              <span className="resume-chevron">⌄</span>
            </summary>

            <div className="resume-details resume-skills">
              <article>
                <h4>Languages</h4>
                <p>Python, Java, C, SQL, JavaScript</p>
              </article>

              <article>
                <h4>Web & Frameworks</h4>
                <p>
                  HTML, CSS, React, Node.js, Express, Flask, FastAPI, REST APIs
                </p>
              </article>

              <article>
                <h4>AI & Data</h4>
                <p>
                  Machine Learning, OpenCV, TensorFlow, CNN, OpenAI API,
                  MongoDB, SQLite
                </p>
              </article>

              <article>
                <h4>Core & Tools</h4>
                <p>
                  Data Structures & Algorithms, DBMS, OOP, Git, GitHub,
                  VS Code, Google Colab
                </p>
              </article>
            </div>
          </details>

          <details className="resume-item">
            <summary>
              <h3>Certifications & Achievements</h3>
              <span className="resume-chevron">⌄</span>
            </summary>

            <div className="resume-details">
              <ul>
                <li>
                  NPTEL — Artificial Intelligence: Concepts and Techniques
                  (Elite Certificate, 67%)
                </li>
                <li>
                  NPTEL — Human Computer Interaction (Elite Certificate, 95%)
                </li>
                <li>MongoDB University — MongoDB for Developers</li>
                <li>
                  Pinesphere — Full Stack Development with Python and Django
                </li>
                <li>400+ problems solved on LeetCode</li>
                <li>Participant, ZEN AI Hackathon</li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}

/* =========================
   QUOTES
========================= */

function Quotes() {
  return (
    <section className="section quotes-section" id="quotes">
      <div className="section-container">
        <SectionLabel number="08">WORDS I COME BACK TO</SectionLabel>

        <div className="quotes-heading">
          <h2 className="section-title">
            Words that <span className="accent-text">stay.</span>
          </h2>

          <p className="quotes-intro">
            I read a lot of quotes, and a few of them turned into working rules.
          </p>
        </div>

        <div className="featured-quote">
          <Quote className="featured-quote-icon" size={32} />

          <blockquote>
            "Arise, awake, and stop not till the goal is reached."
          </blockquote>

          <p>SWAMI VIVEKANANDA</p>
        </div>

        <div className="quote-grid">
          <article className="quote-card">
            <span className="quote-number">01</span>

            <blockquote>
              "The best way to predict the future is to invent it."
            </blockquote>

            <p>ALAN KAY</p>
          </article>

          <article className="quote-card">
            <span className="quote-number">02</span>

            <blockquote>
              "Make it work, make it right, make it fast."
            </blockquote>

            <p>KENT BECK</p>
          </article>

          <article className="quote-card">
            <span className="quote-number">03</span>

            <blockquote>
              "Programs must be written for people to read, and only
              incidentally for machines to execute."
            </blockquote>

            <p>ABELSON & SUSSMAN</p>
          </article>
        </div>
      </div>
    </section>
  )
}

/* =========================
   CONTACT
========================= */

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">
        <SectionLabel number="09">LET'S BUILD SOMETHING</SectionLabel>

        <div className="contact-content">
          <p className="small-kicker">HAVE AN IDEA OR AN OPPORTUNITY?</p>

          <h2>
            Let's make
            <br />
            something <span className="accent-text">meaningful.</span>
          </h2>

          <p className="contact-description">
            I'm always open to connecting, learning, collaborating
            and exploring opportunities in technology.
          </p>

          <a
            className="contact-email"
            href="mailto:kirubhasreeganesan28@gmail.com"
          >
            kirubhasreeganesan28@gmail.com <ArrowUpRight size={20} />
          </a>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/kirubhasree-g-050555331/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} /> LINKEDIN
            </a>

            <a
              href="https://github.com/kirubhasree02"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GITHUB
            </a>

            <a
              href="https://leetcode.com/u/kiru_48/"
              target="_blank"
              rel="noreferrer"
            >
              <Terminal size={17} /> LEETCODE
            </a>
          </div>
        </div>

        <footer className="footer">
          <a className="brand footer-brand" href="#home">
            K<span> G</span>
          </a>

          <p>DESIGNED & BUILT WITH CURIOSITY.</p>

          <a href="#home" className="back-to-top">
            BACK TO TOP <ArrowUpRight size={14} />
          </a>

          <span className="copyright">© 2026 KIRUBHASREE</span>
        </footer>
      </div>
    </section>
  )
}

/* =========================
   MAIN APP
========================= */

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll(
      '.section, .project-row, .skill-card, .timeline-card, .achievement-card'
    ).forEach(element => {
      element.classList.add('reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />

        <div className="portfolio-background">
          <AboutMore />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Resume />
          <Quotes />
          <Contact />
        </div>
      </main>
    </>
  )
}

export default App
