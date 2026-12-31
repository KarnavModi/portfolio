export const PROFILE = {
  status: 'Open to Senior Python, AI/ML & Backend Roles · Ahmedabad, India',
  location: 'Ahmedabad, India',
  role: 'Python Backend · AI/ML · Geospatial Systems Engineer',
  lead: [
    { text: 'Software and AI Engineer (M.E., AI & Data Science) with ' },
    { mark: '3+ years of experience' },
    { text: ' building ' },
    { mark: 'scalable Python backends' },
    { text: ', ' },
    { mark: 'machine learning pipelines' },
    { text: ', and ' },
    { mark: 'LLM-powered applications' },
    { text: '. Comfortable designing REST APIs, relational databases, and background workflows with FastAPI, Flask, PostgreSQL, and SQLite, alongside computer vision and RAG systems using PyTorch, YOLO, and ChromaDB.' }
  ],
  stats: [
    { value: '3+ yrs', label: 'Python backends, AI/ML & geospatial systems' },
    { value: '7+ Systems', label: 'Built end-to-end, never left in demo notebooks' },
    { value: 'Sac - Isro', label: 'Turning orbital imagery into operational insight' }
  ],
  focusPoints: [
    { title: 'Backend & Distributed Systems:', detail: 'FastAPI, Flask, Paramiko SSH pooling, SqliteHuey workers, SSE streaming, RBAC & CSRF hardening.' },
    { title: 'Applied AI & GenAI:', detail: 'Local LLMs (Ollama/Qwen), hybrid RAG (MiniLM + ChromaDB + RRF), spaCy NER, JSON Schema grounding.' },
    { title: 'Computer Vision & Satellite ML:', detail: '3D U-Net + PatchGAN super-resolution, YOLOv8, ByteTrack, PaddleOCR, CRNN+CTC & PARSeq.' },
    { title: 'Geospatial Platforms:', detail: 'PostGIS, Rasterio, GDAL, MODIS NDVI trend analysis, OpenLayers & plugin micro-frontends.' }
  ]
};

export const SKILLS = [
  {
    category: 'Programming',
    logos: [
      { id: 'python', name: 'Python', src: 'assets/logos/python.svg', abbr: 'Py', accent: '#3776AB' },
      { id: 'javascript', name: 'JavaScript', src: 'assets/logos/javascript.svg', abbr: 'JS', accent: '#D4A017' }
    ],
    items: ['Python', 'SQL', 'JavaScript', 'Bash / Shell Scripting']
  },
  {
    category: 'Backend & Distributed Systems',
    logos: [
      { id: 'fastapi', name: 'FastAPI', src: 'assets/logos/fastapi.svg', abbr: 'FA', accent: '#009688' },
      { id: 'flask', name: 'Flask', src: 'assets/logos/flask.svg', abbr: 'Fl', accent: '#1F2937' }
    ],
    items: ['FastAPI', 'Flask', 'RESTful APIs', 'SQLAlchemy ORM', 'Pydantic', 'Uvicorn', 'Gunicorn (gthread)', 'Server-Sent Events (SSE)', 'SqliteHuey', 'APScheduler', 'Paramiko']
  },
  {
    category: 'AI / ML & Computer Vision',
    logos: [
      { id: 'pytorch', name: 'PyTorch', src: 'assets/logos/pytorch.svg', abbr: 'PT', accent: '#EE4C2C' },
      { id: 'opencv', name: 'OpenCV', src: 'assets/logos/opencv.svg', abbr: 'CV', accent: '#1B8A5A' }
    ],
    items: ['PyTorch', 'scikit-learn', 'ONNX Runtime', '3D U-Net (FLAVR)', 'PatchGAN', 'YOLOv8', 'ByteTrack', 'OpenCV', 'FFmpeg', 'PaddleOCR', 'CRNN+CTC', 'PARSeq']
  },
  {
    category: 'Generative AI & NLP',
    logos: [
      { id: 'ollama', name: 'Ollama', src: 'assets/logos/ollama.svg', abbr: 'OL', accent: '#18181B' },
      { id: 'spacy', name: 'spaCy', src: 'assets/logos/spacy.svg', abbr: 'sP', accent: '#09A3D5' }
    ],
    items: ['Ollama (Qwen)', 'Retrieval-Augmented Generation (RAG)', 'Hybrid Search (RRF)', 'MiniLM Embeddings', 'ChromaDB', 'spaCy (NER)', 'JSON Schema Grounding']
  },
  {
    category: 'Geospatial & Data Science',
    logos: [
      { id: 'gdal', name: 'GDAL', src: 'assets/logos/gdal.svg', abbr: 'GD', accent: '#2D6A4F' },
      { id: 'scipy', name: 'SciPy', src: 'assets/logos/scipy.svg', abbr: 'SP', accent: '#0F766E' }
    ],
    items: ['Rasterio', 'GDAL', 'Shapely', 'OpenLayers', 'Turf.js', 'MODIS / INSAT', 'Sentinel / ResourceSat', 'NDVI', 'WRF Model', 'pandas', 'NumPy', 'SciPy', 'ReportLab', 'Matplotlib']
  },
  {
    category: 'Databases, Frontend & Security',
    logos: [
      { id: 'postgresql', name: 'PostgreSQL', src: 'assets/logos/postgresql.svg', abbr: 'PG', accent: '#336791' },
      { id: 'linux', name: 'Linux', src: 'assets/logos/linux.svg', abbr: 'LX', accent: '#B8500B' }
    ],
    items: ['PostgreSQL', 'PostGIS', 'SQLite (WAL Mode)', 'Vue 3', 'Lit Web Components', 'Tailwind CSS', 'HTML5 Canvas', 'Highcharts', 'Linux / Systemd', 'Nginx', 'Pytest', 'RBAC & CSRF']
  }
];

export const EXPERIENCE = [
  {
    role: 'Software Engineer',
    org: 'Space Applications Centre (SAC), ISRO (via Ethos HR Management & Projects Ltd.) · Ahmedabad',
    period: 'May 2025 – Present',
    bullets: [
      'Automated Sentinel, ResourceSat, and INSAT satellite data pipelines in Python on Linux with validation checks to ensure accurate, complete outputs.',
      'Maintained production ML and geospatial processing workflows—including 3D deep learning temporal interpolation and 250 m MODIS NDVI trend analysis—across Linux clusters.',
      'Built an air-gapped monitoring and telemetry platform from scratch, cutting remote host load by 90% via centralized SSH pooling, preventing RCE and credential leaks, and supporting VEDAS GIS web tooling.'
    ]
  },
  {
    role: 'Researcher Intern',
    org: 'Space Applications Centre (SAC), ISRO · Ahmedabad',
    period: 'Jan 2025 – May 2025',
    bullets: [
      'Built a hybrid solar radiation forecasting pipeline on Linux by combining multi-source WRF atmospheric model outputs with machine learning algorithms.',
      'Cleaned, aligned, and normalized hierarchical and archived atmospheric datasets using pandas, NumPy, and SciPy to produce validated forecasting inputs.'
    ]
  },
  {
    role: 'Jr. Software Developer',
    org: 'Netsol IT Solutions Pvt. Ltd. · Surat',
    period: 'Jan 2022 – Aug 2023',
    bullets: [
      'Built and delivered three enterprise Python and SQL web applications (HRMS, Institute Management, and Sugar Production Management) with role-based access control (RBAC), dashboards, and optimized SQL queries.',
      'Engineered an 8-layer Automatic Number Plate Recognition (ANPR) computer vision pipeline to convert noisy camera video into validated plate records stored in PostgreSQL.'
    ]
  }
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & GenAI' },
  { id: 'backend', label: 'Backend & Systems' },
  { id: 'cv', label: 'Computer Vision' },
  { id: 'geo', label: 'Geospatial' },
  { id: 'web', label: 'Frontend' }
];

export const PROJECTS = [
  {
    categories: ['ai', 'backend', 'geo'],
    tag: 'Generative AI',
    org: 'Applied AI',
    title: 'Generative AI GIS Chatbot (Local LLM + Hybrid RAG)',
    summary: 'Natural-language GIS assistant that lets users operate spatial map layers on a lightweight 4B local LLM with strict schema grounding.',
    bullets: [
      'Designed a catalog-driven agent converting frontend layer specifications into typed, capability-gated schemas without service-specific code.',
      'Implemented hybrid RAG fusing MiniLM embeddings (ChromaDB) with lexical search via Reciprocal Rank Fusion (RRF) for a single schema-constrained LLM planning call.',
      'Handled entity, location, and date resolution deterministically via spaCy NER, PostGIS fuzzy geocoding, and JSON Schema validation.'
    ],
    stack: ['Python', 'FastAPI', 'Ollama (Qwen)', 'MiniLM', 'ChromaDB', 'spaCy', 'PostgreSQL', 'PostGIS']
  },
  {
    categories: ['backend', 'web'],
    tag: 'Distributed Systems',
    org: 'Built from Scratch',
    title: 'Distributed Service Telemetry & Operations Platform',
    summary: 'Air-gapped Linux observability platform built from scratch for multi-node satellite pipelines, cutting remote host load by 90%.',
    bullets: [
      'Decoupled client traffic from remote servers using inverted-control asynchronous polling over Paramiko SSH pools (circuit breakers) and WAL-mode SQLite.',
      'Built multiplexed Pub/Sub Server-Sent Events (SSE) log streaming with clean process supervision, IQR/Z-score anomaly detection, and disk forecasting.',
      'Secured against RCE via Pydantic allowlists, PBKDF2/Scrypt RBAC, and CSRF; shipped an offline Vue 3 dashboard, Systemd/Nginx setup, and 100% passing Pytest suite.'
    ],
    stack: ['Python 3', 'Flask', 'Gunicorn', 'Paramiko', 'SQLite (WAL)', 'SSE', 'Pydantic', 'Vue 3', 'Nginx', 'Pytest']
  },
  {
    categories: ['ai', 'cv', 'geo'],
    tag: 'Deep Learning',
    org: 'Satellite Imagery',
    title: 'INSAT Visible Band Temporal Interpolation (FLAVR)',
    summary: 'Flow-agnostic 3D ResNet U-Net and PatchGAN pipeline upsampling geostationary INSAT imagery from 30-minute to 5-minute intervals.',
    bullets: [
      'Adapted UNet_3D_3D with 3D SEGating to handle non-rigid convective clouds without optical-flow blur, generating 5 intermediate frames per forward pass.',
      'Trained across multiple GPUs with composite L1 + Conditional 70x70 PatchGAN loss, 95% Earth-disk masking, and PSNR/SSIM validation.',
      'Built full-disk GeoTIFF inference (Rasterio, GDAL) with dynamic brightness normalization and overlapping 2048x2048 tiling for GeoTIFF and MP4 output.'
    ],
    stack: ['Python', 'PyTorch', '3D U-Net', 'PatchGAN', 'pytorch-msssim', 'Rasterio', 'GDAL', 'FFmpeg']
  },
  {
    categories: ['backend', 'geo'],
    tag: 'Geospatial Analytics',
    org: 'SAC / VEDAS, ISRO',
    title: 'Vegetation Trend Analysis Platform',
    summary: '5-layer distributed geospatial system quantifying watershed intervention impact using dry-season 250 m MODIS NDVI series.',
    bullets: [
      'Built an 8-worker FastAPI gateway (WAL-mode SQLite) linked to a 64-thread SqliteHuey worker pool with crash watchdogs and 3-second polling/SSE failover.',
      'Implemented SciPy OLS trend regression with non-vegetated masking and 97th-percentile outlier scaling to compute area impacts (km² and ha).',
      'Built an OpenLayers and Turf.js map interface with browser-side KMZ extraction and automated ReportLab + 300-DPI Matplotlib PDF reports.'
    ],
    stack: ['Python', 'FastAPI', 'SqliteHuey', 'SQLAlchemy', 'SciPy', 'Rasterio', 'Shapely', 'OpenLayers', 'Turf.js', 'ReportLab']
  },
  {
    categories: ['web', 'geo'],
    tag: 'Micro-Frontend Architecture',
    org: 'VEDAS, ISRO',
    title: 'Unified Visualization & Analysis Framework (UVA)',
    summary: 'JSON-driven micro-frontend runtime exposing geospatial analytical tools as interoperable plugins assembled from configuration.',
    bullets: [
      'Built core runtime infrastructure including an asynchronous module loader, dynamic layout manager, and centralized Pub/Sub event bus.',
      'Implemented layer ordering, timeline synchronization, headless tool execution, SPA routing, and centralized telemetry with a fault-tolerant design.'
    ],
    stack: ['JavaScript', 'Lit Web Components', 'OpenLayers', 'Tailwind CSS', 'Highcharts', 'Pub/Sub Bus']
  },
  {
    categories: ['cv', 'ai', 'backend'],
    tag: 'Computer Vision',
    org: 'Netsol IT Solutions Pvt. Ltd.',
    title: '8-Layer Automatic Number Plate Recognition (ANPR) Pipeline',
    summary: 'Multi-stage video analytics pipeline turning noisy camera frames into one validated 10-character Indian plate event per vehicle.',
    bullets: [
      'Implemented threaded FFmpeg/OpenCV ingestion with motion and blur gating, 4-corner perspective rectification, and CLAHE contrast enhancement.',
      'Integrated two-stage YOLOv8 vehicle/plate detection (PyTorch / ONNX Runtime) with ByteTrack object tracking for persistent vehicle IDs.',
      'Fused PaddleOCR, CRNN+CTC, and PARSeq reads over top-quality frames using RTO grammar rules and Needleman-Wunsch consensus before PostgreSQL/JSONL storage.'
    ],
    stack: ['Python', 'PyTorch', 'YOLOv8', 'ByteTrack', 'ONNX Runtime', 'OpenCV', 'FFmpeg', 'PaddleOCR', 'CRNN+CTC', 'PARSeq', 'PostgreSQL']
  },
  {
    categories: ['ai'],
    tag: 'Academic Research',
    org: 'G.S.E.T., GTU',
    title: 'M.E. Machine Learning Projects',
    summary: 'Graduate research covering security classification (M.E. Thesis) and renewable energy forecasting.',
    bullets: [
      'Multiclass SQL Injection Classification (M.E. Thesis): Normalized diverse SQL query corpora and trained a multiclass classifier to detect SQLi patterns.',
      'Solar PV Power Generation Forecasting: Cleaned multi-source historical weather data and engineered predictive features for ML training and evaluation.'
    ],
    stack: ['Python', 'SQL', 'scikit-learn', 'pandas']
  }
];

export const EDUCATION = [
  {
    degree: 'Master of Engineering (M.E.), Artificial Intelligence & Data Science',
    period: 'July 2023 – May 2025',
    school: 'G.S.E.T., Gujarat Technological University',
    gpa: 'GPA: 8.89 / 10'
  },
  {
    degree: 'Bachelor of Engineering (B.E.), Computer Engineering',
    period: 'July 2018 – May 2022',
    school: 'S.V.I.T.',
    gpa: 'GPA: 8.37 / 10'
  }
];
