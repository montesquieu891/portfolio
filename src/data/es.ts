import type { SiteContent } from './types';
import lugaPreview from '../assets/projects/luga.png';
import macroRadarPreview from '../assets/projects/argentina-macro-radar.png';
import insiderPreview from '../assets/projects/insider-intelligence.png';
import creditScoringPreview from '../assets/projects/credit-scoring.jpg';

// Contenido tomado del CV y de los READMEs de cada proyecto.
export const es: SiteContent = {
  meta: {
    title: 'Juan Andrés Fernández — Data Scientist',
    description:
      'Data Scientist con foco en finanzas cuantitativas y Machine Learning. Experiencia, proyectos y contacto.',
  },
  headline: 'Data Scientist · Finanzas cuantitativas y Machine Learning',
  tagline: 'Transformo información financiera compleja en herramientas concretas para la toma de decisiones.',
  cvUrl: '/cv/cv-juan-andres-fernandez.pdf',
  about: [
    'Estudio Ciencia de Datos en la UNLP, con base en Economía. Me apasiona la intersección entre los mercados financieros, el análisis cuantitativo y el desarrollo de soluciones basadas en datos.',
    'Busco sumarme a un equipo del ecosistema financiero —bancos, brokers o fintechs— en roles de riesgo, trading analytics o research.',
  ],
  experience: [
    {
      company: 'A3 Mercados · Programa NOR XII',
      role: 'Trader de Derivados en Formación',
      period: '2026 — Presente',
      summary:
        'Segmento Financiero Junior: formación estructurada en derivados argentinos, con foco en compliance y gestión de riesgo.',
      highlights: [
        'Desarrollé en Python herramientas estilo desk: tracker de compliance, calculadora de brecha/pase para pricing y detector de desvíos entre activos, usado como señal de trading.',
      ],
      tech: ['Python', 'Derivados', 'Gestión de riesgo'],
    },
    {
      company: 'La Plata',
      role: 'Profesor Particular de Economía y Matemática',
      period: '2022 — 2023',
      summary: 'Macroeconomía, Cálculo y Álgebra Lineal para más de 40 estudiantes universitarios.',
      highlights: [],
      tech: ['Macroeconomía', 'Cálculo', 'Álgebra Lineal'],
    },
    {
      company: 'Farmacia Alejandro Korn',
      role: 'Analista de Datos',
      period: '2020 — 2021',
      summary:
        'Modelos de stock en Excel para más de 500 SKUs: rotación, niveles críticos y puntos de reorden automatizados.',
      highlights: [],
      tech: ['Excel', 'Gestión de inventario'],
    },
  ],
  projects: [
    // ── Proyectos estrella (home + Archivo) ──
    {
      featured: true,
      slug: 'luga',
      title: 'Lüga — Precios inmobiliarios en CABA',
      award: '1er lugar · Samsung Innovation Campus',
      summary: 'Estimación de precios inmobiliarios en CABA con un pipeline ETL → inferencia desplegado en Apify.',
      problem: 'Estimar el precio de una propiedad en CABA a partir de datos de mercado dispersos y sin curar.',
      impact: 'Ganó el 1er lugar del Samsung Innovation Campus con un pipeline de punta a punta, del dato crudo al modelo desplegado.',
      image: { src: lugaPreview, alt: 'Captura de Lüga: comparación de barrios de CABA sobre un mapa, con filtros de alquiler.' },
      links: { demo: 'https://precio-entorno-caba.vercel.app/' },
      stack: ['Python', 'scikit-learn', 'Apify', 'Make', 'Docker'],
      tech: [
        'Pipeline ETL → EDA → inferencia desplegado como Actor de Apify.',
        'HistGradientBoosting contra baseline y modelos ANOVA sobre el mercado inmobiliario.',
        'Automatización con Make y entorno reproducible con Docker.',
      ],
    },
    {
      featured: true,
      slug: 'argentina-macro-radar',
      title: 'Argentina Macro Radar',
      summary: 'Terminal de research macro con 8 indicadores propios sobre series del BCRA, el REM y el Tesoro.',
      problem: 'Seguir la macro argentina obliga a cruzar a mano series dispersas del BCRA, el REM y el Tesoro.',
      impact: 'Una terminal de research que las condensa en 8 indicadores propios con alertas y briefing automático.',
      image: { src: macroRadarPreview, alt: 'Captura de Argentina Macro Radar: panorama macro con base monetaria, reservas, dólar e inflación.' },
      links: { demo: 'https://argentina-market-lab.vercel.app/' },
      stack: ['Series de tiempo', 'Datos BCRA', 'Vercel'],
      tech: [
        'Impulso monetario, descomposición contable de reservas y tasa real ex ante y ex post.',
        'Divergencia de expectativas (REM) y rollover del Tesoro sobre series oficiales.',
        'Cortes por fuente y controles de calidad de datos con alertas.',
        'Briefing automático con hipótesis abiertas.',
      ],
    },
    {
      featured: true,
      slug: 'insider-intelligence',
      title: 'Insider Intelligence (SEC EDGAR)',
      summary: 'Estudio pre-registrado sobre compras de insiders (Form 4) publicado como producto en vivo.',
      problem: '¿Las compras de insiders reportadas a la SEC anticipan retornos anormales o son ruido estadístico?',
      impact: 'Estudio pre-registrado sobre 1.082 compras (Form 4, 2016–2022), publicado como producto en vivo de costo cero.',
      image: { src: insiderPreview, alt: 'Captura de Insider Intelligence: radar de compras de insiders filtradas desde SEC Form 4.' },
      links: { demo: 'https://insider-intelligence-gules.vercel.app/' },
      stack: ['Python', 'FastAPI', 'GitHub Actions', 'SEC EDGAR'],
      tech: [
        'Alfas de 7 factores con corrección de Holm por comparaciones múltiples.',
        'Deflated Sharpe y cotas de supervivencia de Shumway contra sesgos de selección.',
        'Sincronización incremental de SEC EDGAR en Python con API en FastAPI.',
        'CI con GitHub Actions y más de 340 tests.',
      ],
    },
    {
      featured: true,
      slug: 'credit-scoring',
      title: 'Credit Scoring (South German Credit)',
      summary: 'Modelo de aprobación de créditos evaluado por costo esperado por solicitud, no por accuracy.',
      problem: 'Aprobar o rechazar créditos de consumo minimizando el costo esperado para el banco, no maximizando la accuracy.',
      impact: 'Mostró que un scorecard auditable empata con los ensambles y que el ahorro depende de la mora real (demostrable desde 7,5%).',
      image: { src: creditScoringPreview, alt: 'Dashboard de Credit Scoring: costo esperado por solicitud, AUC, mapa de equilibrio por tasa de mora, curvas ROC y contribución WoE de las variables.' },
      links: { github: 'https://github.com/montesquieu891/credit-scoring-trees-german-credit' },
      stack: ['Python', 'scikit-learn', 'pytest'],
      tech: [
        'Scorecard WoE + logística contra Random Forest y Gradient Boosting en CV anidada (Nadeau–Bengio).',
        'Umbral derivado de la matriz de costos 5:1 y del prior poblacional, no tuneado.',
        'Corrección del codebook de UCI con South German Credit (Grömping 2019) y test sellado.',
        'Calibración de Platt, model card y análisis de equidad por edad.',
      ],
    },
    // ── Solo Archivo ──
    {
      featured: false,
      slug: 'margen-en-riesgo',
      title: 'Margen en Riesgo',
      summary:
        'Simulador abierto de coberturas para productores de soja: modela juntos precio, rinde, base y márgenes de garantía, y compara futuros, puts, collar y put sintético sobre la distribución del margen de la campaña, no sobre un único precio.',
      links: { github: 'https://github.com/montesquieu891/margen-en-riesgo' },
      stack: ['Derivados', 'Coberturas', 'Simulación'],
    },
    {
      featured: false,
      slug: 'urbansafe-caba',
      title: 'UrbanSafe CABA',
      summary:
        'Siniestralidad vial en CABA: frecuencia y concentración territorial de siniestros con víctimas, pronóstico fuera de muestra por barrio para el mes siguiente y comparación contra una priorización basada solo en el historial.',
      links: {
        demo: 'https://urbansafe-caba.urbansafe-atlas.workers.dev/',
        github: 'https://github.com/montesquieu891/urbansafe-caba',
      },
      stack: ['Python', 'scikit-learn', 'pytest', 'Cloudflare Workers'],
    },
    {
      featured: false,
      slug: 'ausa-trafico-prediccion',
      title: 'Predicción de Tráfico AUSA',
      summary:
        'Pronóstico del flujo vehicular por hora en las autopistas de CABA (AU 4 Lugones, 147k+ registros) con series de tiempo: estacionalidad diaria, semanal y anual.',
      links: { github: 'https://github.com/montesquieu891/AUSA_Trafico_Prediccion' },
      stack: ['Python', 'Prophet', 'pandas', 'Seaborn'],
    },
  ],
  ui: {
    nav: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos' },
    sectionTitles: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos destacados' },
    sectionsNavLabel: 'Secciones',
    languageLabel: 'Idioma',
    links: { linkedin: 'LinkedIn', github: 'GitHub', cv: 'CV (PDF)', email: 'Email' },
    copyEmail: 'Copiar email',
    copied: '¡Copiado!',
    copyFailed: 'No se pudo copiar',
    viewDemo: 'Ver demo',
    viewCode: 'Código en GitHub',
    viewArchive: 'Ver archivo completo de proyectos',
    backHome: 'Volver al inicio',
    archiveTitle: 'Archivo',
    archiveIntro: 'Todos mis proyectos de datos, finanzas cuantitativas y machine learning.',
    imagePlaceholder: 'Vista previa próximamente',
  },
};
