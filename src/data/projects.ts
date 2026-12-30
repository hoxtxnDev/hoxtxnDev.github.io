import type {
  CapabilityGroup,
  HeroContent,
  LabEntry,
  ProjectCase,
} from "@/types/portfolio";

export const HERO_CONTENT: HeroContent = {
  handle: "hoxtxnDev",
  status: "Disponible para roles y proyectos técnicos",
  location: "Concepción, CL · UTC-3",
  headline: "Ingeniería determinista",
  headlineAccent: "y ciberseguridad verificable.",
  subheadline:
    "Diseño herramientas de reconocimiento, utilidades criptográficas en Rust y marcos de investigación OSINT sin dependencias innecesarias ni cajas negras.",
  primaryCta: {
    label: "Explorar casos técnicos",
    href: "#work",
  },
  secondaryCta: {
    label: "GitHub / hoxtxnDev",
    href: "https://github.com/hoxtxnDev",
  },
  reel: {
    src: undefined,
    label: "SHOWREEL 2026 — HXSCAN-RUST · HOXLOCK · MTD-HX",
    duration: "01:24",
    caption:
      "Recorrido técnico en consola: arquitectura Mediator sin crates externos, derivación Argon2id RFC 9106 y flujo de evidencia OSINT.",
    chapters: [
      { time: "00:00", title: "HXSCAN-RUST v3.0 · Mediator Pipeline" },
      { time: "00:32", title: "hoxLock · OsRng + Argon2id (64 MiB)" },
      { time: "00:58", title: "MTD-HX · 8-Phase OSINT Dossier" },
    ],
  },
  contact: {
    email: "horacio.infosec@gmail.com",
    githubUrl: "https://github.com/hoxtxnDev",
    availability: "Software Engineering · Offensive Security · Systems",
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
    context: "Systems Security · Rust std (0 deps)",
    summary:
      "Motor de reconocimiento de red escrito íntegramente sobre la biblioteca estándar de Rust. Separa descubrimiento, escaneo, fingerprinting TLS/X.509, heurística anti-honeypot y reporte bajo un patrón Mediator estricto sin acoplamiento entre módulos.",
    problem:
      "Los escáneres tradicionales suelen crecer como scripts monolíticos o cadenas frágiles con decenas de crates externos difíciles de auditar. Cuando un servicio simula puertos abiertos o responde con banners engañosos (honeypots), el pipeline pierde precisión o contamina la fase de auditoría.",
    architecture:
      "Implementa un patrón Mediator puro centralizado en `ScanController` que coordina 6 colegas completamente desacoplados (`Discovery`, `Scanner`, `Fingerprint`, `Honeypot`, `Audit` y `Report`) con 0 imports cruzados. Toda comunicación circula exclusivamente mediante `ScanEvent` y `MediatorDirective`. Incluye lógica stealth/mutable aislada en `src/stealth.rs` y parser propio para reconocimiento de certificados TLS/X.509 sin dependencias externas.",
    tradeOff:
      "Renunciar al ecosistema de crates (Tokio, OpenSSL, Serde) exige escribir parsers TLS/X.509, concurrencia y serialización manualmente. A cambio se obtiene un binario determinista con 0 riesgo de cadena de suministro, compilación inmediata y control absoluto sobre cada socket y temporizador.",
    metrics: [
      { label: "Dependencias", value: "0 externas (100% std)" },
      { label: "Arquitectura", value: "1 Mediator + 6 colegas" },
      { label: "Imports cruzados", value: "0 entre módulos" },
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
      coverLabel: "HXSCAN-RUST v3.0 — Pipeline Mediator y salida de auditoría TCP/TLS",
      gallery: [
        {
          src: undefined,
          label: "Diagrama de flujo: ScanController, ScanEvent y MediatorDirective (6 colegas)",
          aspectRatio: "16/9",
        },
        {
          src: undefined,
          label: "Detección conductual de honeypots y telemetría de src/stealth.rs",
          aspectRatio: "4/3",
        },
        {
          src: undefined,
          label: "Extracción de metadatos TLS/X.509 y reporte final estructurado",
          aspectRatio: "4/3",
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
    context: "Applied Cryptography · Compiled CLI",
    summary:
      "Herramienta de línea de comandos orientada a generación inmediata (< 0.2s) de credenciales robustas usando entropía criptográfica del sistema operativo y derivación Argon2id endurecida lista para almacenamiento seguro.",
    problem:
      "Generar secretos y derivar hashes modernos en flujos diarios suele requerir intérpretes pesados, scripts improvisados con PRNG débiles o parámetros Argon2 mal calibrados que comprometen resistencia frente a GPU/ASIC o degradan la experiencia CLI.",
    architecture:
      "Núcleo compilado en Rust que consume `OsRng` directo del kernel para garantizar distribución uniforme y presencia verificada de mayúsculas, minúsculas, números y símbolos. Ejecuta Argon2id conforme a RFC 9106 (64 MiB de memoria, 3 pasadas, 1 hilo y sal criptográfica independiente por operación). El entrypoint verifica presencia del binario optimizado y dispara autocompilación automática en modo release, operando luego sin dependencias en runtime.",
    tradeOff:
      "Fijar 64 MiB y 3 iteraciones por defecto prioriza seguridad real y cumplimiento RFC 9106 sobre throughput masivo por segundo. Para una CLI interactiva de generación y verificación puntual, el costo queda por debajo de 0.2s manteniendo fricción prácticamente imperceptible.",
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
      coverLabel: "hoxLock — Generación OsRng y derivación Argon2id RFC 9106 en < 0.2s",
      gallery: [
        {
          src: undefined,
          label: "Salida CLI: entropía de caracteres garantizada y hash Argon2id con sal única",
          aspectRatio: "16/9",
        },
        {
          src: undefined,
          label: "Benchmark local de latencia y verificación de autocompilación release",
          aspectRatio: "4/3",
        },
      ],
    },
  },
  {
    id: "case-03",
    slug: "mtd-hx",
    title: "MTD-HX",
    subtitle:
      "Methodology for Threat Documentation — Hypothesis: marco OSINT de 8 fases con rigor técnico y respaldo legal.",
    category: "Research",
    year: "2025",
    context: "Threat Research · OSINT Methodology",
    summary:
      "Framework estructurado basado en plantillas para documentar incidentes y exposiciones de ciberseguridad usando exclusivamente fuentes públicas, separando hechos observables de hipótesis verificables y preservando cadena de evidencia.",
    problem:
      "La investigación pública en ciberseguridad suele oscilar entre hilos informales sin trazabilidad y reportes que cruzan límites éticos o legales al interactuar activamente con infraestructura de terceros sin autorización.",
    architecture:
      "Define un ciclo disciplinado de 8 fases con plantillas estandarizadas: delimitación legal del alcance, formulación de hipótesis falsables, recolección pasiva estrictamente OSINT, normalización de indicadores, verificación cruzada de fuentes, evaluación de impacto, matriz de mitigación y publicación responsable. Validado íntegramente en el caso de estudio Clínica Dávila (diciembre 2025).",
    tradeOff:
      "Restringirse al 100% a fuentes públicas (OSINT pasivo) limita la visibilidad sobre telemetría interna del afectado, pero garantiza integridad legal, reproducibilidad por terceros y cero intrusión sobre activos en producción.",
    metrics: [
      { label: "Estructura", value: "8 fases con plantillas" },
      { label: "Recolección", value: "100% OSINT público" },
      { label: "Validación", value: "Caso Clínica Dávila (Dic 2025)" },
    ],
    stack: [
      "OSINT",
      "Threat Documentation",
      "Hypothesis-Driven",
      "Evidence Chain",
      "Markdown Templates",
      "Legal Compliance",
    ],
    repoUrl: "https://github.com/hoxtxnDev/MTD-HX",
    featured: true,
    media: {
      coverSrc: undefined,
      coverLabel: "MTD-HX — Framework de 8 fases y estructura de dossier OSINT",
      gallery: [
        {
          src: undefined,
          label: "Mapa de las 8 fases: desde delimitación legal hasta validación de hipótesis",
          aspectRatio: "16/9",
        },
        {
          src: undefined,
          label: "Extracto de plantilla aplicada al caso de estudio Clínica Dávila (Dic 2025)",
          aspectRatio: "4/3",
        },
      ],
    },
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: "cap-security",
    index: "01",
    title: "Security & Offensive Recon",
    subtitle: "Superficie de ataque, auditoría de protocolos y documentación rigurosa.",
    items: [
      "Reconocimiento TCP, fingerprinting TLS/X.509 y heurística de honeypots",
      "Auditoría de APIs REST, autenticación JWT y control de acceso",
      "Criptografía aplicada: CSPRNG del kernel (OsRng) y Argon2id (RFC 9106)",
      "Investigación OSINT pasiva y reportes verificables (MTD-HX)",
      "Evaluación de tráfico con Wireshark, Suricata y entornos controlados",
    ],
  },
  {
    id: "cap-systems",
    index: "02",
    title: "Systems & Backend",
    subtitle: "Arquitectura desacoplada, bajo overhead y contratos explícitos.",
    items: [
      "Rust orientado a sistemas, cero dependencias externas y binarios nativos",
      "Patrones arquitectónicos limpios (Mediator, event-driven pipelines)",
      "APIs y microservicios robustos en Java / Spring Boot y Node.js / TypeScript",
      "Automatización CLI, concurrencia determinista y manejo estricto de errores",
      "Hardening Linux, aislamiento de procesos y principio de mínimo privilegio",
    ],
  },
  {
    id: "cap-data",
    index: "03",
    title: "Databases & Data",
    subtitle: "Modelado consistente, trazabilidad y consultas predecibles.",
    items: [
      "Diseño relacional, normalización e indexación en PostgreSQL y SQL",
      "Modelado de evidencia técnica, esquemas JSON estructurados y auditoría",
      "Integridad de credenciales, hashing con sal independiente y rotación de claves",
      "Procesamiento y correlación de logs estructurados (JSONL, telemetría de red)",
    ],
  },
  {
    id: "cap-frontend",
    index: "04",
    title: "Frontend & Delivery",
    subtitle: "Interfaces técnicas sobrias, rápidas y mantenibles en producción.",
    items: [
      "Next.js (App Router), React, TypeScript estricto y Tailwind CSS",
      "Micro-interacciones medidas con Framer Motion y accesibilidad por teclado",
      "Exportación estática, CI/CD en GitHub Actions y despliegue en GitHub Pages",
      "Documentación técnica viva y sistemas de diseño orientados a legibilidad",
    ],
  },
];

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
      "En HXSCAN-RUST v3.0, ningún módulo colega conoce la existencia de otro. Discovery, Scanner, Fingerprint, Honeypot, Audit y Report emiten eventos tipados hacia `ScanController`, que decide la siguiente directiva. Esto permite testear cada etapa de forma aislada y modificar la estrategia stealth en `src/stealth.rs` sin efectos colaterales.",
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
      "Por qué la combinación de entropía del kernel + parámetros conservadores de memoria ofrece resistencia real con latencia sub-200ms en CLI.",
    detail:
      "En hoxLock, cada contraseña se construye consumiendo directamente el CSPRNG del sistema operativo (`OsRng`) con validación de clases de caracteres, evitando sesgos de módulo. El hashing aplica Argon2id bajo RFC 9106 con sal independiente por invocación y autocompilación release para mantener una huella libre de dependencias en runtime.",
    readingTime: "03 MIN",
    repoUrl: "https://github.com/hoxtxnDev/hoxLock",
    repoLabel: "hoxLock",
  },
  {
    id: "lab-03",
    index: "03",
    date: "2025.12",
    tag: "OSINT // METHODOLOGY",
    title: "Documentación de amenazas basada en hipótesis con respaldo legal (MTD-HX)",
    summary:
      "Separar observación verificable de inferencia en 8 fases reproducibles usando solo fuentes públicas, aplicado al caso Clínica Dávila.",
    detail:
      "MTD-HX estructura cada hallazgo alrededor de una hipótesis falsable y evidencia exclusivamente OSINT. Cada plantilla fuerza a registrar timestamps, fuentes primarias, alcance legal y criterios de refutación antes de redactar conclusiones o recomendaciones de remediación.",
    readingTime: "05 MIN",
    repoUrl: "https://github.com/hoxtxnDev/MTD-HX",
    repoLabel: "MTD-HX",
  },
  {
    id: "lab-04",
    index: "04",
    date: "2026.01",
    tag: "NETWORK // HEURISTICS",
    title: "Heurística conductual de honeypots y extracción pasiva TLS/X.509",
    summary:
      "Señales temporales, densidad anómala de puertos abiertos y consistencia de certificados para evitar falsos positivos durante auditorías.",
    detail:
      "Los servicios trampa suelen delatarse por respuestas excesivamente homogéneas, banners contradictorios frente al handshake TLS o latencias sintéticas. Integrar el colega `Honeypot` antes de la fase `Audit` protege los resultados y evita desperdiciar sondas sobre señuelos.",
    readingTime: "04 MIN",
    repoUrl: "https://github.com/hoxtxnDev/HXSCAN-RUST",
    repoLabel: "HXSCAN-RUST",
  },
];
