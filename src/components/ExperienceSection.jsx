import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { experiences, education } from '../data';

export function ExperienceSection() {
  return (
    <section id="experience" className="content-section">
      <div className="portfolio-container">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="section-header"
        >
          <span className="eyebrow-gold">CAREER</span>
          <h2 className="section-heading">Work Experience</h2>
        </Motion.div>

        <div className="timeline-wrapper">
          <Motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="timeline-line"
            style={{ transformOrigin: 'top' }}
          />

          <div className="timeline-items">
            {experiences.map((exp, idx) => (
              <Motion.div
                key={exp.company + idx}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="timeline-item"
              >
                <span className="timeline-dot" aria-hidden="true" />
                <div className="luxury-card exp-card">
                  <div className="exp-card-top">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                    </div>
                    <div className="exp-meta">
                      <span>{exp.duration}</span>
                      <span className="exp-location">{exp.location}</span>
                    </div>
                  </div>

                  <ul className="exp-bullets">
                    {exp.points.map((pt, i) => (
                      <li key={i} className="exp-bullet-item">
                        <span className="exp-bullet-dot" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="exp-footer">
                    <div className="exp-tags">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {exp.certificateUrl && (
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="gold-inline-link"
                      >
                        <span>Internship Certificate</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </Motion.div>
            ))}

            {/* Education milestone on the career timeline */}
            <Motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="timeline-item"
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="luxury-card exp-card">
                <div className="exp-card-top">
                  <div>
                    <h3 className="exp-role" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <GraduationCap size={20} style={{ color: 'var(--gold-primary)' }} />
                      <span>{education.degree}</span>
                    </h3>
                    <p className="exp-company">{education.institution}</p>
                  </div>
                  <div className="exp-meta">
                    <span>{education.duration}</span>
                    <span className="exp-location" style={{ color: 'var(--gold-light)' }}>
                      {education.cgpa}
                    </span>
                  </div>
                </div>
                <p className="exp-edu-desc">{education.details}</p>
              </div>
            </Motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
