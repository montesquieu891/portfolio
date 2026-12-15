import type { SiteContent } from './types';
import lugaPreview from '../assets/projects/luga.png';
import macroRadarPreview from '../assets/projects/argentina-macro-radar.png';
import insiderPreview from '../assets/projects/insider-intelligence.png';
import creditScoringPreview from '../assets/projects/credit-scoring.jpg';

// Content taken from the English CV and each project's README.
export const en: SiteContent = {
  meta: {
    title: 'Juan Andrés Fernández — Data Scientist',
    description:
      'Data Scientist focused on quantitative finance and Machine Learning. Experience, projects and contact.',
  },
  headline: 'Data Scientist · Quantitative Finance & Machine Learning',
  tagline: 'I turn complex information into actionable tools for decision-making.',
  cvUrl: '/cv/cv-juan-andres-fernandez-en.pdf',
  about: [
    'I am a Data Science undergraduate at UNLP with a background in Economics, passionate about the intersection of financial markets, quantitative analysis, and data-driven software.',
    'I am seeking to join a team within the financial ecosystem —banks, brokers, or fintechs— in risk, trading analytics, or research roles.',
  ],
  experience: [
    {
      company: 'A3 Mercados · NOR XII Program',
      role: 'Derivatives Trader Trainee',
      period: '2026 — Present',
      summary:
        'Junior Financial Segment: structured training in Argentine financial derivatives, focused on compliance and risk management.',
      highlights: [
        'Built desk-style tools in Python: a compliance tracker, a spread/carry pricing calculator, and a cross-asset deviation detector used as a trading signal.',
      ],
      tech: ['Python', 'Derivatives', 'Risk management'],
    },
    {
      company: 'La Plata',
      role: 'Private Tutor — Economics & Mathematics',
      period: '2022 — 2023',
      summary: 'Taught Macroeconomics, Calculus, and Linear Algebra to over 40 undergraduate students.',
      highlights: [],
      tech: ['Macroeconomics', 'Calculus', 'Linear Algebra'],
    },
    {
      company: 'Farmacia Alejandro Korn',
      role: 'Data Analyst',
      period: '2020 — 2021',
      summary:
        'Built Excel inventory models for 500+ SKUs covering turnover, critical stock levels, and automated reorder points.',
      highlights: [],
      tech: ['Excel', 'Inventory management'],
    },
  ],
  projects: [
    // ── Featured projects (home + Archive) ──
    {
      featured: true,
      slug: 'luga',
      title: 'Lüga — Buenos Aires Real Estate Pricing',
      award: '1st Place Winner · Samsung Innovation Campus',
      summary: 'Real estate price estimation in Buenos Aires with an ETL → inference pipeline deployed on Apify.',
      problem: 'Estimating property prices in Buenos Aires from scattered, uncurated market data.',
      impact: 'Won 1st place at Samsung Innovation Campus with an end-to-end pipeline, from raw data to a deployed model.',
      image: { src: lugaPreview, alt: 'Screenshot of Lüga: Buenos Aires neighborhood comparison on a map, with rental filters.' },
      links: { demo: 'https://precio-entorno-caba.vercel.app/' },
      stack: ['Python', 'scikit-learn', 'Apify', 'Make', 'Docker'],
      tech: [
        'ETL → EDA → inference pipeline deployed as an Apify Actor.',
        'HistGradientBoosting vs. baseline, plus ANOVA models on the real estate market.',
        'Automation with Make and a reproducible environment with Docker.',
      ],
    },
    {
      featured: true,
      slug: 'argentina-macro-radar',
      title: 'Argentina Macro Radar',
      summary: 'Macro research terminal with 8 proprietary indicators built on BCRA, REM and Treasury series.',
      problem: 'Tracking the Argentine macro picture means manually crossing scattered BCRA, REM and Treasury series.',
      impact: 'A research terminal that condenses them into 8 proprietary indicators with alerts and an automated briefing.',
      image: { src: macroRadarPreview, alt: 'Screenshot of Argentina Macro Radar: macro overview with monetary base, reserves, FX and inflation.' },
      links: { demo: 'https://argentina-market-lab.vercel.app/' },
      stack: ['Time series', 'BCRA data', 'Vercel'],
      tech: [
        'Monetary impulse, accounting breakdown of reserves and ex-ante/ex-post real rates.',
        'Expectations divergence (REM) and Treasury rollover on official series.',
        'Source-level breakdowns and automated data-quality checks with alerts.',
        'Automated briefing with open hypotheses.',
      ],
    },
    {
      featured: true,
      slug: 'insider-intelligence',
      title: 'Insider Intelligence (SEC EDGAR)',
      summary: 'Pre-registered study of insider purchases (Form 4) shipped as a live product.',
      problem: 'Do insider purchases reported to the SEC predict abnormal returns, or are they statistical noise?',
      impact: 'A pre-registered study of 1,082 purchases (Form 4, 2016–2022), shipped as a zero-cost live product.',
      image: { src: insiderPreview, alt: 'Screenshot of Insider Intelligence: radar of insider purchases filtered from SEC Form 4.' },
      links: { demo: 'https://insider-intelligence-gules.vercel.app/' },
      stack: ['Python', 'FastAPI', 'GitHub Actions', 'SEC EDGAR'],
      tech: [
        '7-factor alphas with Holm correction for multiple comparisons.',
        'Deflated Sharpe Ratio and Shumway survival bounds against selection bias.',
        'Incremental SEC EDGAR sync in Python with a FastAPI API.',
        'CI with GitHub Actions and 340+ tests.',
      ],
    },
    {
      featured: true,
      slug: 'credit-scoring',
      title: 'Credit Scoring (South German Credit)',
      summary: 'Credit approval model evaluated by expected cost per application, not accuracy.',
      problem: 'Approving or rejecting consumer loans to minimize the bank’s expected cost, not to maximize accuracy.',
      impact: 'Showed an auditable scorecard ties with ensembles and that savings depend on the real default rate (provable from 7.5%).',
      image: { src: creditScoringPreview, alt: 'Credit Scoring dashboard: expected cost per application, AUC, break-even map by default rate, ROC curves and WoE feature contributions.' },
      links: { github: 'https://github.com/montesquieu891/credit-scoring-trees-german-credit' },
      stack: ['Python', 'scikit-learn', 'pytest'],
      tech: [
        'WoE + logistic scorecard vs. Random Forest and Gradient Boosting in nested CV (Nadeau–Bengio).',
        'Threshold derived from the 5:1 cost matrix and the population prior, not tuned.',
        'UCI codebook fixed using South German Credit (Grömping 2019), with a sealed test set.',
        'Platt calibration, model card and age fairness analysis.',
      ],
    },
    // ── Archive only ──
    {
      featured: false,
      slug: 'margen-en-riesgo',
      title: 'Margin at Risk',
      summary:
        'Open hedging simulator for soybean producers: jointly models price, yield, basis and margin calls, and compares futures, puts, collars and synthetic puts on the distribution of the season’s margin, not on a single price.',
      links: { github: 'https://github.com/montesquieu891/margen-en-riesgo' },
      stack: ['Derivatives', 'Hedging', 'Simulation'],
    },
    {
      featured: false,
      slug: 'urbansafe-caba',
      title: 'UrbanSafe CABA',
      summary:
        'Road crashes in Buenos Aires: frequency and territorial concentration of injury crashes, out-of-sample next-month forecasting by neighborhood, and comparison against a history-only prioritization.',
      links: {
        demo: 'https://urbansafe-caba.urbansafe-atlas.workers.dev/',
        github: 'https://github.com/montesquieu891/urbansafe-caba',
      },
      stack: ['Python', 'scikit-learn', 'pytest', 'Cloudflare Workers'],
    },
    {
      featured: false,
      slug: 'ausa-trafico-prediccion',
      title: 'AUSA Traffic Forecasting',
      summary:
        'Hourly traffic flow forecasting on Buenos Aires highways (AU 4 Lugones, 147k+ records) with time series: daily, weekly and yearly seasonality.',
      links: { github: 'https://github.com/montesquieu891/AUSA_Trafico_Prediccion' },
      stack: ['Python', 'Prophet', 'pandas', 'Seaborn'],
    },
  ],
  ui: {
    nav: { about: 'About', experience: 'Experience', projects: 'Projects' },
    sectionTitles: { about: 'About', experience: 'Experience', projects: 'Featured projects' },
    sectionsNavLabel: 'Sections',
    languageLabel: 'Language',
    links: { linkedin: 'LinkedIn', github: 'GitHub', cv: 'Resume (PDF)', email: 'Email' },
    copyEmail: 'Copy email',
    copied: 'Copied!',
    copyFailed: 'Could not copy',
    viewDemo: 'View demo',
    viewCode: 'Code on GitHub',
    viewArchive: 'View full project archive',
    backHome: 'Back to home',
    archiveTitle: 'Archive',
    archiveIntro: 'All my data, quantitative finance and machine learning projects.',
    imagePlaceholder: 'Preview coming soon',
  },
};
