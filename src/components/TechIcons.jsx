import React from 'react';

export function TechIcon({ iconKey }) {
  const size = 34;

  switch (iconKey) {
    case 'cpp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M11.2 15.2a4 4 0 1 1 0-6.4"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M14.5 12h3M16 10.5v3M19 12h3M20.5 10.5v3"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4v2.3h3.1v.7H6.6S4 6.1 4 9.7s2.3 3.5 2.3 3.5h1.4v-1.7s-.1-2.3 2.3-2.3h3.9s2.2 0 2.2-2.1V3.9S16.4 2 11.9 2zm-1.8 1.5a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3z" />
          <path d="M12.1 22c3.2 0 3-1.4 3-1.4v-2.3H12v-.7h5.4s2.6.3 2.6-3.3-2.3-3.5-2.3-3.5h-1.4v1.7s.1 2.3-2.3 2.3h-3.9s-2.2 0-2.2 2.1v3.2S7.6 22 12.1 22zm1.8-1.5a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z" />
        </svg>
      );

    case 'csharp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M10.8 15.2a4 4 0 1 1 0-6.4"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M15.2 9l-.8 6M18.4 9l-.8 6M13.5 11h6.2M13.2 13.5h6.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M6 12.5h9.5v2.5a4.75 4.75 0 0 1-9.5 0v-2.5z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M15.5 13h1.6a1.9 1.9 0 0 1 0 3.8h-1.6"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M4.5 20.5h12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M9 9.5c0-1.6 1.8-2.2 1.8-3.8M12.5 9.5c0-1.6 1.8-2.2 1.8-3.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'js':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" />
          <path
            d="M10.8 11v4.8a1.6 1.6 0 0 1-3.1.4"
            stroke="#0d0d10"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16.8 11.7c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 1.8 3.6 1 3.6 3.1 0 1-.8 1.7-2 1.7-1 0-1.8-.4-2.2-1.1"
            stroke="#0d0d10"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ts':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" />
          <path
            d="M7.5 11.2h4.6M9.8 11.2v6.2"
            stroke="#0d0d10"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M17.2 12c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 1.7 3.6.9 3.6 3 0 1-.8 1.7-2 1.7-1 0-1.8-.4-2.2-1.1"
            stroke="#0d0d10"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'dotnet':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="2.5" y="5.5" width="19" height="13" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="6.2" cy="14.2" r="1" fill="currentColor" />
          <path
            d="M8.8 14.8V9.2l3.4 5.6V9.2M14.5 9.2h3.4M14.5 12h2.8M14.5 14.8h3.4M14.5 9.2v5.6M19.2 9.2h2M20.2 9.2v5.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'django':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M10.8 7.5v8.2c0 1.2-.8 2-2 2-.8 0-1.4-.3-1.8-.7"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M10.8 11.2H8.5a2 2 0 0 0 0 4h2.3"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="M15.2 11.2v4.8c0 1.1-.6 1.8-1.6 2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="15.2" cy="8.4" r="1" fill="currentColor" />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="1.9" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M8.8 15.8V8.2l7.8 9.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.2 8.2v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 14.8V9.2l5.6 5.6V9.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'postgres':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.8" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M4.8 6.2v11.6c0 1.5 3.2 2.8 7.2 2.8s7.2-1.3 7.2-2.8V6.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M4.8 12c0 1.5 3.2 2.8 7.2 2.8s7.2-1.3 7.2-2.8"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'sqlite':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 4h11l4 4v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20V5.5A1.5 1.5 0 0 1 5.5 4z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M8 10h8M8 13.5h8M8 17h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'redis':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 3l8.5 4-8.5 4-8.5-4L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M3.5 12l8.5 4 8.5-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 16.8l8.5 4 8.5-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'docker':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M2.5 13.2h16.2c-.4 3.6-3.2 6.3-7.6 6.3-5.2 0-8.2-2.6-8.6-6.3z"
            fill="currentColor"
          />
          <rect x="5.5" y="10" width="2.6" height="2.4" rx="0.4" fill="currentColor" />
          <rect x="8.8" y="10" width="2.6" height="2.4" rx="0.4" fill="currentColor" />
          <rect x="12.1" y="10" width="2.6" height="2.4" rx="0.4" fill="currentColor" />
          <rect x="8.8" y="7" width="2.6" height="2.4" rx="0.4" fill="currentColor" />
          <rect x="12.1" y="7" width="2.6" height="2.4" rx="0.4" fill="currentColor" />
          <path
            d="M19.2 12.2c1.1-.5 2.1.1 2.2 1.2-.8.7-1.9.7-2.7.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'aiml':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="5" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="5" cy="17" r="1.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="5" r="1.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <circle cx="12" cy="19" r="1.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="19" cy="8.5" r="1.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="19" cy="15.5" r="1.8" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M6.7 6.5l3.6-1M6.7 7.6l3.5 3.4M6.7 16.4l3.5-3.4M6.7 17.5l3.6 1M13.7 5.8l3.6 2M14 12l3.4-2.6M14 12l3.4 2.6M13.7 18.2l3.6-2"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'linux':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3c2.5 0 4 2 4 4.8 0 1.8 2 4 2 7 0 2.5-2.2 4.7-6 4.7s-6-2.2-6-4.7c0-3 2-5.2 2-7C8 5 9.5 3 12 3z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="10.4" cy="7.5" r="0.8" fill="currentColor" />
          <circle cx="13.6" cy="7.5" r="0.8" fill="currentColor" />
          <path d="M10.4 9.8L12 10.8l1.6-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.5 19.8c-1.1.3-1.8.9-1.5 1.4h4M16.5 19.8c1.1.3 1.8.9 1.5 1.4h-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.5 2.5L21 4.2v15.6l-3.5 1.7-8.7-7.9-4.1 3.1-1.7-1.1V8.4l1.7-1.1 4.1 3.1 8.7-7.9zm-.5 4.3L11.5 12l5.5 5.2V6.8z" />
        </svg>
      );

    case 'visualstudio':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M17.2 3L21 5v14l-3.8 2-7.7-7.2-4.5 3.4L3 16V8l2-1.2 4.5 3.4L17.2 3z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M17 7.2v9.6M9.5 12l7.5-4.8M9.5 12l7.5 4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.2 17.5L7.6 3.8c.1-.7 1-.9 1.4-.3l2.6 4.7 2.4-2.4c.5-.5 1.3-.3 1.5.4l3.3 11.3-6.8 3.9-6.8-3.9z" />
        </svg>
      );

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.6 11.2l-8.8-8.8a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.9.9l-2-2v5.4a1.4 1.4 0 1 1-1.2 0V9.4a1.4 1.4 0 0 1-.8-1.9L8.3 5.2 2.4 11.1a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.7a1.2 1.2 0 0 0 0-1.7z" />
        </svg>
      );

    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0 1 12 6.95c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.71 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.18 10.18 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );

    case 'gitlab':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.6 13.4L20.4 9.7 18 2.4c-.1-.4-.7-.4-.8 0L14.8 9.7H9.2L6.8 2.4c-.1-.4-.7-.4-.8 0L3.6 9.7l-1.2 3.7c-.1.4 0 .8.3 1l9.3 6.8 9.3-6.8c.3-.2.4-.6.3-1z" />
        </svg>
      );

    case 'qt':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M4.5 4h15l2 2v12l-2 2h-15l-2-2V6l2-2z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="9.5" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M11.2 13.8l2 2M16 8.5v7M14.5 10.5h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}
