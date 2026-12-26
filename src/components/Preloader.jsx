import React from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data';

export function Preloader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <Motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="preloader-overlay"
        >
          <div className="preloader-inner">
            <svg className="preloader-svg preloader-arc" viewBox="0 0 48 48" fill="none">
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="rgba(201, 169, 110, 0.14)"
                strokeWidth="1.75"
              />
              <path
                d="M24 4 A20 20 0 1 1 6.68 34"
                stroke="#c9a96e"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <Motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="preloader-monogram font-serif-display"
            >
              {personalInfo.monogram}
            </Motion.span>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
