import type { LabVlogEntry } from "@/types/portfolio";

/**
 * Bitácora / Vlog de laboratorios resueltos por hoxtxnDev.
 *
 * Para publicar un nuevo laboratorio:
 * 1. Duplica un objeto dentro de `LAB_VLOG_ENTRIES`.
 * 2. Define un `slug` único (generará automáticamente `/labs/<slug>/`).
 * 3. Opcionalmente agrega una captura en `public/media/` y asígnala en `coverSrc`.
 */
export const LAB_VLOG_ENTRIES: LabVlogEntry[] = [
  {
    slug: "htb-ironveil-linux",
    date: "2026-12-20",
    category: "Hack The Box",
    platform: "Hack The Box",
    target: "Linux · Medium · Entorno de laboratorio",
    difficulty: "Medium",
    status: "Resuelto",
    readingTime: "6 min",
    title: "HTB Linux — Ironveil: enumeración web, validación de rutas y revisión SUID",
    summary:
      "Recorrido directo de cómo resolví una máquina Linux centrada en virtual hosts ocultos, inclusión insegura de plantillas y permisos SUID mal configurados.",
    objective:
      "Documentar el razonamiento real paso a paso — desde el inventario inicial de puertos hasta entender por qué fallaron las validaciones de archivo y privilegios locales, incluyendo lo que descarté en el camino.",
    tags: ["htb", "linux", "web", "suid", "hardening"],
    coverSrc: undefined,
    coverLabel: "HTB Ironveil — Enumeración HTTP, análisis de código y auditoría local",
    previewId: "hxscan-cover",
    steps: [
      {
        phase: "01 // Reconocimiento",
        title: "Inventario limpio de puertos y descubrimiento de vhost",
        notes:
          "Partí con escaneo acotado de puertos y revisión de cabeceras HTTP para no perder tiempo en suposiciones. El servidor Nginx respondía con redirección hacia un subdominio interno de documentación (`portal.ironveil.htb`).",
        snippetLabel: "Recon inicial",
        snippet: `nmap -sV -p 22,80 10.10.11.42
curl -I http://ironveil.htb/`,
      },
      {
        phase: "02 // Análisis de la aplicación",
        title: "Parámetro dinámico sin lista blanca de plantillas",
        notes:
          "Al revisar el flujo del visor de documentación, noté que el parámetro `doc` se concatenaba directamente al resolver archivos locales sin normalizar la ruta ni verificar que permaneciera dentro del directorio permitido.",
        snippetLabel: "Patrón observado vs. corrección",
        snippet: `// Patrón inseguro
$target = "/var/www/portal/docs/" . ($_GET['doc'] ?? 'overview') . ".php";

// Mitigación recomendada: mapa explícito de vistas permitidas
$allowed = ['overview' => __DIR__ . '/docs/overview.php'];`,
      },
      {
        phase: "03 // Revisión local de privilegios",
        title: "Binario administrativo SUID con dependencia de PATH",
        notes:
          "Dentro del entorno de pruebas revisé tareas programadas, capacidades POSIX y binarios con bit SUID. Apareció una utilidad propia en `/usr/local/bin/log-rotate-helper` que invocaba comandos del sistema usando nombres relativos en vez de rutas absolutas.",
        snippetLabel: "Auditoría de binarios SUID",
        snippet: `find / -perm -4000 -type f 2>/dev/null
strings /usr/local/bin/log-rotate-helper | head -n 20`,
      },
    ],
    deadEnds: [
      "SSH solo aceptaba autenticación por clave pública; cualquier intento de diccionario era pérdida de tiempo.",
      "El fuzzing de subdominios devolvía respuestas idénticas en tamaño; filtrar por longitud limpió el ruido al instante.",
    ],
    takeaways: [
      "Siempre mapear parámetros de vistas contra una whitelist cerrada en lugar de concatenar rutas.",
      "Evitar bits SUID en utilidades personalizadas y referenciar siempre binarios por ruta absoluta (`/usr/bin/...`).",
      "Aislar procesos web con `open_basedir` y perfiles mínimos de permisos en Linux.",
    ],
  },
  {
    slug: "nmap-vs-suricata-lab",
    date: "2026-11-18",
    category: "Red / SOC",
    platform: "Home Lab aislado",
    target: "192.168.56.0/24 · Suricata + Wireshark",
    difficulty: "Lab propio",
    status: "Resuelto",
    readingTime: "5 min",
    title: "Laboratorio Nmap vs Suricata: qué ve realmente un IDS cuando cambias tiempos",
    summary:
      "Monté una red virtual cerrada con Suricata y Wireshark para medir la huella real de distintos perfiles de timing y observar qué dispara alertas en `eve.json`.",
    objective:
      "Dejar de repetir teoría sobre escaneo sigiloso y medir directamente en paquetes PCAP y logs del sensor cómo responde un motor IDS moderno ante distintas cadencias.",
    tags: ["nmap", "suricata", "soc", "wireshark", "detection"],
    coverSrc: undefined,
    coverLabel: "Lab Nmap vs Suricata — Comparativa de timing y alertas en eve.json",
    previewId: "hxscan-stealth",
    steps: [
      {
        phase: "01 // Topología aislada",
        title: "Dos VMs en subred privada sin salida externa",
        notes:
          "Configuré `VM-Scanner (192.168.56.10)` y `VM-Target + Suricata (192.168.56.20)` en `vboxnet0`, capturando el tráfico con `tcpdump` y monitoreando `/var/log/suricata/eve.json` en paralelo.",
        snippetLabel: "Inspección de alertas en tiempo real",
        snippet: `jq 'select(.event_type=="alert") | {ts: .timestamp, src: .src_ip, sig: .alert.signature}' \\
  /var/log/suricata/eve.json`,
      },
      {
        phase: "02 // Comparativa de cadencia",
        title: "Ráfaga (-T4) vs pausado (-T2 / --scan-delay)",
        notes:
          "Con `-T4` las reglas por umbral dispararon casi de inmediato. Bajar a `-T2` y `--scan-delay 2s` eliminó los picos de 1 segundo, pero la correlación por ventana de 30 segundos y la acumulación de respuestas `TCP RST` siguieron delatando el origen.",
        snippetLabel: "Filtro de verificación en Wireshark",
        snippet: `tcp.flags.syn == 1 and tcp.flags.ack == 0
tcp.flags.reset == 1`,
      },
      {
        phase: "03 // Regla defensiva",
        title: "Ajuste de umbrales para reducir falsos positivos",
        notes:
          "Probé una regla propia en el laboratorio usando `threshold: type both` para capturar múltiples intentos SYN dentro de una ventana acotada sin saturar el log ante tráfico normal.",
        snippetLabel: "Regla didáctica de laboratorio",
        snippet: `alert tcp $HOME_NET any -> $HOME_NET any (
  msg:"LAB RECON - Multiple SYN probes detected";
  flags:S,12;
  threshold:type both, track by_src, count 20, seconds 30;
  sid:9000101; rev:1;
)`,
      },
    ],
    deadEnds: [
      "Asumir que fragmentar paquetes pasa desapercibido: Suricata reensambla IP antes de evaluar y además levanta anomalías de fragmentación.",
    ],
    takeaways: [
      "Bajar la velocidad reduce ruido instantáneo, pero no borra la firma en registros de flujo (NetFlow/Zeek).",
      "Cruzar logs del IDS con Wireshark acelera muchísimo el criterio tanto para recon como para análisis SOC.",
    ],
  },
  {
    slug: "jwt-hardening-rest-lab",
    date: "2026-10-29",
    category: "Web / API",
    platform: "Lab AppSec / Spring Boot",
    target: "REST API · JWT RFC 7519",
    difficulty: "Práctico",
    status: "Resuelto",
    readingTime: "6 min",
    title: "Auditoría de JWT en APIs REST: errores que encontré al revisar validadores",
    summary:
      "Notas prácticas desde desarrollo backend y pentesting web sobre algoritmos aceptados, validación de claims (`iss`, `aud`, `exp`) y configuración segura en Spring Security.",
    objective:
      "Reproducir en un microservicio propio los fallos de configuración más frecuentes en JWT y dejar una plantilla limpia de verificación estricta del lado servidor.",
    tags: ["jwt", "spring-boot", "appsec", "rest-api", "backend"],
    coverSrc: undefined,
    coverLabel: "Lab JWT — Verificación estricta de firma y claims en Spring Security",
    previewId: "hoxlock-cli",
    steps: [
      {
        phase: "01 // Revisión del validador",
        title: "Nunca confiar en el campo `alg` que envía el cliente",
        notes:
          "El fallo de fondo en la mayoría de implementaciones débiles es usar el encabezado del token para elegir el algoritmo de verificación o admitir claves sin lista blanca. La solución es fijar el algoritmo esperado directamente en el servidor.",
        snippetLabel: "Validación estricta en Spring Security",
        snippet: `NimbusJwtDecoder decoder = NimbusJwtDecoder
    .withPublicKey(rsaPublicKey)
    .signatureAlgorithm(SignatureAlgorithm.RS256)
    .build();`,
      },
      {
        phase: "02 // Claims temporales y de contexto",
        title: "Validar emisor (`iss`), audiencia (`aud`) y expiración corta",
        notes:
          "Verificar la firma no basta si un token emitido para otro módulo se acepta en un servicio distinto. Añadir validadores combinados asegura que el token corresponda exactamente a esta API y tenga ventana corta.",
        snippetLabel: "Validador compuesto de claims",
        snippet: `OAuth2TokenValidator<Jwt> validator = new DelegatingOAuth2TokenValidator<>(
    JwtValidators.createDefaultWithIssuer("https://auth.lab.local"),
    new JwtClaimValidator<List<String>>("aud", a -> a != null && a.contains("orders-api"))
);
decoder.setJwtValidator(validator);`,
      },
      {
        phase: "03 // Almacenamiento en cliente",
        title: "Cookies HttpOnly vs localStorage",
        notes:
          "Cuando frontend y API comparten sitio, mover la sesión a cookies `HttpOnly`, `Secure` y `SameSite=Lax` junto a protección CSRF reduce drásticamente el impacto de un eventual XSS frente a guardar access tokens en `localStorage`.",
      },
    ],
    deadEnds: [
      "Rotar claves sin soportar múltiples `kid` en lista blanca rompió sesiones activas durante las primeras pruebas de despliegue.",
    ],
    takeaways: [
      "Fijar algoritmo (`RS256` o `EdDSA`) y claves públicas desde configuración controlada en servidor.",
      "Mantener expiraciones cortas y excluir tokens de logs de proxy y query strings.",
    ],
  },
];
