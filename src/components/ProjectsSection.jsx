import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  Receipt,
  Activity,
  ArrowRight,
  ExternalLink,
  Github,
  Terminal,
  ChevronDown,
} from 'lucide-react';
import { projects } from '../data';

function ProjectBadgeIcon({ type }) {
  switch (type) {
    case 'shield':
      return <ShieldAlert size={28} strokeWidth={1.6} />;
    case 'receipt':
      return <Receipt size={28} strokeWidth={1.6} />;
    case 'hospital':
      return <Activity size={28} strokeWidth={1.6} />;
    default:
      return <Terminal size={28} strokeWidth={1.6} />;
  }
}

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="content-section">
      <div className="portfolio-container">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="section-header"
        >
          <span className="eyebrow-gold">WORK</span>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subheading">A selection of things I&apos;ve built</p>
        </Motion.div>

        <div className="projects-stack">
          {projects.map((project, idx) => {
            const isExpanded = expandedId === project.id;

            return (
              <Motion.article
                key={project.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="luxury-card project-card"
              >
                {/* Top Visual Stage: Grid + Glowing Gold Icon Badge + Hover Preview */}
                <div className="project-visual grid-pattern">
                  {project.imageUrl && (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      className="project-preview-img"
                      loading="lazy"
                    />
                  )}
                  <div className="project-visual-scrim" />

                  <div className="project-center-badge">
                    <div className="project-icon-box">
                      <ProjectBadgeIcon type={project.iconType} />
                    </div>
                    <span className="project-badge-label">{project.badgeLabel}</span>
                  </div>
                </div>

                {/* Bottom Content Area */}
                <div className="project-body">
                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-subtitle">{project.subtitle}</span>
                  </div>

                  <p className="project-desc">{project.desc}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="project-highlights-wrap">
                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        className="project-expand-btn"
                        aria-expanded={isExpanded}
                      >
                        <span>
                          {isExpanded ? 'Hide Architecture & Engineering Details' : 'Architecture & Engineering Details'}
                        </span>
                        <ChevronDown
                          size={15}
                          className={`project-expand-chevron ${isExpanded ? 'is-open' : ''}`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <Motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="project-highlights-list"
                          >
                            {project.highlights.map((item) => (
                              <li key={item.label} className="project-highlight-item">
                                <span className="exp-bullet-dot" aria-hidden="true" />
                                <div>
                                  <strong className="project-highlight-label">{item.label}: </strong>
                                  <span>{item.detail}</span>
                                </div>
                              </li>
                            ))}
                          </Motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-pill">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={project.sourceLink}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Github size={15} />
                      <span>View Project</span>
                      <ArrowRight size={14} className="project-link-arrow" />
                    </a>

                    {project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link project-link--muted"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    ) : project.localSetup ? (
                      <span className="project-local-badge">Local / Docker Setup</span>
                    ) : null}
                  </div>
                </div>
              </Motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
