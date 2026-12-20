import { ArrowUpRight, Plus } from "lucide-react";
import styles from "./CareerMode.module.css";

const roles = [
  {
    company: "Blackngreen",
    role: "Forward Deployed Engineer",
    period: "Jul 2026 – Present",
    highlights: [
      "Fixed 12 failing tool calls by connecting voice agents to an insurer’s APIs with Lua. All 12 passed at about 1.9 seconds per response.",
      "Cut speech recognition costs by about half in two deployments by sending only speech segments for transcription.",
      "Switched uploads to streaming after a production memory failure. Memory use dropped from 1 GB to 140 MB.",
      "Migrated the database schema for 126 live campaigns without interrupting service.",
    ],
    link: "#voice-ops",
    action: "Hear a sample call",
  },
  {
    company: "Apexneural",
    role: "Forward Deployed AI Engineer",
    period: "Aug 2025 – Jul 2026",
    highlights: [
      "Built a Slack workflow that turned voice and text into Jira tasks, cutting manual work by 70% for 15+ people.",
      "Built DocForge to draft RFP responses using keyword search, pgvector and Neo4j. A validation step checked citations against source documents.",
      "Added fallbacks and guardrails to a content pipeline serving 50+ accounts. It reached 99.2% uptime.",
      "Mapped dependencies across 10,000+ SQL transformations and cut average query time from six seconds to three with Redis.",
    ],
    link: "/work/data-intelligence-systems",
    action: "Explore data lineage",
  },
  {
    company: "BlinkCare & GetZoned",
    role: "Technical Advisor",
    period: "Startup advisory",
    highlights: [
      "At BlinkCare, I turned the founders’ requirements into build specifications and led release testing for an on-demand home services app.",
      "At GetZoned, I reviewed APIs and mobile flows for finding people and events within a 500-metre radius.",
    ],
    link: "#field-ops",
    action: "See Field Ops",
  },
];

export default function CareerMode() {
  return (
    <section className={styles.section} id="career" aria-labelledby="career-title">
      <div className={styles.heading}>
        <h2 id="career-title">Career Mode</h2>
        <span aria-hidden="true" />
      </div>
      <div className={styles.roster}>
        {roles.map(({ company, role, period, highlights, link, action }, index) => (
          <details key={company} open={index === 0} name="experience">
            <summary>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <span className={styles.company}>{company}</span>
              <span className={styles.position}>{role}<small>{period}</small></span>
              <span className={styles.toggle}><Plus aria-hidden="true" /></span>
            </summary>
            <div className={styles.details}>
              <ul>{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              <a href={link}>{action} <ArrowUpRight size={21} aria-hidden="true" /></a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
