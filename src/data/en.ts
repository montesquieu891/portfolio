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
      caseStudy: {
        verdict: {
          question: 'Can we give a reliable reference for the asking price of each listing in Buenos Aires? And does neighborhood crime improve it?',
          answer: 'The reference, yes: HistGradientBoosting cuts the error by 36% versus the median of comparables (MAE of 404 USD/m² and MdAPE of 11.3% for sales). Crime, no: once transport, parks and nearby services are controlled for, it adds nothing. It stays as context for the person searching, not as a price variable.',
        },
        kpis: [
          { label: 'Sale price error', value: '404 USD/m²', note: 'MAE in grouped nested CV, 95% CI 389–420' },
          { label: 'Improvement vs. comparables', value: '−36%', note: 'Sales; −28% for rentals' },
          { label: 'Listings to review first', value: '14.9%', note: '566 of 3,806 listings' },
          { label: 'Pipeline cost', value: 'USD 0.0055', note: 'ETL + EDA + inference, per run' },
        ],
        decisions: [
          {
            choice: 'Estimate the asking price per m²',
            alternative: 'Promising an appraisal or a closing price',
            reason: 'Listings show what sellers ask, not what buyers pay. Naming it correctly avoids selling a precision the data does not have.',
          },
          {
            choice: 'HistGradientBoosting',
            alternative: 'Linear regression, decision tree, random forest, MLP and ElasticNet',
            reason: 'I compared all six on the same split, with the median of comparables as the floor: ensembles won and HGB was the best.',
          },
          {
            choice: 'An Apify Actor that only predicts',
            alternative: 'Retraining on every run',
            reason: 'The model is trained elsewhere and ships versioned; before loading it, the Actor checks its SHA-256 and the scikit-learn version. Every run is reproducible and costs cents.',
          },
        ],
        pipeline: [
          { step: 'Drive', title: 'Raw listings', detail: 'Make takes listings from an authorized catalog out of Google Drive.' },
          { step: 'Apify · ETL', title: 'Cleaning and joining', detail: 'Returns a CSV with no nulls, with recorded crime per neighborhood and a quality report.' },
          { step: 'Apify · EDA', title: 'Dashboard tables', detail: 'Six tables ready for Google Sheets and Looker Studio.' },
          { step: 'Apify · Inference', title: 'Reference per listing', detail: 'A reference price for each listing and the list worth reviewing first.' },
          { step: 'Looker · Alerts', title: 'Reading and alerting', detail: 'A dashboard for analysis and an email alert when a listing matches a saved search.' },
        ],
        limits: [
          'These are asking prices: they work as a reference, not as an appraisal or a closing price.',
          'Business metrics (paid email conversion and minutes saved per agency) are defined but not yet measured.',
          'A real pilot still needs confirmed access to an authorized catalog: Zonaprop, the Mercado Libre API or an agency\'s own.',
          'With approximate map pins, the 500 m environment variables lose precision.',
        ],
      },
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
      caseStudy: {
        verdict: {
          question: 'Can Argentina\'s macroeconomy be tracked from a single terminal without mistaking accounting identities for signals?',
          answer: 'Yes, as a descriptive monitor. I implemented 8 of 13 candidate indicators on 6 official sources; the other 5 were deferred because data is missing or because building them required assumptions that cannot be justified. All of them ship as "candidates, not validated": they are not trading signals or forecasts.',
        },
        kpis: [
          { label: 'Indicators', value: '8 / 13', note: '5 deferred, with the reason documented' },
          { label: 'Official sources', value: '6', note: 'BCRA, Treasury (MECON), REM and INDEC' },
          { label: 'Tests', value: '243', note: '0 failures, no network' },
          { label: 'REM error', value: '0.87 pp', note: 'CPI t+1, retrospective: does not prove predictive ability' },
        ],
        decisions: [
          {
            choice: 'Defer 5 indicators',
            alternative: 'Filling the dashboard with approximations',
            reason: 'Exchange-rate pressure needs the MEP/CCL gap and futures; macro surprise needs first releases. Without that data, the number would be decorative.',
          },
          {
            choice: 'Separate indicators',
            alternative: 'An aggregate financial conditions index',
            reason: 'An index requires justifying coverage and weights before seeing the data. Without that, the aggregate hides more than it shows.',
          },
          {
            choice: 'Keep look-alike perimeters apart',
            alternative: 'A single Treasury rollover number',
            reason: 'The aggregate rollover in the Bulletin (104.57% in October 2026) is not the rollover of a peso auction. Different currencies are never added up either.',
          },
        ],
        pipeline: [
          { step: 'Capture', title: 'Immutable snapshots', detail: 'Every download from BCRA, Treasury, REM and INDEC is stored raw, with its acquisition date, and never overwritten.' },
          { step: 'Curation', title: 'Tables and identities', detail: 'Series move into curated tables and accounting identities are checked, such as the one for reserve changes.' },
          { step: 'Indicators', title: 'Deterministic computation', detail: 'Monetary impulse, bank liquidity, reserves, real rate, inflation, expectations and Treasury financing.' },
          { step: 'Quality', title: 'Freshness and alerts', detail: 'Each block shows its latest observation, whether the month is still open and the lag against the original producer.' },
          { step: 'Terminal', title: 'Briefing and web', detail: 'A deterministic briefing with open hypotheses and the web terminal deployed on Vercel.' },
        ],
        limits: [
          'Historical series reflect the current capture, not what was known at each date: the past is not reconstructed point-in-time.',
          'It is descriptive: an accounting contribution does not prove causality, and no indicator is a probability of devaluation or of faster inflation.',
          'The MEP/CCL gap and A3 futures are still missing to measure exchange-rate pressure.',
          'The official release calendar is not yet verified.',
        ],
      },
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
      caseStudy: {
        verdict: {
          question: 'Do insider purchases reported to the SEC (Form 4) predict abnormal returns an investor can capture?',
          answer: 'No. The price jumps +1.10% before the first open at which you can buy; after that, the executable abnormal return is indistinguishable from zero and no 7-factor alpha survives the Holm correction. I designed the product around that result: it shows when each purchase became public and which rule it passes, without promising returns.',
        },
        kpis: [
          { label: 'Events', value: '1,082', note: 'Primary purchases, 2016–2022 (28 quarters)' },
          { label: 'Opening jump', value: '+1.10%', note: 't = 4.25, not capturable' },
          { label: '7-factor alpha', value: 'p = 0.91', note: 'Holm-adjusted, in all 4 variants' },
          { label: 'Running cost', value: 'USD 0/month', note: 'GitHub Actions + Vercel' },
        ],
        decisions: [
          {
            choice: 'Written, visible rules',
            alternative: 'An ML score or ranking',
            reason: 'If the study found no alpha, a score would suggest an edge that does not exist. Each purchase passes or fails versioned rules.',
          },
          {
            choice: 'Only EDGAR data in production',
            alternative: 'yfinance prices',
            reason: 'yfinance only fed the frozen study. The product reads the official source and uses OpenFIGI only to map CUSIP to ticker.',
          },
          {
            choice: 'A static site rebuilt by GitHub Actions',
            alternative: 'An always-on server',
            reason: 'An incremental sync on business days is enough for daily filings and keeps the cost at zero; the local API shares the same data contract.',
          },
        ],
        rigor: [
          { title: 'Pre-registration', detail: 'The protocol and every amendment were committed before computing the returns they affect.' },
          { title: 'Sealed holdout', detail: '2023–2026 stays closed: the last bar read is from 12/30/2022, with SHA-256 hashes verified in CI.' },
          { title: 'Multiple testing', detail: 'Holm correction on the alphas and Deflated Sharpe over the 26 registered trials: the best raw Sharpe drops to 0.00.' },
          { title: 'Survivorship bias', detail: 'Shumway bounds with imputed delistings: the 20-day BHAR goes from +0.61% to −2.70%.' },
        ],
        limits: [
          'The study is in-sample (2016–2022): the 2023–2026 holdout is still closed and the result has not been validated out of sample.',
          'Study prices come from a yfinance cache, so delistings are bounded through imputation (Shumway) rather than observed.',
          'Argentine coverage (HFIAA regime, 19 issuers) only starts in March 2026: there is not enough history to study it yet.',
          'It is information, not a signal: the product does not recommend buying or selling.',
        ],
      },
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
      caseStudy: {
        verdict: {
          question: 'Is it worth using a model to approve consumer loans? And if so, which one?',
          answer: 'If a model is used, it should be the scorecard (WoE + logistic): in nested CV no ensemble beats it and, at equal performance, the auditable model wins. But under the source\'s assumptions (5% default rate, 5:1 costs) no model demonstrably beats approving everyone. Savings only show up with a real default rate of at least 7.5%: that rate is the first thing to measure.',
        },
        kpis: [
          { label: 'Cost per application', value: '0.244', note: 'Scorecard in CV, 95% CI 0.221–0.266' },
          { label: 'AUC', value: '0.788', note: '95% CI 0.752–0.824' },
          { label: 'Break-even default rate', value: '7.5%', note: 'Savings are demonstrable from there' },
          { label: 'Age disparate impact', value: '0.98', note: 'Test, 95% CI 0.86–1.07' },
        ],
        decisions: [
          {
            choice: 'Expected cost per application',
            alternative: 'Accuracy or AUC as the decision metric',
            reason: 'The bank cares about what it loses by approving someone who defaults and by rejecting someone who pays. That is the metric that decides.',
          },
          {
            choice: 'Threshold derived from costs and prior',
            alternative: 'Tuning the threshold on the data',
            reason: 'With 5:1 costs and the population default rate, approve if PD is below 1/6. Tuning it would overfit a decision that already has a theoretical answer.',
          },
          {
            choice: 'WoE + logistic scorecard',
            alternative: 'Random Forest and Gradient Boosting',
            reason: 'They tie on cost, AUC and Brier score with the same tuning budget. At equal performance, the one you can explain with a points table wins.',
          },
        ],
        rigor: [
          { title: 'Corrected data', detail: 'The UCI German Credit codebook is wrong. I used South German Credit, and a test reproduces the discrepancies documented by Grömping (2019).' },
          { title: 'Sealed test set', detail: 'The split happens once and the test set opens only once: EDA, binning, tuning, calibration and threshold use train only.' },
          { title: 'Fair comparison', detail: 'Nested 5×3 CV with paired differences and the Nadeau–Bengio corrected t-test; the decision rule was fixed before seeing results.' },
          { title: 'No champion switching', detail: 'On test, Gradient Boosting cost less, but the difference is not significant and CV does not support it. It is reported as is.' },
        ],
        limits: [
          'Data from 1973–1975, from a single bank: a demonstration of method, not a production model.',
          'Only approved loans are observed: selection bias can explain patterns like "property ⇒ more defaults".',
          'The 5% default rate and 5:1 costs are assumptions from the source, and the business conclusion depends on them.',
          'Dropping age does not remove its information: the other variables predict it (AUC 0.78).',
        ],
      },
    },
    // ── Archive only ──
    {
      featured: false,
      slug: 'margen-en-riesgo',
      title: 'Margin at Risk',
      summary:
        'Open hedging simulator for soybean producers: jointly models price, yield, basis and margin calls, and compares futures, puts, collars and synthetic puts on the distribution of the season’s margin, not on a single price.',
      // The repo is private: only the demo is linked.
      links: { demo: 'https://margen-en-riesgo.onrender.com/' },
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
    caseStudy: {
      eyebrow: 'Case study',
      viewCaseStudy: 'View case study',
      backToProjects: 'Back to projects',
      verdictTitle: 'Verdict',
      questionLabel: 'The question',
      answerLabel: 'The conclusion',
      kpisTitle: 'Key metrics',
      decisionsTitle: 'Decisions',
      choiceLabel: 'Chose',
      alternativeLabel: 'Ruled out',
      reasonLabel: 'Why',
      rigorTitle: 'How I avoided fooling myself',
      pipelineTitle: 'How it works',
      limitsTitle: 'Real limits',
      nextCase: 'Next case',
    },
  },
};
