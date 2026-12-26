import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Mail, Github, Linkedin, FileText } from 'lucide-react';
import { personalInfo } from '../data';

export function ContactFooter() {
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="portfolio-container">
          <Motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="contact-inner"
          >
            <span className="eyebrow-gold">CONTACT</span>
            <h2 className="contact-heading font-serif-display">
              Let&apos;s work together
            </h2>
            <p className="contact-subtitle">
              I&apos;m open to software engineering roles, backend &amp; ML projects, and
              interesting collaborations. Feel free to reach out if you&apos;d like to connect.
            </p>

            <Motion.a
              whileHover={{ scale: 1.025, y: -2 }}
              whileTap={{ scale: 0.985 }}
              href={`mailto:${personalInfo.email}`}
              className="contact-gold-btn"
            >
              <Mail size={17} strokeWidth={2} />
              <span>{personalInfo.email}</span>
            </Motion.a>

            <div className="contact-links">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="contact-text-link"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-text-link"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-text-link"
              >
                <FileText size={16} />
                <span>Resume</span>
              </a>
            </div>
          </Motion.div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="portfolio-container footer-inner">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>

          <div className="footer-socials">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="footer-icon-link"
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="footer-icon-link"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="footer-icon-link"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
