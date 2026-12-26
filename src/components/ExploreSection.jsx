import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Briefcase, Trophy, FileText, Award, Code2, ArrowUpRight } from 'lucide-react';
import {
  techStack,
  toolsAndPlatforms,
  achievements,
  research,
  certificates,
  problemSolving,
} from '../data';
import { TechIcon } from './TechIcons';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.045 },
  },
};

const tileVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ExploreSection() {
  return (
    <section id="explore" className="content-section">
      <div className="portfolio-container">
        {/* Tech Stack Grid */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="dash-heading-row"
        >
          <span className="dash-gold" aria-hidden="true" />
          <h2 className="dash-heading">Tech Stack</h2>
        </Motion.div>

        <Motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="tech-grid"
        >
          {techStack.map((item) => (
            <Motion.div key={item.name} variants={tileVariants} className="tech-tile">
              <div className="tech-tile-icon">
                <TechIcon iconKey={item.iconKey} />
              </div>
              <span className="tech-tile-label">{item.name}</span>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Tools & Platforms Grid */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="dash-heading-row"
          style={{ marginTop: 72 }}
        >
          <span className="dash-gold" aria-hidden="true" />
          <h2 className="dash-heading">Tools &amp; Platforms</h2>
        </Motion.div>

        <Motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="tech-grid"
        >
          {toolsAndPlatforms.map((item) => (
            <Motion.div key={item.name} variants={tileVariants} className="tech-tile">
              <div className="tech-tile-icon">
                <TechIcon iconKey={item.iconKey} />
              </div>
              <span className="tech-tile-label">{item.name}</span>
            </Motion.div>
          ))}
        </Motion.div>

        <div className="section-divider" style={{ margin: '88px 0 72px' }} />

        {/* Recognition / Achievements */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="section-header"
        >
          <span className="eyebrow-gold">RECOGNITION</span>
          <h2 className="section-heading">Achievements</h2>
        </Motion.div>

        <div className="two-col-grid">
          {achievements.map((item, idx) => (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="luxury-card achievement-card"
            >
              <div className="achievement-icon">
                {item.iconType === 'briefcase' ? (
                  <Briefcase size={22} strokeWidth={1.7} />
                ) : (
                  <Trophy size={22} strokeWidth={1.7} />
                )}
              </div>
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-desc">{item.desc}</p>
            </Motion.div>
          ))}
        </div>

        {/* Research & Publications */}
        {research.map((paper) => (
          <Motion.div
            key={paper.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="luxury-card research-card"
          >
            <div className="research-top">
              <div className="research-badge">
                <FileText size={14} />
                <span>RESEARCH • {paper.status}</span>
              </div>
              {paper.preprintUrl && (
                <a
                  href={paper.preprintUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="gold-inline-link"
                >
                  <span>Read Published Paper</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
            <h3 className="research-title font-serif-display">{paper.title}</h3>
            <ul className="exp-bullets" style={{ marginTop: 14, marginBottom: 0 }}>
              {paper.points.map((pt, i) => (
                <li key={i} className="exp-bullet-item">
                  <span className="exp-bullet-dot" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </Motion.div>
        ))}

        {/* Certifications & Problem Solving */}
        <div className="two-col-grid" style={{ marginTop: 28 }}>
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="luxury-card subpanel-card"
          >
            <div className="subpanel-header">
              <Award size={18} style={{ color: 'var(--gold-primary)' }} />
              <span>Certifications</span>
            </div>
            <div className="subpanel-list">
              {certificates.map((cert) => (
                <a
                  key={cert.name}
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="subpanel-row"
                >
                  <div>
                    <div className="subpanel-row-title">{cert.name}</div>
                    <div className="subpanel-row-meta">
                      {cert.issuer} • {cert.date}
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="subpanel-row-arrow" />
                </a>
              ))}
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="luxury-card subpanel-card"
          >
            <div className="subpanel-header">
              <Code2 size={18} style={{ color: 'var(--gold-primary)' }} />
              <span>Problem Solving</span>
            </div>
            <div className="subpanel-list">
              {problemSolving.map((ps) => (
                <a
                  key={ps.platform}
                  href={ps.link}
                  target="_blank"
                  rel="noreferrer"
                  className="subpanel-row"
                >
                  <div>
                    <div className="subpanel-row-title">{ps.platform}</div>
                    <div className="subpanel-row-meta" style={{ color: 'var(--gold-light)' }}>
                      {ps.stat}
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="subpanel-row-arrow" />
                </a>
              ))}
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
