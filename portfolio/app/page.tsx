'use client'

import { useState, useEffect } from 'react'
import { Mail, Download, Github, Linkedin, Phone, MapPin, Moon, Sun, Menu, X, ExternalLink } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function Portfolio() {
  const [mounted, setMounted] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold gradient-text">Chethana S</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
                <a href="#experience" className="hover:text-orange-500 transition-colors">Experience</a>
                <a href="#skills" className="hover:text-orange-500 transition-colors">Skills</a>
                <a href="#projects" className="hover:text-orange-500 transition-colors">Projects</a>
                <a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg hover:bg-orange-500/10 transition-colors"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              
              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 rounded-lg hover:bg-orange-500/10 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <a href="#about" className="block px-3 py-2 hover:text-orange-500 transition-colors">About</a>
                <a href="#experience" className="block px-3 py-2 hover:text-orange-500 transition-colors">Experience</a>
                <a href="#skills" className="block px-3 py-2 hover:text-orange-500 transition-colors">Skills</a>
                <a href="#projects" className="block px-3 py-2 hover:text-orange-500 transition-colors">Projects</a>
                <a href="#contact" className="block px-3 py-2 hover:text-orange-500 transition-colors">Contact</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-background to-orange-50 dark:from-gray-900 dark:via-background dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="mb-8">
              <img
                src="/chethana-photo.jpg"
                alt="Chethana S"
                className="w-40 h-40 rounded-full mx-auto object-cover border-4 border-orange-500"
              />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="gradient-text">Chethana S</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
              Lead QA Automation Engineer
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              5+ years of experience building automation frameworks from scratch, leading QA teams, 
              and driving quality engineering culture in enterprise environments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <a
                href="mailto:chethanasharaff@gmail.com"
                className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <Mail className="h-5 w-5" />
                Get In Touch
              </a>
              
              <a
                href="/Chethana_S_Resume.pdf"
                download="Chethana_S_Resume.pdf"
                className="flex items-center gap-2 border border-orange-500 text-orange-500 px-6 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition-colors"
              >
                <Download className="h-5 w-5" />
                Download Resume
              </a>
            </div>

            <div className="flex justify-center space-x-6">
              <a href="https://linkedin.com/in/chethana-s-68198017a" className="text-muted-foreground hover:text-orange-500 transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://github.com" className="text-muted-foreground hover:text-orange-500 transition-colors">
                <Github className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-xl text-muted-foreground">Professional Background & Expertise</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Lead QA Automation Engineer with 5 years of experience building automation frameworks from scratch, 
              leading QA teams, and driving quality engineering culture in enterprise environments. At Thomson Reuters, 
              designed and owned the full automation architecture for a real-time media platform — Python + Playwright + 
              POM + parallel execution — achieving 95% test coverage and enabling 99.8% uptime across 50+ global customers.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Led a team of 6 engineers at Capgemini, reducing manual testing effort by 60% and winning both the SPOT 
              and Path Finder Awards. Built an AI-powered log analysis tool that cut triage time from hours to 90 seconds. 
              Passionate about building quality systems that scale — not just writing tests.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-500">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-orange-500" />
                    <span>chethanasharaff@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-orange-500" />
                    <span>+91 9353824963</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-orange-500" />
                    <span>Bangalore, India</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-500">Key Achievements</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 95% test coverage across distributed systems</li>
                  <li>• 99.8% uptime for 50+ global customers</li>
                  <li>• 60% reduction in manual testing effort</li>
                  <li>• Built AI tool reducing triage time by 99%</li>
                  <li>• Led teams of 6+ engineers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
            <p className="text-xl text-muted-foreground">My Career Journey</p>
          </div>

          <div className="space-y-12">
            {/* Thomson Reuters */}
            <div className="bg-muted/5 p-8 rounded-lg border border-orange-500/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold">Lead QA Automation Engineer</h3>
                  <p className="text-orange-500 font-semibold">Thomson Reuters</p>
                </div>
                <div className="text-muted-foreground">
                  <p>Oct 2023 – Present</p>
                  <p>Bangalore, India</p>
                </div>
              </div>
              
              <ul className="space-y-2 text-muted-foreground mb-6">
                <li>• Owned and architected the full test automation infrastructure for WNEC (World News Express Client)</li>
                <li>• Reduced testing cycle time by 40% and achieved 95% test coverage across complex distributed systems</li>
                <li>• Designed REST API test framework validating communication protocols (SFTP, FTP, FTPS, SMB)</li>
                <li>• Deployed observability infrastructure using Prometheus, Grafana, Node Exporter, and cAdvisor</li>
                <li>• Maintained 99.8% uptime reliability across 50+ global customers</li>
                <li>• Built Microsoft Copilot Studio QA workflow automation tools</li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {['Python', 'Playwright', 'REST APIs', 'Jenkins', 'Prometheus', 'Grafana', 'Docker'].map((tech) => (
                  <span key={tech} className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Capgemini */}
            <div className="bg-muted/5 p-8 rounded-lg border border-orange-500/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold">QA Automation Engineer & Team Lead</h3>
                  <p className="text-orange-500 font-semibold">Capgemini</p>
                </div>
                <div className="text-muted-foreground">
                  <p>Nov 2020 – Sep 2023</p>
                  <p>Bangalore, India</p>
                </div>
              </div>
              
              <ul className="space-y-2 text-muted-foreground mb-6">
                <li>• Led a team of 6 QA automation engineers across multiple client accounts</li>
                <li>• Reduced manual testing effort by 60% through Selenium WebDriver + POM framework</li>
                <li>• Defined QA strategy across 8+ testing types (functional, regression, integration, API, performance)</li>
                <li>• Developed automated API test suites using REST Assured and Postman</li>
                <li>• Received SPOT Award for exceptional quality delivery and Path Finder Award</li>
                <li>• Managed sprint planning and cross-functional delivery with international stakeholders</li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {['Selenium', 'Java', 'Python', 'REST Assured', 'TestNG', 'Jenkins', 'GitLab CI'].map((tech) => (
                  <span key={tech} className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-muted/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
            <p className="text-xl text-muted-foreground">Technical Expertise</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-background p-6 rounded-lg border border-orange-500/10">
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript'].map((skill) => (
                  <span key={skill} className="bg-muted text-foreground px-3 py-1 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-background p-6 rounded-lg border border-orange-500/10">
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Automation Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {['Playwright', 'Selenium WebDriver', 'PyTest', 'TestNG', 'REST Assured', 'Postman'].map((skill) => (
                  <span key={skill} className="bg-muted text-foreground px-3 py-1 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-background p-6 rounded-lg border border-orange-500/10">
              <h3 className="text-xl font-semibold mb-4 text-orange-500">CI/CD & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                {['Jenkins', 'GitLab CI', 'Azure DevOps', 'Docker', 'Git', 'JIRA'].map((skill) => (
                  <span key={skill} className="bg-muted text-foreground px-3 py-1 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-background p-6 rounded-lg border border-orange-500/10">
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Cloud & Monitoring</h3>
              <div className="flex flex-wrap gap-2">
                {['Google Cloud', 'AWS', 'Prometheus', 'Grafana', 'Node Exporter', 'cAdvisor'].map((skill) => (
                  <span key={skill} className="bg-muted text-foreground px-3 py-1 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-background p-6 rounded-lg border border-orange-500/10">
              <h3 className="text-xl font-semibold mb-4 text-orange-500">AI & Analysis Tools</h3>
              <div className="flex flex-wrap gap-2">
                {['Claude AI', 'Microsoft Copilot', 'TestCraft NLP', 'Prompt Engineering'].map((skill) => (
                  <span key={skill} className="bg-muted text-foreground px-3 py-1 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-background p-6 rounded-lg border border-orange-500/10">
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Testing Types</h3>
              <div className="flex flex-wrap gap-2">
                {['API Testing', 'Performance Testing', 'Security Testing', 'Regression Testing', 'Integration Testing'].map((skill) => (
                  <span key={skill} className="bg-muted text-foreground px-3 py-1 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-muted-foreground">Key Technical Contributions</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Log Analyzer AI Tool */}
            <div className="bg-muted/5 p-8 rounded-lg border border-orange-500/10 hover:border-orange-500/30 transition-colors">
              <h3 className="text-2xl font-bold mb-4">Log Analyzer AI Tool</h3>
              <p className="text-muted-foreground mb-6">
                Designed and built an AI-powered log analysis tool using Claude Sonnet (Anthropic) capable of 
                processing 240,000+ characters per analysis. Reduced log analysis time from several hours to 60–90 seconds.
              </p>
              
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Key Features:</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>• 21+ analysis types including error detection and root cause analysis</li>
                  <li>• ESSO Token authentication for enterprise deployment</li>
                  <li>• PyInstaller packaging as portable executable</li>
                  <li>• Benefits QA, DevOps, Security, and Development teams</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Python', 'Claude AI', 'PyInstaller', 'ESSO Auth', 'Prompt Engineering'].map((tech) => (
                  <span key={tech} className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* WNEC Project */}
            <div className="bg-muted/5 p-8 rounded-lg border border-orange-500/10 hover:border-orange-500/30 transition-colors">
              <h3 className="text-2xl font-bold mb-4">WNEC - World News Express Client</h3>
              <p className="text-muted-foreground mb-6">
                Designed parallel execution architecture for concurrent test runs across 15+ broadcast standards. 
                Built data-driven test layer with dynamic test data management.
              </p>
              
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Achievements:</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>• 95% test coverage across distributed systems</li>
                  <li>• 99.8% uptime for 50+ global customers</li>
                  <li>• Protocol-level integration testing (SFTP, FTP, FTPS, SMB)</li>
                  <li>• Comprehensive observability with 15+ custom dashboards</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Python', 'Playwright', 'REST APIs', 'Prometheus', 'Grafana', 'Jenkins'].map((tech) => (
                  <span key={tech} className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* AXA Insurance */}
            <div className="bg-muted/5 p-8 rounded-lg border border-orange-500/10 hover:border-orange-500/30 transition-colors">
              <h3 className="text-2xl font-bold mb-4">AXA Insurance - Cloud Infrastructure QA</h3>
              <p className="text-muted-foreground mb-6">
                Built Selenium automation frameworks and API test suites for cloud infrastructure monitoring 
                and CRM workflow validation across ZOHO CRM and VTiger platforms.
              </p>
              
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Scope:</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>• Cloud infrastructure monitoring automation</li>
                  <li>• CRM workflow validation</li>
                  <li>• Multi-platform testing (ZOHO CRM / VTiger)</li>
                  <li>• End-to-end integration testing</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Selenium', 'Python', 'REST Assured', 'TestNG', 'Java', 'JIRA'].map((tech) => (
                  <span key={tech} className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-muted/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications</h2>
            <p className="text-xl text-muted-foreground">Professional Credentials</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Google Professional Cloud Architect',
              'Ethical Hacking/Penetration Testing & Bug Bounty Hunting',
              'Python for Data Science, AI & Development',
              'SDET: Coursera, Plural Sight',
              'Building in Microsoft Copilot Studio',
              'Lean Six Sigma Foundations- White Belt'
            ].map((cert) => (
              <div key={cert} className="bg-background p-6 rounded-lg border border-orange-500/10 text-center">
                <p className="font-medium">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-muted-foreground">Let's connect and discuss opportunities</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 dark:bg-orange-900 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">chethanasharaff@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 dark:bg-orange-900 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-muted-foreground">+91 9353824963</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 dark:bg-orange-900 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground">Bangalore, India</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 dark:bg-orange-900 p-3 rounded-lg">
                    <Linkedin className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium">LinkedIn</p>
                    <a href="https://linkedin.com/in/chethana-s-68198017a" className="text-orange-500 hover:text-orange-600">
                      linkedin.com/in/chethana-s-68198017a
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-muted/5 p-8 rounded-lg border border-orange-500/10">
                <h3 className="text-2xl font-semibold mb-6">Ready to Connect?</h3>
                <p className="text-muted-foreground mb-6">
                  I'm always interested in discussing new opportunities, innovative QA automation projects, 
                  and sharing knowledge about building quality systems that scale.
                </p>
                
                <div className="space-y-4">
                  <div className="bg-orange-50 dark:bg-orange-950 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                    <p className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Open for opportunities:</p>
                    <ul className="text-sm text-orange-700 dark:text-orange-300 space-y-1">
                      <li>• Lead QA Engineer positions</li>
                      <li>• QA Automation Architect roles</li>
                      <li>• Technical consulting projects</li>
                      <li>• Speaking engagements & workshops</li>
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="mailto:chethanasharaff@gmail.com"
                      className="flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      <Mail className="h-5 w-5" />
                      Send Email
                    </a>
                    
                    <a
                      href="https://linkedin.com/in/chethana-s-68198017a"
                      className="flex items-center justify-center gap-2 border border-orange-500 text-orange-500 px-6 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/5 border-t border-orange-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold gradient-text mb-4">Chethana S</h3>
            <p className="text-muted-foreground mb-6">Lead QA Automation Engineer</p>
            
            <div className="flex justify-center space-x-6 mb-8">
              <a href="mailto:chethanasharaff@gmail.com" className="text-muted-foreground hover:text-orange-500 transition-colors">
                <Mail className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com/in/chethana-s-68198017a" className="text-muted-foreground hover:text-orange-500 transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://github.com" className="text-muted-foreground hover:text-orange-500 transition-colors">
                <Github className="h-6 w-6" />
              </a>
            </div>
            
            <p className="text-sm text-muted-foreground">
              © 2026 Chethana S. Built with Next.js and deployed on Vercel.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
