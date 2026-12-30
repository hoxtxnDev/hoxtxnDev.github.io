---
layout: ../../layouts/BaseLayout.astro
title: "HTB Linux — Ironveil: enumeración web, inclusión insegura de archivos y revisión de permisos SUID"
date: "2026-12-20"
category: "writeup"
target: "HTB // LINUX // MEDIUM"
readingTime: "6 MIN"
tags: ["htb", "linux", "web", "suid", "hardening"]
excerpt: "Notas metodológicas de laboratorio sobre la máquina Ironveil: descubrimiento de servicios HTTP, análisis de rutas dinámicas mal saneadas y auditoría de privilegios locales en Linux."
---

## Resumen del entorno

**Ironveil** es una máquina de práctica Linux orientada a reforzar disciplina de enumeración y revisión de configuraciones por defecto. El recorrido completo se divide en tres fases claras: reconocimiento de superficie web, análisis de validación insuficiente de parámetros de plantilla y auditoría de binarios con bits especiales en el sistema de archivos.

| Parámetro | Valor de laboratorio |
| --- | --- |
| Plataforma | Hack The Box (entorno controlado) |
| Sistema objetivo | Debian Linux (x86_64) |
| Superficie inicial | SSH (22/tcp), Nginx (80/tcp) |
| Foco técnico | Validación de rutas de archivo y principio de mínimo privilegio |

## 1. Reconocimiento inicial

Antes de abrir el navegador, la regla es levantar un inventario limpio de puertos y cabeceras HTTP para evitar suposiciones.

```bash
# Inventario inicial de servicios en el host de laboratorio
nmap -sV -p 22,80 10.10.11.42
curl -I http://ironveil.htb/
```

El encabezado `Server: nginx` devolvió una redirección hacia un virtual host interno (`portal.ironveil.htb`). Agregar la entrada correspondiente en `/etc/hosts` desbloqueó un panel de documentación estática con soporte para previsualizar manuales según el parámetro `doc`.

## 2. Análisis de la aplicación web

Al inspeccionar el flujo de carga de plantillas en el controlador PHP de pruebas, se detectó que el parámetro recibido por query string se concatenaba directamente al resolver archivos locales sin una lista blanca estricta.

```php
// Patrón vulnerable observado durante la revisión de código
$page = $_GET['doc'] ?? 'overview';
include "/var/www/portal/docs/" . $page . ".php";
```

### Puntos clave del diagnóstico

- El código confiaba en la entrada del cliente para construir rutas del sistema de archivos.
- No se normalizaba la ruta resultante ni se comprobaba que permaneciera dentro del directorio base `/var/www/portal/docs/`.
- Los permisos de lectura del proceso web eran más amplios de lo necesario, permitiendo consultar archivos de configuración que no correspondían al contexto público.

### Corrección recomendada

En cualquier aplicación productiva, las vistas seleccionables por parámetro deben mapearse mediante una lista explícita de claves permitidas:

```php
$allowed = [
    'overview' => __DIR__ . '/docs/overview.php',
    'status'   => __DIR__ . '/docs/status.php',
    'faq'      => __DIR__ . '/docs/faq.php',
];

$key = $_GET['doc'] ?? 'overview';
$target = $allowed[$key] ?? $allowed['overview'];
include $target;
```

## 3. Auditoría de privilegios locales

Una vez obtenida visibilidad dentro del host de laboratorio con el usuario de servicio, el siguiente paso fue inventariar tareas programadas, capacidades POSIX (`getcap`) y binarios con el bit SUID activo.

```bash
# Revisión estándar de binarios con bit SUID en sistemas Linux
find / -perm -4000 -type f 2>/dev/null
```

Entre los resultados estándar del sistema apareció una utilidad administrativa personalizada en `/usr/local/bin/log-rotate-helper`. Al revisarla con `strings` y comprobar su comportamiento, se observó que invocaba utilidades del sistema usando nombres relativos en lugar de rutas absolutas, dependiendo de la variable de entorno `PATH` del usuario que la ejecutaba.

## 4. Caminos descartados y lecciones

- **Fuerza bruta sobre SSH:** descartada desde el inicio; la configuración solo aceptaba autenticación por clave pública.
- **Subdominios adicionales:** la enumeración devolvió respuestas idénticas (mismo tamaño de cuerpo), por lo que filtrar por longitud evitó falsos positivos.
- **Mitigación integral:** eliminar el bit SUID innecesario, invocar siempre binarios por ruta absoluta (`/usr/bin/...`), restringir permisos mediante `sudoers` granular y aislar el usuario web con `open_basedir` y perfiles de AppArmor.
