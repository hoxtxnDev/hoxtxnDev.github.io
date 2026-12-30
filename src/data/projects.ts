import type {
  AchievementItem,
  CapabilityGroup,
  CertificationItem,
  EducationSummary,
  ExperienceItem,
  HeroContent,
  LabEntry,
  ProjectCase,
} from "@/types/portfolio";

export const HERO_CONTENT: HeroContent = {
  fullName: "Horacio Navarrete Muñoz",
  handle: "hoxtxnDev",
  roleTag: "Consultoría Informática · Soluciones Digitales · Ciberseguridad",
  status: "Disponible para consultoría, proyectos digitales y roles SOC / AppSec",
  location: "Concepción, Chile · Remoto (LATAM / Global · UTC-3)",
  headline: "Consultoría informática y soluciones digitales",
  headlineAccent: "con foco real en ciberseguridad.",
  subheadline:
    "Soy Horacio Navarrete (hoxtxnDev). Desarrollo software a medida y ayudo a fortalecer sistemas desde una mirada práctica de ciberseguridad: auditoría técnica, análisis de amenazas y herramientas propias en Rust y Python.",
  primaryCta: {
    label: "Ver casos y soluciones",
    href: "#work",
  },
  secondaryCta: {
    label: "Contactar / Consultoría",
    href: "#contact",
  },
  proof: [
    {
      value: "Top 13%",
      label: "ANCI Chile 2026",
      detail: "78° de 600+ participantes en el Ejercicio Nacional de Ciberseguridad.",
    },
    {
      value: "PDI Chile",
      label: "Divulgación reconocida",
      detail: "Estudio técnico de re-identificación acogido por la Brigada del Cibercrimen.",
    },
    {
      value: "CCST · LCSPC",
      label: "Certificaciones activas",
      detail: "Cisco CCST (2031) y Certiprof LCSPC/CEHPC; en ruta a eJPT, Sec+ y CPTS.",
    },
    {
      value: "HTB Lvl 30+",
      label: "Práctica ofensiva real",
      detail: "12° en CyberVaras CTF (Duoc UC), 28° en Llaitún CTF y laboratorios diarios.",
    },
  ],
  reel: {
    src: undefined,
    label: "SHOWREEL 2026 — HXSCAN-RUST · HOXLOCK · MTD-HX",
    duration: "01:24",
    caption:
      "Vista interactiva de mis tres pilares técnicos: ingeniería en Rust sin dependencias externas, criptografía aplicada RFC 9106 y documentación forense OSINT.",
    chapters: [
      {
        time: "00:00",
        title: "HXSCAN-RUST v3.0 · Mediator Pipeline",
        previewId: "hxscan-cover",
        slideLabel: "HXSCAN-RUST v3.0 — Escaneo TCP por etapas y detección de honeypots",
      },
      {
        time: "00:32",
        title: "hoxLock · OsRng + Argon2id RFC 9106",
        previewId: "hoxlock-cover",
        slideLabel: "hoxLock — Generación CSPRNG del kernel y hash Argon2id en < 0.2s",
      },
      {
        time: "00:58",
        title: "MTD-HX · 8-Phase OSINT Dossier",
        previewId: "mtdhx-cover",
        slideLabel: "MTD-HX — Framework OSINT de 8 fases validado ante PDI Chile",
      },
    ],
  },
  contact: {
    email: "horacio.infosec@gmail.com",
    githubUrl: "https://github.com/hoxtxnDev",
    linkedinUrl: "https://linkedin.com/in/horacio-navarrete",
    htbLabel: "Hack The Box: @hoxtxn (Level 30+)",
    availability: "Consultoría Informática · Soluciones Digitales · Seguridad Ofensiva & SOC",
  },
};

export const PROJECTS: ProjectCase[] = [
  {
    id: "case-01",
    slug: "hxscan-rust",
    title: "HXSCAN-RUST",
    subtitle:
      "Escáner TCP por etapas, auditor de superficie y detección conductual de honeypots (v3.0).",
    category: "Security",
    year: "2026",
    context: "Offensive Recon · Rust std (0 deps)",
    summary:
      "Evolución desde HXSCAN (Python stdlib) hacia un motor determinista en Rust 100% biblioteca estándar. Separa descubrimiento, escaneo, fingerprinting TLS/X.509, heurística anti-honeypot y reporte bajo un patrón Mediator estricto sin acoplamiento.",
    problem:
      "Los escáneres improvisados suelen acumular decenas de dependencias externas difíciles de auditar y se rompen cuando un servicio simula puertos abiertos o responde con banners falsos (honeypots), contaminando la fase de auditoría.",
    architecture:
      "Implementa un patrón Mediator puro centralizado en `ScanController` que coordina 6 colegas completamente desacoplados (`Discovery`, `Scanner`, `Fingerprint`, `Honeypot`, `Audit` y `Report`) con 0 imports cruzados. Toda comunicación circula exclusivamente mediante `ScanEvent` y `MediatorDirective`. Incluye lógica stealth/mutable aislada en `src/stealth.rs` y reconocimiento TLS/X.509 sin crates externos.",
    tradeOff:
      "Renunciar al ecosistema de crates (Tokio, OpenSSL, Serde) exige construir parsers TLS/X.509, temporización y serialización manualmente. A cambio se obtiene un binario auditable con 0 riesgo de cadena de suministro, compilación veloz y control total sobre sockets y cadencia.",
    metrics: [
      { label: "Dependencias", value: "0 externas (100% std)" },
      { label: "Arquitectura", value: "1 Mediator + 6 colegas" },
      { label: "Acoplamiento", value: "0 imports cruzados" },
    ],
    stack: [
      "Rust std",
      "Mediator Pattern",
      "TCP Sockets",
      "TLS / X.509",
      "Honeypot Heuristics",
      "Stealth Timing",
    ],
    repoUrl: "https://github.com/hoxtxnDev/HXSCAN-RUST",
    featured: true,
    media: {
      coverSrc: undefined,
      coverLabel: "HXSCAN-RUST v3.0 — Pipeline Mediator y auditoría de superficie TCP/TLS",
      coverPreviewId: "hxscan-cover",
      gallery: [
        {
          src: undefined,
          label: "Diagrama Mediator: ScanController, ScanEvent y MediatorDirective (6 colegas)",
          aspectRatio: "16/9",
          previewId: "hxscan-mediator",
        },
        {
          src: undefined,
          label: "Detección conductual de honeypots y lógica mutable en src/stealth.rs",
          aspectRatio: "4/3",
          previewId: "hxscan-stealth",
        },
        {
          src: undefined,
          label: "Extracción TLS/X.509 y salida estructurada de reporte",
          aspectRatio: "4/3",
          previewId: "hxscan-tls",
        },
      ],
    },
  },
  {
    id: "case-02",
    slug: "hoxlock",
    title: "hoxLock",
    subtitle:
      "CLI en Rust para contraseñas de alta entropía del kernel y hashing Argon2id bajo RFC 9106.",
    category: "Systems",
    year: "2026",
    context: "Applied Cryptography · Native CLI",
    summary:
      "Herramienta de ciberseguridad compilada en Rust para generar credenciales inmediatas (< 0.2s) mediante entropía directa del kernel (`OsRng`) y derivación Argon2id endurecida lista para almacenamiento seguro.",
    problem:
      "Generar secretos y hashes seguros en flujos de ingeniería suele depender de scripts lentos, PRNG inadecuados o configuraciones Argon2 débiles que reducen la resistencia frente a ataques offline.",
    architecture:
      "Núcleo nativo en Rust que consume `OsRng` del sistema operativo con garantía verificada de mayúsculas, minúsculas, números y símbolos. Aplica Argon2id conforme a RFC 9106 (64 MiB de memoria, 3 pasadas, 1 hilo y sal criptográfica independiente por operación). Incluye autocompilación automática del binario release y opera luego con 0 dependencias en runtime.",
    tradeOff:
      "Fijar 64 MiB y 3 iteraciones por defecto prioriza resistencia real y cumplimiento RFC 9106 por encima de throughput masivo. Para uso interactivo y automatización de credenciales, el tiempo total permanece por debajo de 0.2s con fricción imperceptible.",
    metrics: [
      { label: "Latencia CLI", value: "< 0.2s ejecución" },
      { label: "Argon2id RFC 9106", value: "64 MiB · 3p · 1t" },
      { label: "Runtime Deps", value: "0 dependencias" },
    ],
    stack: [
      "Rust",
      "OsRng",
      "Argon2id",
      "RFC 9106",
      "Zero-Runtime Deps",
      "Auto-Release Build",
    ],
    repoUrl: "https://github.com/hoxtxnDev/hoxLock",
    featured: true,
    media: {
      coverSrc: undefined,
      coverLabel: "hoxLock — Entropía OsRng y derivación Argon2id RFC 9106 en < 0.2s",
      coverPreviewId: "hoxlock-cover",
      gallery: [
        {
          src: undefined,
          label: "Ejecución CLI: contraseña con clases garantizadas + hash Argon2id y sal única",
          aspectRatio: "16/9",
          previewId: "hoxlock-cli",
        },
        {
          src: undefined,
          label: "Verificación de parámetros RFC 9106 y autocompilación release",
          aspectRatio: "4/3",
          previewId: "hoxlock-bench",
        },
      ],
    },
  },
  {
    id: "case-03",
    slug: "mtd-hx",
    title: "MTD-HX",
    subtitle:
      "Methodology for Threat Documentation — Hypothesis: marco OSINT de 8 fases alineado a MITRE ATT&CK y normativa chilena.",
    category: "Research",
    year: "2025",
    context: "Threat Analysis · PDI Coordinated Disclosure",
    summary:
      "Framework de 8 fases basado en plantillas para elaborar reportes de ciberseguridad técnicamente rigurosos y legalmente respaldados usando exclusivamente fuentes públicas (OSINT). Validado en el caso Clínica Dávila (dic. 2025) y acogido por la PDI.",
    problem:
      "El análisis público de incidentes suele carecer de cadena de evidencia reproducible o cruzar límites legales al tocar infraestructura o datos filtrados de terceros sin autorización.",
    architecture:
      "Estructura un ciclo auditable de 8 fases con plantillas reutilizables: delimitación legal (Ley 19.628, Ley 21.663 y Ley 21.595), hipótesis falsables, recolección estrictamente OSINT sin descarga de filtraciones, línea de tiempo verificada, modelado de correlación y mapeo a MITRE ATT&CK. Aplicado al estudio de re-identificación del incidente Clínica Dávila (~250 GB, grupo Devman), remitido formalmente a la Brigada del Cibercrimen de la PDI.",
    tradeOff:
      "Restringirse al 100% a fuentes públicas (OSINT pasivo) limita el acceso a telemetría interna, pero preserva integridad ética y jurídica, habilita divulgación coordinada institucional y permite verificación independiente por terceros.",
    metrics: [
      { label: "Estructura", value: "8 fases + plantillas" },
      { label: "Marco legal", value: "Ley 19.628 · 21.663 · 21.595" },
      { label: "Validación", value: "Acogido por PDI Chile" },
    ],
    stack: [
      "OSINT",
      "MITRE ATT&CK",
      "Ley 19.628 / 21.663",
      "Coordinated Disclosure",
      "Threat Modeling",
      "Technical Reporting",
    ],
    repoUrl: "https://github.com/hoxtxnDev/MTD-HX",
    featured: true,
    media: {
      coverSrc: undefined,
      coverLabel: "MTD-HX — Framework OSINT de 8 fases y mapeo normativo",
      coverPreviewId: "mtdhx-cover",
      gallery: [
        {
          src: undefined,
          label: "Flujo de las 8 fases: alcance legal, hipótesis, correlación OSINT y divulgación",
          aspectRatio: "16/9",
          previewId: "mtdhx-phases",
        },
        {
          src: undefined,
          label: "Caso Clínica Dávila (Dic 2025): matriz de riesgo multivector y Ley 21.663",
          aspectRatio: "4/3",
          previewId: "mtdhx-case",
        },
      ],
    },
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: "cap-security",
    index: "01",
    title: "Consultoría en Ciberseguridad & Recon",
    subtitle: "Evaluación de superficie de ataque, auditoría web y seguridad ofensiva ética.",
    items: [
      "Pentesting, reconocimiento de red, enumeración DNS/servicios y análisis TCP/TLS",
      "Auditoría de aplicaciones web y APIs REST (Burp Suite, Nmap, hardening de auth)",
      "Investigación OSINT pasiva y divulgación coordinada de vulnerabilidades (CVD)",
      "Evaluación de exposición de datos y reportes ejecutivos + técnicos accionables",
    ],
  },
  {
    id: "cap-soc",
    index: "02",
    title: "Operaciones SOC, Detección & Compliance",
    subtitle: "Monitoreo, análisis de amenazas y alineamiento normativo en Chile/LATAM.",
    items: [
      "Operaciones SOC, Threat Hunting, análisis de ransomware y respuesta a incidentes",
      "Mapeo con MITRE ATT&CK, redacción de reglas YARA y Sigma",
      "Cumplimiento y marco legal: NIST, Ley 19.628, Ley 21.663 y Ley 21.595",
      "Cobertura remota flexible para turnos SOC, soporte y análisis de alertas",
    ],
  },
  {
    id: "cap-systems",
    index: "03",
    title: "Soluciones Digitales & Ingeniería",
    subtitle: "Desarrollo de software seguro, tooling propio y arquitectura mantenible.",
    items: [
      "Tooling y utilidades de sistemas en Rust (std) y Python multiplataforma",
      "Desarrollo backend con Java (Spring Boot), Node.js, TypeScript y Bash",
      "Interfaces web modernas con Next.js, React, Tailwind CSS y foco en rendimiento",
      "Administración y hardening en Linux (Kali, Ubuntu/Debian), Windows y macOS",
    ],
  },
  {
    id: "cap-data",
    index: "04",
    title: "Datos, Redes & Entrega Segura",
    subtitle: "Infraestructura base sólida, criptografía aplicada y despliegue limpio.",
    items: [
      "Bases de datos relacionales: diseño y consultas en PostgreSQL, SQL y PL/SQL",
      "Redes TCP/IP, modelo OSI, subnetting, LAN/WAN y fundamentos Cisco",
      "Criptografía aplicada: generación CSPRNG (OsRng) y hashing Argon2id (RFC 9106)",
      "Flujos CI/CD con Git/GitHub Actions, control de versiones y documentación viva",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-pdi",
    period: "2026",
    role: "Investigador Independiente en Ciberseguridad — Estudio de Re-identificación",
    organization: "Investigación Independiente · Divulgación Coordinada a PDI Chile (Brigada del Cibercrimen)",
    scope: "Threat Analysis · OSINT · Marco Legal",
    highlights: [
      "Formulé una hipótesis técnica sobre ataques de enriquecimiento de datos tras la brecha de ransomware de Clínica Dávila (dic. 2025, grupo Devman, ~250 GB exfiltrados), modelando correlación con fuentes públicas de RUT sin acceder ni descargar datos filtrados.",
      "Elaboré un informe técnico completo con línea de tiempo verificada, flujo de correlación, matriz de riesgos multivector (extorsión, fraude, spear phishing) y mapeo legal a Ley 19.628 y Ley 21.663.",
      "Presenté la divulgación formal por escrito ante la Brigada Investigadora del Cibercrimen de la PDI, obteniendo acuse oficial institucional e invitación para seguimiento directo.",
    ],
  },
  {
    id: "exp-builder",
    period: "2025 – Presente",
    role: "Desarrollo de Software & Tooling de Ciberseguridad",
    organization: "Proyectos Independientes · Open Source & Laboratorios",
    scope: "Rust · Python · Soluciones Digitales",
    highlights: [
      "Diseño e implementación de utilidades de seguridad propias sin dependencias innecesarias (HXSCAN-RUST v3.0, HXSCAN en Python stdlib y hoxLock bajo RFC 9106).",
      "Desarrollo de soluciones web y backend con Java (Spring Boot), TypeScript/Next.js y PostgreSQL aplicando hardening de autenticación y buenas prácticas desde el diseño.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-ccst",
    name: "Cisco Certified Support Technician (CCST) Cybersecurity",
    issuer: "Cisco",
    status: "Vigente",
    detail: "Válida hasta Jun. 2031",
  },
  {
    id: "cert-certiprof",
    name: "Lead Cybersecurity Professional (LCSPC) & Ethical Hacking Professional (CEHPC)",
    issuer: "Certiprof",
    status: "Vigente",
    detail: "Válidas hasta 2029",
  },
  {
    id: "cert-netacad",
    name: "Cyber Threat Management, Network Defense & Endpoint Security",
    issuer: "Cisco Networking Academy",
    status: "Completado",
    detail: "May. 2026",
  },
  {
    id: "cert-ejpt",
    name: "eJPT — Junior Penetration Tester",
    issuer: "INE Security",
    status: "En curso",
    detail: "Evaluación práctica de pentesting",
  },
  {
    id: "cert-secplus",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    status: "En preparación",
    detail: "Arquitectura, defensa y respuesta",
  },
  {
    id: "cert-cpts",
    name: "HTB Certified Penetration Testing Specialist (CPTS)",
    issuer: "Hack The Box",
    status: "En preparación",
    detail: "Pentesting de red, Active Directory y reporte técnico",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-anci",
    rank: "Top 13% · 78° / 600+",
    event: "Ejercicio Nacional de Ciberseguridad ANCI 2026",
    detail: "Desempeño verificado en escenarios de análisis, defensa y resolución bajo presión.",
  },
  {
    id: "ach-cybervaras",
    rank: "12° Lugar",
    event: "CyberVaras CTF Championship (Duoc UC)",
    detail: "Competencia técnica en reconocimiento, explotación web y análisis de servicios.",
  },
  {
    id: "ach-llaitun",
    rank: "28° Lugar",
    event: "Llaitún CTF 2026",
    detail: "Resolución de desafíos multi-categoría en formato competitivo nacional.",
  },
  {
    id: "ach-htb",
    rank: "Level 30+",
    event: "Hack The Box (@hoxtxn)",
    detail: "Entrenamiento sostenido en enumeración, explotación de vulnerabilidades y labs ofensivos.",
  },
];

export const EDUCATION: EducationSummary = {
  degree: "Ingeniería en Informática — Mención Desarrollo de Software",
  institution: "Duoc UC (Instituto Profesional)",
  period: "2025 – Presente (2° Año)",
  location: "Concepción, Chile",
  focus: "Desarrollo de Software, Redes de Computadores, Ciberseguridad y Sistemas de Bases de Datos.",
  languages: "Español (Nativo) · Inglés (Avanzado / C1)",
};

export const LABS_CURATION: LabEntry[] = [
  {
    id: "lab-01",
    index: "01",
    date: "2026.03",
    tag: "ARCHITECTURE // RUST",
    title: "Patrón Mediator puro en Rust std con 0 imports cruzados",
    summary:
      "Cómo desacoplar 6 etapas de reconocimiento de red usando únicamente `ScanEvent` y `MediatorDirective` sin frameworks async ni crates externos.",
    detail:
      "En HXSCAN-RUST v3.0, ningún módulo colega conoce la existencia de otro. Discovery, Scanner, Fingerprint, Honeypot, Audit y Report emiten eventos tipados hacia `ScanController`, que decide la siguiente directiva. Esto permite testear cada etapa de forma aislada y ajustar la estrategia stealth en `src/stealth.rs` sin efectos colaterales.",
    readingTime: "04 MIN",
    repoUrl: "https://github.com/hoxtxnDev/HXSCAN-RUST",
    repoLabel: "HXSCAN-RUST",
  },
  {
    id: "lab-02",
    index: "02",
    date: "2026.02",
    tag: "CRYPTO // RFC 9106",
    title: "Calibración práctica de Argon2id (64 MiB · 3 pasadas · 1 hilo) y OsRng",
    summary:
      "Por qué combinar entropía directa del kernel con parámetros conservadores de memoria entrega seguridad real en < 0.2s desde CLI.",
    detail:
      "En hoxLock, cada contraseña se genera directamente desde el CSPRNG del sistema operativo (`OsRng`) garantizando cobertura de clases de caracteres. El hashing aplica Argon2id bajo RFC 9106 con sal independiente por invocación y autocompilación release para mantener cero dependencias en tiempo de ejecución.",
    readingTime: "03 MIN",
    repoUrl: "https://github.com/hoxtxnDev/hoxLock",
    repoLabel: "hoxLock",
  },
  {
    id: "lab-03",
    index: "03",
    date: "2025.12",
    tag: "OSINT // LEGAL",
    title: "Divulgación coordinada OSINT alineada a Ley 19.628, Ley 21.663 y MITRE ATT&CK",
    summary:
      "Separar observación verificable de inferencia en 8 fases reproducibles sin tocar datos filtrados, validado ante la PDI Chile.",
    detail:
      "MTD-HX organiza cada investigación en torno a una hipótesis falsable y fuentes estrictamente públicas. Cada plantilla exige registrar timestamps, fuentes primarias, encuadre legal y criterios de refutación antes de emitir conclusiones o matrices de remediación.",
    readingTime: "05 MIN",
    repoUrl: "https://github.com/hoxtxnDev/MTD-HX",
    repoLabel: "MTD-HX",
  },
  {
    id: "lab-04",
    index: "04",
    date: "2026.01",
    tag: "SOC // HEURISTICS",
    title: "Detección conductual de honeypots y telemetría TLS/X.509",
    summary:
      "Señales temporales, respuestas anómalamente homogéneas y consistencia de certificados para reducir falsos positivos durante auditorías.",
    detail:
      "Los servicios señuelo suelen delatarse por banners contradictorios frente al handshake TLS o latencias sintéticas. Integrar el módulo `Honeypot` previo a `Audit` evita contaminar hallazgos y aporta criterio útil tanto en recon ofensivo como en diseño de defensas SOC.",
    readingTime: "04 MIN",
    repoUrl: "https://github.com/hoxtxnDev/HXSCAN-RUST",
    repoLabel: "HXSCAN-RUST",
  },
];
