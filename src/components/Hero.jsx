import React, { useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, FileText } from 'lucide-react';
import { personalInfo } from '../data';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = personalInfo.roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 75);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1900);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 42);
    } else if (isDeleting && displayText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
      }, 280);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToExperience = () => {
    const el = document.getElementById('experience');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="portfolio-container hero-inner">
        <Motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="eyebrow-gold hero-eyebrow"
        >
          {personalInfo.eyebrow}
        </Motion.p>

        <Motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="hero-title font-serif-display"
        >
          <span className="hero-greeting">Hello, I&apos;m {personalInfo.firstName} —</span>
          <span className="hero-role-line">
            <span className="hero-role-text">{displayText}</span>
            <span className="typewriter-caret" aria-hidden="true" />
          </span>
        </Motion.h1>

        <Motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38 }}
          className="hero-bio"
        >
          {personalInfo.bio}
        </Motion.p>

        <Motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="hero-socials"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="social-circle-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={18} strokeWidth={1.7} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="social-circle-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={18} strokeWidth={1.7} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="social-circle-btn"
            aria-label="Email"
            title="Email"
          >
            <Mail size={18} strokeWidth={1.7} />
          </a>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="social-circle-btn"
            aria-label="Resume"
            title="View Resume"
          >
            <FileText size={18} strokeWidth={1.7} />
          </a>
        </Motion.div>

        <Motion.button
          type="button"
          onClick={scrollToExperience}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.62 }}
          className="scroll-cue-btn"
        >
          <span>Scroll to Explore</span>
          <Motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="scroll-cue-arrow"
          >
            <ArrowDown size={15} strokeWidth={1.8} />
          </Motion.span>
        </Motion.button>
      </div>
    </section>
  );
}
