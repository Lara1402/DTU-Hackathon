import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Layers,
  Sliders,
  Code2,
  Bug,
  Mic,
  Image as ImageIcon,
  Palette,
  Github,
  MessageSquare,
  BookOpen,
  FolderArchive,
  ShieldCheck,
  History,
  Settings,
  LayoutTemplate,
} from 'lucide-react';
import './LandingPage.css';

const API_ENDPOINTS = [
  { route: '/api/auth', desc: 'User authentication, sessions & password reset' },
  { route: '/api/projects', desc: 'Project CRUD & persistent workspace state' },
  { route: '/api/design', desc: 'AI UI generation from prompts, moods & images' },
  { route: '/api/refine', desc: 'Iterative UI refinement & token updates' },
  { route: '/api/diagnose', desc: 'UI & layout issue diagnosis' },
  { route: '/api/repair', desc: 'Automated UI/code repair' },
  { route: '/api/test', desc: 'Automated test runner & schema validation' },
];

const LIFECYCLE_STEPS = [
  {
    num: '01',
    title: 'Auth & Access',
    desc: 'Sign up, Log in, and Password Reset with persistent user sessions.',
  },
  {
    num: '02',
    title: 'Dashboard & Starters',
    desc: 'Launch from curated starter templates via ',
    code: 'NewProjectModal',
  },
  {
    num: '03',
    title: 'Version History',
    desc: 'Snapshot and restore any iteration anytime with ',
    code: 'VersionModal',
  },
  {
    num: '04',
    title: 'Workspace Settings',
    desc: 'Configure model, theme, and export preferences in ',
    code: 'SettingsModal',
  },
  {
    num: '05',
    title: 'One-Click .zip Export',
    desc: 'Package production-ready frontend code instantly via ',
    code: 'exportZip',
  },
];

export default function LandingPage({ onGetStarted, onExploreStudio, onLogin, onSignup }) {
  return (
    <div className="moodui-landing">
      <div className="landing-ambient-glow" aria-hidden="true" />

      {/* Top Navigation Bar */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <a href="#top" className="landing-brand" aria-label="MoodUI Studio Home">
            <span className="landing-brand-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 17L10 7L14 14L20 5"
                  stroke="url(#brandGrad)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="20" cy="5" r="2.2" fill="#22d3ee" />
                <defs>
                  <linearGradient id="brandGrad" x1="4" y1="17" x2="20" y2="5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#EC4899" />
                    <stop offset="0.55" stopColor="#7C3AED" />
                    <stop offset="1" stopColor="#00A8FF" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span>MoodUI Studio</span>
          </a>

          <nav className="landing-nav-links" aria-label="Primary">
            <a href="#workspace" className="landing-nav-link">Studio</a>
            <a href="#workspace" className="landing-nav-link">Mood Board</a>
            <a href="#workspace" className="landing-nav-link">Live Canvas</a>
            <a href="#workspace" className="landing-nav-link">Debugging</a>
            <a href="#api" className="landing-nav-link">API</a>
          </nav>

          <div className="landing-nav-actions">
            <div className="landing-icon-links">
              <a href="#api" className="landing-icon-btn" aria-label="GitHub" title="GitHub">
                <Github size={16} />
              </a>
              <a href="#workspace" className="landing-icon-btn" aria-label="Discord" title="Discord">
                <MessageSquare size={16} />
              </a>
              <a href="#api" className="landing-icon-btn" aria-label="Documentation" title="Docs">
                <BookOpen size={16} />
              </a>
            </div>
            <button type="button" className="landing-auth-btn" onClick={onLogin}>
              Log in
            </button>
            <button type="button" className="landing-auth-btn landing-auth-btn--signup" onClick={onSignup}>
              Sign up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main id="top">
        <section className="landing-hero">
          <div className="landing-hero-content">
            <div className="landing-hero-badge">
              <span className="landing-hero-badge-dot" aria-hidden="true" />
              <span>Multimodal AI Workspace • Live Canvas • Auto-Repair</span>
            </div>

            <h1 className="landing-hero-title">
              <span className="landing-hero-title-line1">Design with Mood.</span>
              <span className="landing-hero-title-line2">Ship Live UI.</span>
            </h1>

            <p className="landing-hero-subcopy">
              An AI-powered workspace for multimodal UI generation, real-time visual customization,
              and automated code repair. Prompt with text, mood boards, images, or voice—and export
              production-ready .zip projects in seconds.
            </p>

            <div className="landing-hero-ctas">
              <button type="button" className="landing-cta-primary" onClick={onGetStarted}>
                <Sparkles size={16} />
                <span>Get started</span>
              </button>
              <button type="button" className="landing-cta-secondary" onClick={onExploreStudio}>
                <span>Explore Studio</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Futuristic Neon Artwork anchored along the bottom edge */}
          <div className="landing-hero-artwork" aria-hidden="true">
            <svg viewBox="0 0 1200 260" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="waveMagenta" x1="80" y1="220" x2="1120" y2="90" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#EC4899" stopOpacity="0" />
                  <stop offset="0.25" stopColor="#EC4899" stopOpacity="0.9" />
                  <stop offset="0.55" stopColor="#7C3AED" stopOpacity="0.95" />
                  <stop offset="0.85" stopColor="#00A8FF" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#00A8FF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="waveCyan" x1="120" y1="140" x2="1080" y2="230" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00A8FF" stopOpacity="0" />
                  <stop offset="0.3" stopColor="#22D3EE" stopOpacity="0.8" />
                  <stop offset="0.65" stopColor="#7C3AED" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#EC4899" stopOpacity="0" />
                </linearGradient>
                <filter id="neonGlow" x="-10%" y="-20%" width="120%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Ambient base horizon */}
              <path
                d="M0 258 H1200"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />

              {/* Primary glowing infinity/wave ribbons */}
              <path
                d="M40 235 C220 110, 390 250, 600 155 C810 60, 980 225, 1160 120"
                stroke="url(#waveMagenta)"
                strokeWidth="3"
                filter="url(#neonGlow)"
              />
              <path
                d="M70 185 C260 265, 430 85, 600 175 C770 265, 940 95, 1130 195"
                stroke="url(#waveCyan)"
                strokeWidth="2.4"
                filter="url(#neonGlow)"
              />
              <path
                d="M140 245 C320 170, 460 190, 600 130 C740 70, 900 195, 1080 240"
                stroke="url(#waveMagenta)"
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />

              {/* Stylized AI / Interface Nodes */}
              <g filter="url(#neonGlow)">
                <circle cx="330" cy="186" r="5" fill="#EC4899" />
                <circle cx="600" cy="155" r="7" fill="#FFFFFF" />
                <circle cx="600" cy="155" r="14" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.7" />
                <circle cx="870" cy="144" r="5" fill="#22D3EE" />
              </g>

              {/* Subtle floating UI node frames */}
              <rect
                x="282"
                y="144"
                width="96"
                height="26"
                rx="8"
                fill="rgba(13,17,28,0.85)"
                stroke="rgba(236,72,153,0.45)"
              />
              <rect x="294" y="154" width="44" height="6" rx="3" fill="rgba(255,255,255,0.35)" />

              <rect
                x="822"
                y="102"
                width="96"
                height="26"
                rx="8"
                fill="rgba(13,17,28,0.85)"
                stroke="rgba(34,211,238,0.45)"
              />
              <rect x="834" y="112" width="52" height="6" rx="3" fill="rgba(34,211,238,0.45)" />
            </svg>
          </div>
        </section>

        {/* Section A: Multimodal Workspace Overview */}
        <section id="workspace" className="landing-section">
          <div className="landing-section-header">
            <span className="landing-section-eyebrow">Multimodal Workspace</span>
            <h2 className="landing-section-title">Three synchronized panels. Zero friction.</h2>
            <p className="landing-section-desc">
              Move seamlessly from mood-driven prompting to live component rendering, token
              inspection, and AI-assisted code repair.
            </p>
          </div>

          <div className="workspace-grid">
            {/* Left Panel */}
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Palette size={20} />
              </div>
              <h3>Left Panel — Multimodal Input</h3>
              <p>
                Combine natural language, visual mood boards, reference screenshots, and voice
                dictation in one unified prompt stream.
              </p>
              <ul className="workspace-feature-list">
                <li className="workspace-feature-item">
                  <Sparkles size={15} color="#ec4899" />
                  <span>Text Prompting &amp; iterative refinement</span>
                </li>
                <li className="workspace-feature-item">
                  <Layers size={15} color="#a855f7" />
                  <span><code>MoodBoard</code> themes &amp; color palettes</span>
                </li>
                <li className="workspace-feature-item">
                  <ImageIcon size={15} color="#00a8ff" />
                  <span><code>ImageUpload</code> reference screenshots</span>
                </li>
                <li className="workspace-feature-item">
                  <Mic size={15} color="#22d3ee" />
                  <span><code>VoiceInput</code> speech-to-text dictation</span>
                </li>
              </ul>
            </article>

            {/* Center Panel */}
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <LayoutTemplate size={20} />
              </div>
              <h3>Center — Live Interactive Canvas</h3>
              <p>
                Watch your UI materialize in real time with direct component selection, layout
                inspection, and instant preview updates.
              </p>
              <ul className="workspace-feature-list">
                <li className="workspace-feature-item">
                  <Layers size={15} color="#22d3ee" />
                  <span><code>LiveCanvas</code> real-time rendering</span>
                </li>
                <li className="workspace-feature-item">
                  <Code2 size={15} color="#00a8ff" />
                  <span><code>ComponentRenderer</code> tree mapping</span>
                </li>
                <li className="workspace-feature-item">
                  <Sliders size={15} color="#a855f7" />
                  <span>Interactive component selection &amp; focus</span>
                </li>
              </ul>
            </article>

            {/* Right Panel */}
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Bug size={20} />
              </div>
              <h3>Right Panel — Inspect, Style &amp; Debug</h3>
              <p>
                Fine-tune every design token, inspect props, copy clean frontend code, and
                diagnose layout issues automatically.
              </p>
              <ul className="workspace-feature-list">
                <li className="workspace-feature-item">
                  <Palette size={15} color="#ec4899" />
                  <span><code>DesignTab</code> tokens, colors &amp; typography</span>
                </li>
                <li className="workspace-feature-item">
                  <Sliders size={15} color="#a855f7" />
                  <span><code>PropertiesTab</code> props &amp; attributes</span>
                </li>
                <li className="workspace-feature-item">
                  <Code2 size={15} color="#00a8ff" />
                  <span><code>CodeTab</code> copyable frontend code</span>
                </li>
                <li className="workspace-feature-item">
                  <Bug size={15} color="#22d3ee" />
                  <span><code>DebugTab</code> diagnostics &amp; AI repair</span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Section B: Full-Lifecycle Project Management & Export */}
        <section id="lifecycle" className="landing-section">
          <div className="landing-section-header">
            <span className="landing-section-eyebrow">Full-Lifecycle Workflow</span>
            <h2 className="landing-section-title">From starter template to production .zip</h2>
            <p className="landing-section-desc">
              Built-in authentication, project persistence, version snapshots, and one-click
              code export.
            </p>
          </div>

          <div className="lifecycle-strip">
            {LIFECYCLE_STEPS.map((step) => (
              <div key={step.num} className="lifecycle-step">
                <span className="lifecycle-step-num">{step.num}</span>
                <h4>{step.title}</h4>
                <p>
                  {step.desc}
                  {step.code && <code>{step.code}</code>}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section C: Developer-First Backend API Strip */}
        <section id="api" className="landing-section">
          <div className="landing-section-header">
            <span className="landing-section-eyebrow">Developer-First Backend</span>
            <h2 className="landing-section-title">Clean, composable server routes</h2>
            <p className="landing-section-desc">
              Powered by modular <code>server/routes</code> endpoints for generation, refinement,
              diagnostics, and automated repair.
            </p>
          </div>

          <div className="api-grid">
            {API_ENDPOINTS.map((ep) => (
              <div key={ep.route} className="api-card">
                <span className="api-route">{ep.route}</span>
                <span className="api-desc">{ep.desc}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Section D: Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <a href="#top" className="landing-brand">
            <span className="landing-brand-mark" aria-hidden="true">
              <Sparkles size={14} color="#22d3ee" />
            </span>
            <span>MoodUI Studio</span>
          </a>

          <div className="landing-footer-links">
            <a href="#workspace">Studio</a>
            <a href="#lifecycle">Workflow</a>
            <a href="#api">API</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); onLogin?.(); }}>Log in</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); onSignup?.(); }}>Sign up</a>
          </div>

          <span className="landing-footer-copy">
            © {new Date().getFullYear()} MoodUI Studio. Built for multimodal UI creation.
          </span>
        </div>
      </footer>
    </div>
  );
}
