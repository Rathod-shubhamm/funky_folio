import { Download } from "lucide-react";
import VoiceOps from "./components/VoiceOps";
import CareerMode from "./components/CareerMode";
import HeroAvatar from "./components/HeroAvatar";
import ServicesSection from "./components/ServicesSection";
import WorkSlider from "./components/WorkSlider";
import FieldOpsSection from "./components/FieldOpsSection";

const resume = "/Shubham-Rathod-Resume.pdf";
const impact = [
  "4 enterprise clients",
  "10+ country lines",
  "~13K calls evaluated",
  "NumPy contributor",
  "AWS certified",
];

const work = [
  {
    code: "AGT",
    title: "Agentic Systems",
    tags: ["Python", "Orchestration", "LLMs", "RAG"],
    color: "#f04d3c",
    href: "/work/agentic-systems",
    image: "/agt-preview.png",
  },
  {
    code: "CNT",
    title: "AI Content Infra",
    tags: ["Automation", "Pipelines", "Generation"],
    color: "#9499ff",
    href: "/work/ai-content-infrastructure",
    image: "/cnt-preview.png",
  },
  {
    code: "DAT",
    title: "Data Intelligence Systems",
    tags: ["ETL", "SQL", "Analytics", "BigQuery"],
    color: "#ffae00",
    href: "/work/data-intelligence-systems",
  },
  {
    code: "VIS",
    title: "Computer Vision",
    tags: ["YOLOv8", "OpenCV", "Inference"],
    color: "#8aff70",
    href: "/work/computer-vision",
    video: "/homepagevideo.mp4", // Add your video file to public/vis-demo.mp4
  },
] as const;

const services = [
  {
    code: "RAG",
    date: "11-20-23",
    title: "RAG Systems",
    skills: ["Vector DBs", "Embeddings", "LlamaIndex", "LangChain", "Retrieval", "Chunking"],
    route: ["VEC", "EMB", "QNA"],
    color: "#f04d3c",
  },
  {
    code: "AGT",
    date: "03-20-24",
    title: "AI Agents",
    skills: ["Autogen", "CrewAI", "Tool Use", "Reasoning", "n8n", "Workflows"],
    route: ["AUT", "LOG", "ACT"],
    color: "#ffae00",
  },
  {
    code: "LLM",
    date: "08-20-23",
    title: "LLM Applications",
    skills: ["Fine-Tuning", "vLLM", "TensorRT", "Quantization", "API Design", "Scalability"],
    route: ["MOD", "OPT", "DEP"],
    color: "#8aff70",
  },
  {
    code: "ETL",
    date: "01-20-22",
    title: "Data Pipelines",
    skills: ["Airflow", "Spark", "Kafka", "Data Cleaning", "SQL", "Scraping"],
    route: ["EXT", "TRF", "LOD"],
    color: "#b83e85",
  },
  {
    code: "INT",
    date: "06-20-21",
    title: "Client Integration",
    skills: ["Architecture", "Docker", "CI/CD", "AWS/GCP", "Security", "Pre-Sales"],
    route: ["B2B", "ARC", "DEL"],
    color: "#d4cbb8",
  },
];



const awards = [
  "AI Product Launch x4",
  "Full-Stack Builds x12",
  "Agentic Workflows x8",
  "Automation Systems x10",
  "Dashboard Suites x6",
  "API Integrations x20",
  "Design Systems x5",
  "Prototype Sprints x14",
];

function Logo() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}


export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <a href="#" className="logo-link" aria-label="Return to top">
          <Logo />
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">
            <span>Work</span>
            <span aria-hidden="true">Work</span>
          </a>
          <a href="#voice-ops">
            <span>Voice Ops</span>
            <span aria-hidden="true">Voice Ops</span>
          </a>
          <a href="#career">
            <span>Career</span>
            <span aria-hidden="true">Career</span>
          </a>
          <a href="#services" className="hide-mobile">
            <span>Services</span>
            <span aria-hidden="true">Services</span>
          </a>
          <a href="#about" className="hide-mobile">
            <span>About</span>
            <span aria-hidden="true">About</span>
          </a>
          <a className="hide-mobile" href="https://www.linkedin.com/in/shubham-rathod-821a01202/" target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            <span aria-hidden="true">LinkedIn</span>
          </a>
          <a href={resume} target="_blank" rel="noopener noreferrer">
            <span>Resume</span>
            <span aria-hidden="true">Resume</span>
          </a>
        </nav>
        <a className="header-cta" href="#contact">
          <span>Let&apos;s talk</span>
          <span aria-hidden="true">Fun stuff</span>
        </a>
      </header>

      <main id="main-content" className="site-content">
        <section className="hero-section" aria-label="Hero">
          <div className="hero-animation" aria-hidden="true">
            <div className="hero-blob blob-1" />
            <div className="hero-blob blob-2" />
            <div className="hero-blob blob-3" />
            <div className="orbital orbital-one" />
            <div className="orbital orbital-two" />
            <div className="butterfly">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="hero-panel panel-one" />
            <div className="hero-panel panel-two" />
            <div className="hero-panel panel-three" />
          </div>
          <HeroAvatar />
          <div className="hero-box">
            <div className="hero-heading">
              <h1>HEY!</h1>
              <div className="hero-signature">
                <span className="hero-signature-plain">I&apos;m </span>
                <span className="hero-signature-cursive">Shubham</span>
              </div>
            </div>
            <div className="hero-divider" aria-hidden="true" />
            <div className="hero-intro">
              <p>
                I’m a <strong>Forward Deployed AI Engineer</strong> building voice agents,
                automation tools and full-stack apps for enterprise teams.
              </p>
              <p>Now at <a href="#career">Blackngreen</a>. Previously at Apexneural.</p>
            </div>
            <div className="hero-actions">
              <a href="#work" className="hero-btn-primary">
                EXPLORE MY WORK <span className="arrow">→</span>
              </a>
              <a href={resume} download className="hero-btn-secondary">
                <Download size={16} strokeWidth={2.5} aria-hidden="true" /> DOWNLOAD RESUME
              </a>
            </div>
          </div>

        </section>

        <div className="impact-ticker">
          <div>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {impact.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ))}
          </div>
        </div>

        <section className="work-section" id="work" aria-label="Work">
          <div className="work-background" aria-hidden="true" />
          <h2 className="section-ghost-title">Work</h2>

          <WorkSlider projects={work} />

          <div className="work-foreground" aria-hidden="true" />
        </section>

        <VoiceOps />
        <CareerMode />
        <ServicesSection services={services} />

        <FieldOpsSection />

        <section className="about-section" id="about" aria-label="About">
          <div className="stadium" aria-hidden="true">
            <div className="stadium-wall wall-back" />
            <div className="stadium-wall wall-left" />
            <div className="stadium-wall wall-right" />
            <div className="pitch">
              <span className="center-circle" />
              <span className="goal goal-left" />
              <span className="goal goal-right" />
            </div>
          </div>

          <div className="about-card">
            <div className="about-top">
              <h2>About</h2>
              <div className="bio">
                <h3>Bio</h3>
                <p>
                  I build intelligent systems for real product problems, combining React,
                  APIs, automation pipelines, and LLM tooling into interfaces people can
                  actually use.
                </p>
                <p>
                  Whether the job is product direction, a fast prototype, or a production
                  deployment, I focus on turning complex workflows into clear software.
                </p>
              </div>

            </div>
            <div className="scoreboard">
              <div className="score">
                <span>
                  <small>HOME</small>0
                </span>
                <b>-</b>
                <span>
                  <small>AWAY</small>0
                </span>
              </div>
              <div className="awards-ticker">
                <div>
                  {[...awards, ...awards].map((award, index) => (
                    <span key={`${award}-${index}`}>{award}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-label="Contact">
          <div className="contact-curve" aria-hidden="true">
            <svg viewBox="0 0 1518 409" preserveAspectRatio="none">
              <path d="M1517.5 415.9c-3.9-10.7-8.1-20.1-12.6-28.8-44.1-85.3-140.1-173.8-244.8-171-104.7 2.7-154.2 50.7-275.5 86.5-121.2 35.8-188.2-25.9-248.8-70-60.6-44-140.5-139.2-344.4-202.5C219.7-23.3 49.5 29.9-100 48v367.9h1617.5Z" />
              <path d="M1517.5 415.9c-3.9-9.8-8.1-20.1-12.6-28.8-44.1-85.3-140.1-173.8-244.8-171-104.7 2.7-154.2 50.7-275.5 86.5-121.2 35.8-188.2-25.9-248.8-70-60.6-44-140.5-139.2-344.4-202.5C219.7-23.3 49.5 29.9-100 48" />
            </svg>
            <p>Ready to play?</p>
          </div>

          <div className="contact-links">
            <a href="mailto:shubhamrathod1619@gmail.com">shubhamrathod1619@gmail.com</a>
            <a href="tel:+918319450574">+91 8319450574</a>
            <a href="https://github.com/Rathod-shubhamm">View GitHub</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Logo />
        <p>© 2026 Shubham Rathod</p>
      </footer>
      <div className="bottom-border" aria-hidden="true" />
    </div>
  );
}
