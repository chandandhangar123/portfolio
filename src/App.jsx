import React from "react";

const skills = [
  {
    number: "01",
    title: "Linux",
    details:
      "Commands, file and directory management, permissions, users and groups, services, logs, and basic networking.",
  },
  {
    number: "02",
    title: "Containers",
    details:
      "Docker images, containers, Dockerfiles, port mapping, Docker Hub, volumes, bind mounts, and bridge networking.",
  },
  {
    number: "03",
    title: "Cloud",
    details: "AWS fundamentals across EC2, S3, IAM, VPC, and CloudWatch.",
  },
  {
    number: "04",
    title: "CI/CD & version control",
    details: "CI/CD concepts, Jenkins fundamentals, Git, and GitHub.",
  },
  {
    number: "05",
    title: "Web & build tools",
    details: "Nginx, npm, Maven, and basic shell scripting.",
  },
  {
    number: "06",
    title: "Orchestration & networking",
    details:
      "Docker Compose, YAML configuration, Kubernetes fundamentals, HTTP/HTTPS, IP addressing, DNS, and ports.",
  },
];

const projects = [
  {
    number: "01",
    title: "Containerized React web application",
    description:
      "Created a multi-stage Dockerfile using Node.js and Nginx, built a Docker image, and ran the application in a container with port mapping. Practiced pushing and pulling the image through Docker Hub.",
    tags: ["Docker", "Node.js", "Nginx", "Docker Hub"],
  },
  {
    number: "02",
    title: "Docker storage & networking",
    description:
      "Practiced bind mounts and named volumes for persistent Nginx logs, created bridge networks, and tested container-to-container communication using container names.",
    tags: ["Volumes", "Bridge networks", "Nginx"],
  },
  {
    number: "03",
    title: "Docker Compose / YAML practice",
    description:
      "Worked with a Docker Compose YAML file to define and run a containerized web service.",
    tags: ["Docker Compose", "YAML"],
  },
];

const contactLinks = [
  {
    label: "Email",
    value: "chandandhangar345@gmail.com",
    href: "mailto:chandandhangar345@gmail.com",
  },
  {
    label: "Phone",
    value: "+91 7879375135",
    href: "tel:+917879375135",
  },
  {
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://linkedin.com/in/chandan-dhangar-921148363",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Chandan Dhangar home">
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <defs>
                <linearGradient id="logo-gradient" x1="4" y1="4" x2="37" y2="38">
                  <stop stopColor="#17233c" />
                  <stop offset="1" stopColor="#315d8c" />
                </linearGradient>
              </defs>
              <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#logo-gradient)" />
              <rect x="1.5" y="1.5" width="37" height="37" rx="10.5" stroke="white" strokeOpacity=".12" />
              <text
                x="6"
                y="26"
                fill="white"
                fontFamily="Arial, sans-serif"
                fontSize="16"
                fontWeight="700"
                letterSpacing="-1.4"
              >
                CD
              </text>
              <path d="M27 13h4v4" stroke="#8cc7f5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="31" cy="13" r="2" fill="#8cc7f5" />
            </svg>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s connect <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="availability">
              <span className="availability-dot" />
              Aspiring DevOps &amp; Cloud Professional
            </p>
            <h1>
              Building a stronger foundation for the <span>cloud.</span>
            </h1>
            <p className="hero-description">
              I&apos;m Chandan, a B.Com (Computer Application) student learning
              to build, containerize, and run reliable web applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a
                className="button button-secondary"
                href="/Chandan_Dhangar_Professional_DevOps_Resume.pdf"
                download
              >
                Download resume
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="download-icon"
                >
                  <path d="M10 3.75v8.5m0 0 3.25-3.25M10 12.25 6.75 9M4.75 13.75v2.5h10.5v-2.5" />
                </svg>
              </a>
            </div>
            <div className="hero-location">
              <span className="location-mark" aria-hidden="true">
                +
              </span>
              Harda, Madhya Pradesh, India
            </div>
          </div>

          <div className="hero-visual" aria-label="DevOps workflow illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="terminal-card">
              <div className="terminal-top">
                <div className="terminal-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span>chandan@cloud: ~</span>
                <span className="terminal-lock" aria-hidden="true">
                  ◇
                </span>
              </div>
              <div className="terminal-content">
                <p>
                  <span className="terminal-prompt">$</span> whoami
                </p>
                <p className="terminal-output">devops-learner</p>
                <p>
                  <span className="terminal-prompt">$</span> docker ps
                </p>
                <div className="terminal-row">
                  <span className="terminal-status" />
                  <span>web-app</span>
                  <span className="terminal-row-state">running</span>
                </div>
                <p className="terminal-command">
                  <span className="terminal-prompt">$</span>{" "}
                  <span className="terminal-cursor" />
                </p>
              </div>
              <div className="terminal-footer">
                <span>BUILD</span>
                <span>SHIP</span>
                <span>LEARN</span>
              </div>
            </div>
            <div className="floating-chip chip-docker">
              <span className="chip-symbol">▦</span>
              Docker
            </div>
            <div className="floating-chip chip-aws">
              <span className="chip-symbol">☁</span>
              AWS
            </div>
            <div className="visual-caption">
              <span className="caption-line" />
              Learning by building
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" />
            Scroll to explore
          </a>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-label">
            <p className="eyebrow">01 / A little about me</p>
            <span className="about-mark" aria-hidden="true">
              CD
            </span>
          </div>
          <div className="about-copy">
            <h2>
              Curious about how software gets from <span>code to cloud.</span>
            </h2>
            <p>
              I&apos;m pursuing DevOps and AWS training alongside my B.Com in
              Computer Applications. My hands-on practice so far includes
              Linux administration fundamentals, Docker, Git/GitHub, and cloud
              concepts.
            </p>
            <p>
              I enjoy learning by building and running containerized
              applications, then exploring how storage, networking, and
              automation fit together. I&apos;m eager to begin a career in
              DevOps or cloud and keep growing through practical work.
            </p>
            <div className="about-facts">
              <div>
                <span className="fact-label">Currently studying</span>
                <span className="fact-value">B.Com (Computer Application)</span>
              </div>
              <div>
                <span className="fact-label">Based in</span>
                <span className="fact-value">Madhya Pradesh, India</span>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="02 / What I'm learning"
              title="Tools & technologies"
              description="A practical foundation in the tools and concepts that power modern infrastructure."
            />
            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.number}>
                  <span className="skill-number">{skill.number}</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.details}</p>
                  <span className="skill-accent" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionHeading
            eyebrow="03 / Learning by doing"
            title="Practical projects"
            description="Hands-on exercises that have helped turn concepts into working practice."
          />
          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-symbol" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="journey-section">
          <div className="section-wrap journey-grid">
            <div>
              <SectionHeading
                eyebrow="04 / The journey so far"
                title="Training & education"
              />
              <div className="timeline">
                <article className="timeline-item">
                  <span className="timeline-dot" />
                  <div>
                    <p className="timeline-date">In progress</p>
                    <h3>AWS &amp; DevOps Training</h3>
                    <p>Vector Skills Academy, Bhopal</p>
                  </div>
                </article>
                <article className="timeline-item">
                  <span className="timeline-dot" />
                  <div>
                    <p className="timeline-date">June 2024 — May 2027</p>
                    <h3>B.Com (Computer Application)</h3>
                    <p>Sagar College, Bhopal · Pursuing</p>
                  </div>
                </article>
              </div>
            </div>
            <aside className="language-card">
              <p className="eyebrow">Beyond the terminal</p>
              <h3>Communication</h3>
              <p>Languages I speak</p>
              <div className="language-list">
                <span>Hindi</span>
                <span>English</span>
              </div>
              <div className="language-decoration" aria-hidden="true">
                CD<span>.</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-intro">
            <p className="eyebrow">05 / Let&apos;s connect</p>
            <h2>
              Good things start with a <span>conversation.</span>
            </h2>
            <p>
              I&apos;m looking forward to learning, collaborating, and taking
              the next step in my DevOps journey.
            </p>
          </div>
          <div className="contact-details">
            {contactLinks.map((item) => (
              <a
                className="contact-link"
                href={item.href}
                key={item.label}
                target={item.label === "LinkedIn" ? "_blank" : undefined}
                rel={item.label === "LinkedIn" ? "noreferrer" : undefined}
              >
                <span className="contact-label">{item.label}</span>
                <span className="contact-value">{item.value}</span>
                <ArrowIcon />
              </a>
            ))}
          </div>
          <div className="contact-bottom">
            <span>Chandan Dhangar</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <span>© {new Date().getFullYear()} Chandan Dhangar</span>
          <span>Built with curiosity &amp; React</span>
        </div>
      </footer>
    </>
  );
}

export default App;
