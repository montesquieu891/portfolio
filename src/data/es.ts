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
      caseStudy: {
        verdict: {
          question: '¿Se puede dar una referencia confiable del precio de publicación de cada aviso en CABA? ¿Y los delitos del barrio la mejoran?',
          answer: 'La referencia, sí: HistGradientBoosting baja el error un 36 % frente a la mediana de comparables (MAE de 404 USD/m² y MdAPE de 11,3 % en venta). Los delitos, no: una vez que se controla por transporte, parques y servicios cercanos, no aportan. Quedaron como contexto para quien busca, no como variable de precio.',
        },
        kpis: [
          { label: 'Error en venta', value: '404 USD/m²', note: 'MAE en CV anidada agrupada, IC 95 % 389–420' },
          { label: 'Mejora vs. comparables', value: '−36 %', note: 'Venta; −28 % en alquiler' },
          { label: 'Avisos a revisar primero', value: '14,9 %', note: '566 de 3.806 avisos' },
          { label: 'Costo del pipeline', value: 'USD 0,0055', note: 'ETL + EDA + inferencia, por corrida' },
        ],
        decisions: [
          {
            choice: 'Estimar el precio de publicación por m²',
            alternative: 'Prometer una tasación o un precio de cierre',
            reason: 'Los avisos muestran lo que se pide, no lo que se paga. Nombrarlo bien evita vender una precisión que los datos no tienen.',
          },
          {
            choice: 'HistGradientBoosting',
            alternative: 'Regresión lineal, árbol de decisión, random forest, MLP y ElasticNet',
            reason: 'Comparé los seis con la misma partición y la mediana de comparables como piso: ganaron los ensambles y HGB fue el mejor.',
          },
          {
            choice: 'Un Actor de Apify que solo predice',
            alternative: 'Reentrenar en cada corrida',
            reason: 'El modelo se entrena afuera y viaja versionado; antes de cargarlo, el Actor verifica su SHA-256 y la versión de scikit-learn. Cada corrida es reproducible y cuesta centavos.',
          },
        ],
        pipeline: [
          { step: 'Drive', title: 'Avisos crudos', detail: 'Make toma de Google Drive los avisos de un catálogo autorizado.' },
          { step: 'Apify · ETL', title: 'Limpieza y cruce', detail: 'Devuelve un CSV sin nulos, con los delitos registrados de cada barrio y un reporte de calidad.' },
          { step: 'Apify · EDA', title: 'Tablas del dashboard', detail: 'Seis tablas listas para Google Sheets y Looker Studio.' },
          { step: 'Apify · Inferencia', title: 'Referencia por aviso', detail: 'El precio de referencia de cada aviso y la lista de los que conviene revisar primero.' },
          { step: 'Looker · Alertas', title: 'Lectura y aviso', detail: 'Un dashboard para analizar y una alerta por correo cuando aparece un aviso que coincide con una búsqueda guardada.' },
        ],
        limits: [
          'Son precios de publicación: sirven como referencia, no como tasación ni como precio de cierre.',
          'Las métricas de negocio (conversión del correo pago y minutos ahorrados por inmobiliaria) están definidas, pero todavía no se midieron.',
          'Para un piloto real falta confirmar el acceso a un catálogo autorizado: Zonaprop, la API de Mercado Libre o el de una inmobiliaria.',
          'Con pines aproximados, las variables de entorno a 500 m pierden precisión.',
        ],
      },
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
      caseStudy: {
        verdict: {
          question: '¿Se puede seguir la macro argentina en una sola terminal sin confundir identidades contables con señales?',
          answer: 'Sí, como monitor descriptivo. Implementé 8 de 13 indicadores candidatos sobre 6 fuentes oficiales; los otros 5 quedaron diferidos porque faltan datos o porque construirlos exigía supuestos que no se pueden justificar. Todos se publican como «candidatos no validados»: no son señales de trading ni pronósticos.',
        },
        kpis: [
          { label: 'Indicadores', value: '8 / 13', note: '5 diferidos, con el motivo documentado' },
          { label: 'Fuentes oficiales', value: '6', note: 'BCRA, Tesoro (MECON), REM e INDEC' },
          { label: 'Tests', value: '243', note: '0 fallos, sin red' },
          { label: 'Error del REM', value: '0,87 pp', note: 'IPC t+1, retrospectivo: no prueba capacidad predictiva' },
        ],
        decisions: [
          {
            choice: 'Diferir 5 indicadores',
            alternative: 'Completar el tablero con aproximaciones',
            reason: 'Presión cambiaria necesita la brecha MEP/CCL y futuros; sorpresa macro necesita primeras publicaciones. Sin esos datos, el número sería decorativo.',
          },
          {
            choice: 'Indicadores separados',
            alternative: 'Un índice agregado de condiciones financieras',
            reason: 'Un índice exige justificar cobertura y ponderaciones antes de ver los datos. Sin eso, el agregado esconde más de lo que muestra.',
          },
          {
            choice: 'Separar perímetros que se parecen',
            alternative: 'Un solo número de rollover del Tesoro',
            reason: 'El rollover agregado del Boletín (104,57 % en octubre de 2026) no es el de una licitación en pesos. Tampoco se suman monedas distintas.',
          },
        ],
        pipeline: [
          { step: 'Captura', title: 'Snapshots inmutables', detail: 'Cada descarga de BCRA, Tesoro, REM e INDEC se guarda cruda, con su fecha de adquisición y sin sobrescribir.' },
          { step: 'Curado', title: 'Tablas e identidades', detail: 'Las series pasan a tablas curadas y se verifican identidades contables, como la de variación de reservas.' },
          { step: 'Indicadores', title: 'Cálculo determinístico', detail: 'Impulso monetario, liquidez bancaria, reservas, tasa real, inflación, expectativas y financiamiento del Tesoro.' },
          { step: 'Calidad', title: 'Frescura y alertas', detail: 'Cada bloque muestra su última observación, si el mes sigue abierto y el atraso frente al productor original.' },
          { step: 'Terminal', title: 'Briefing y web', detail: 'Un briefing determinístico con hipótesis abiertas y la terminal web publicada en Vercel.' },
        ],
        limits: [
          'Las series históricas reflejan la captura actual, no lo que se sabía en cada fecha: el pasado no está reconstruido point-in-time.',
          'Es descriptivo: una contribución contable no prueba causalidad y ningún indicador es una probabilidad de devaluación o de aceleración inflacionaria.',
          'Faltan la brecha MEP/CCL y los futuros de A3 para medir presión cambiaria.',
          'El calendario oficial de publicaciones todavía no está verificado.',
        ],
      },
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
      caseStudy: {
        verdict: {
          question: '¿Las compras de insiders que se declaran a la SEC (Form 4) anticipan retornos anormales que un inversor pueda capturar?',
          answer: 'No. El precio salta +1,10 % antes de la primera apertura en la que se puede comprar; después, el retorno anormal ejecutable no se distingue de cero y ningún alfa de 7 factores sobrevive a la corrección de Holm. Diseñé el producto a partir de ese resultado: muestra cuándo se hizo pública cada compra y qué regla pasa, sin prometer rendimientos.',
        },
        kpis: [
          { label: 'Eventos', value: '1.082', note: 'Compras primarias, 2016–2022 (28 trimestres)' },
          { label: 'Salto de apertura', value: '+1,10 %', note: 't = 4,25, no capturable' },
          { label: 'Alfa de 7 factores', value: 'p = 0,91', note: 'Ajustado por Holm, en las 4 variantes' },
          { label: 'Costo de operación', value: 'USD 0/mes', note: 'GitHub Actions + Vercel' },
        ],
        decisions: [
          {
            choice: 'Reglas escritas y visibles',
            alternative: 'Un score o ranking con ML',
            reason: 'Si el estudio no encontró alfa, un score sugeriría una ventaja que no existe. Cada compra pasa o no pasa por reglas versionadas.',
          },
          {
            choice: 'Solo datos de EDGAR en producción',
            alternative: 'Precios de yfinance',
            reason: 'yfinance solo alimentó el estudio congelado. El producto lee la fuente oficial y usa OpenFIGI únicamente para mapear CUSIP a ticker.',
          },
          {
            choice: 'Sitio estático regenerado por GitHub Actions',
            alternative: 'Un servidor siempre encendido',
            reason: 'Un sync incremental en días hábiles alcanza para filings diarios y deja el costo en cero; la API local comparte el mismo contrato de datos.',
          },
        ],
        rigor: [
          { title: 'Pre-registro', detail: 'El protocolo y cada enmienda se commitearon antes de calcular los retornos que afectan.' },
          { title: 'Holdout sellado', detail: '2023–2026 quedó cerrado: la última barra leída es del 30/12/2022, con hashes SHA-256 verificados en CI.' },
          { title: 'Pruebas múltiples', detail: 'Corrección de Holm sobre los alfas y Deflated Sharpe sobre los 26 ensayos registrados: el mejor Sharpe bruto queda en 0,00.' },
          { title: 'Sesgo de supervivencia', detail: 'Cotas de Shumway con deslistados imputados: el BHAR a 20 días pasa de +0,61 % a −2,70 %.' },
        ],
        limits: [
          'El estudio es in-sample (2016–2022): el holdout 2023–2026 sigue cerrado y el resultado no se validó fuera de muestra.',
          'Los precios del estudio vienen de un caché de yfinance, así que los deslistados se acotan con imputación (Shumway) en lugar de observarse.',
          'La cobertura argentina (régimen HFIAA, 19 emisores) recién empieza en marzo de 2026: todavía no alcanza para estudiarla.',
          'Es información, no una señal: el producto no recomienda comprar ni vender.',
        ],
      },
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
      caseStudy: {
        verdict: {
          question: '¿Conviene usar un modelo para aprobar créditos de consumo? Y si conviene, ¿cuál?',
          answer: 'Si se usa, que sea el scorecard (WoE + logística): en CV anidada ningún ensamble lo supera y, a igual desempeño, gana el modelo auditable. Pero con los supuestos de la fuente (mora del 5 %, costos 5:1) ningún modelo le gana de forma demostrable a aprobar a todos. El ahorro aparece recién con una mora real de al menos 7,5 %: lo primero que hay que medir es esa tasa.',
        },
        kpis: [
          { label: 'Costo por solicitud', value: '0,244', note: 'Scorecard en CV, IC 95 % 0,221–0,266' },
          { label: 'AUC', value: '0,788', note: 'IC 95 % 0,752–0,824' },
          { label: 'Mora de equilibrio', value: '7,5 %', note: 'Desde ahí el ahorro es demostrable' },
          { label: 'Impacto dispar por edad', value: '0,98', note: 'Test, IC 95 % 0,86–1,07' },
        ],
        decisions: [
          {
            choice: 'Costo esperado por solicitud',
            alternative: 'Accuracy o AUC como métrica de decisión',
            reason: 'Al banco le importa cuánto pierde por aprobar a quien no paga y por rechazar a quien sí paga. Esa es la métrica que decide.',
          },
          {
            choice: 'Umbral derivado de costos y prior',
            alternative: 'Tunear el umbral sobre los datos',
            reason: 'Con costos 5:1 y la mora poblacional, se aprueba si la PD es menor a 1/6. Tunearlo sería sobreajustar una decisión que ya tiene respuesta teórica.',
          },
          {
            choice: 'Scorecard WoE + logística',
            alternative: 'Random Forest y Gradient Boosting',
            reason: 'Empatan en costo, AUC y Brier con el mismo presupuesto de tuning. A igual desempeño, gana el que se puede explicar con una tabla de puntos.',
          },
        ],
        rigor: [
          { title: 'Datos corregidos', detail: 'El German Credit de UCI tiene el codebook mal. Usé South German Credit y un test reproduce las discrepancias que documenta Grömping (2019).' },
          { title: 'Test sellado', detail: 'El split se hace una vez y el test se abre una sola vez: EDA, binning, tuning, calibración y umbral usan solo train.' },
          { title: 'Comparación justa', detail: 'CV anidada 5×3 con diferencias pareadas y el t corregido de Nadeau–Bengio; la regla de decisión se fijó antes de ver resultados.' },
          { title: 'Sin cambiar de campeón', detail: 'En test, Gradient Boosting costó menos, pero la diferencia no es significativa y la CV no la respalda. Se reporta tal cual.' },
        ],
        limits: [
          'Datos de 1973–1975 de un solo banco: es una demostración de método, no un modelo productivo.',
          'Solo hay créditos aprobados: el sesgo de selección puede explicar patrones como «inmueble ⇒ más mora».',
          'La mora del 5 % y los costos 5:1 son supuestos de la fuente, y la conclusión de negocio depende de ellos.',
          'Sacar la edad no elimina su información: las demás variables la predicen (AUC 0,78).',
        ],
      },
    },
    // ── Solo Archivo ──
    {
      featured: false,
      slug: 'margen-en-riesgo',
      title: 'Margen en Riesgo',
      summary:
        'Simulador abierto de coberturas para productores de soja: modela juntos precio, rinde, base y márgenes de garantía, y compara futuros, puts, collar y put sintético sobre la distribución del margen de la campaña, no sobre un único precio.',
      // El repo es privado: solo se enlaza la demo.
      links: { demo: 'https://margen-en-riesgo.onrender.com/' },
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
    caseStudy: {
      eyebrow: 'Caso de estudio',
      viewCaseStudy: 'Ver caso de estudio',
      backToProjects: 'Volver a proyectos',
      verdictTitle: 'Veredicto',
      questionLabel: 'La pregunta',
      answerLabel: 'La conclusión',
      kpisTitle: 'Métricas clave',
      decisionsTitle: 'Decisiones',
      choiceLabel: 'Elegí',
      alternativeLabel: 'Descarté',
      reasonLabel: 'Por qué',
      rigorTitle: 'Cómo evité engañarme',
      pipelineTitle: 'Cómo funciona',
      limitsTitle: 'Límites reales',
      nextCase: 'Siguiente caso',
    },
  },
};
