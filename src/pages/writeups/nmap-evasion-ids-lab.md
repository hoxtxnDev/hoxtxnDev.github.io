---
layout: ../../layouts/BaseLayout.astro
title: "Laboratorio Nmap vs IDS: midiendo huella de red, tiempos de sonda y alertas en Suricata"
date: "2026-10-08"
category: "lab"
target: "LAB // RED // SURICATA"
readingTime: "5 MIN"
tags: ["nmap", "ids", "suricata", "wireshark", "networking"]
excerpt: "Comparativa controlada en red virtual aislada para observar cómo impactan las plantillas de timing y el volumen de paquetes en la telemetría de Wireshark y en las reglas de detección."
---

## Objetivo del laboratorio

Cuando se aprende reconocimiento de red suele repetirse que ajustar tiempos en `nmap` reduce el ruido, pero rara vez se mide qué ve exactamente el equipo defensor del otro lado. Monté una topología local aislada (sin salida a internet) con dos máquinas virtuales y un sensor **Suricata** en modo IDS para comparar trazas PCAP frente a eventos `eve.json`.

## Topología controlada

```text
[VM-Scanner: 192.168.56.10] ──(vboxnet0)──> [VM-Target + Suricata: 192.168.56.20]
                                                    │
                                                    └──> /var/log/suricata/eve.json
```

Todo el tráfico quedó confinado a la subred `192.168.56.0/24` para capturar paquetes con `tcpdump` y revisar la respuesta real del motor de firmas.

## 1. Comparativa de perfiles de timing

Se ejecutaron pruebas equivalentes sobre el mismo conjunto reducido de puertos de laboratorio variando la cadencia de sondas:

| Perfil | Intervalo aproximado | Paquetes observados | Comportamiento en Suricata |
| --- | --- | --- | --- |
| `-T4` (Aggressive) | Ráfaga rápida | Alto pico por segundo | Dispara alertas de umbral de escaneo casi de inmediato |
| `-T3` (Normal) | Moderado | Flujo sostenido | Detectado por correlación de múltiples puertos en ventana corta |
| `-T2` (Polite) | ~400 ms entre sondas | Flujo espaciado | Reduce ruido instantáneo, pero sigue visible en agregación temporal |
| `--scan-delay 2s` | 2000 ms fijo | Mínima tasa instantánea | Detectable mediante reglas de anomalía por duración y puertos cerrados (`RST`) |

## 2. Observaciones en Wireshark y `eve.json`

Al cruzar los filtros de Wireshark (`tcp.flags.syn == 1 and tcp.flags.ack == 0`) con los logs del IDS surgieron tres conclusiones prácticas muy valiosas tanto para pentesting autorizado como para defensa:

```bash
# Inspección rápida de alertas generadas en el sensor del laboratorio
jq 'select(.event_type=="alert") | {ts: .timestamp, src: .src_ip, sig: .alert.signature}' \
  /var/log/suricata/eve.json
```

1. **La cadencia no elimina la huella:** bajar la velocidad puede evitar disparadores basados únicamente en picos de un segundo, pero las conexiones hacia puertos inexistentes generan respuestas `TCP RST` fáciles de correlacionar en un SIEM.
2. **La fragmentación moderna rara vez pasa inadvertida:** los motores actuales como Suricata reensamblan paquetes IP antes de evaluar firmas y suelen marcar la fragmentación anómala como señal sospechosa por sí sola.
3. **Los registros de flujo (NetFlow/Zeek) complementan al IDS:** incluso sin firma específica, un host interno que toca decenas de puertos cerrados sobresale de inmediato frente a la línea base de la red.

## 3. Regla defensiva de verificación

Para validar detección en entornos propios conviene probar umbrales ajustados a la telemetría real de cada segmento y evitar fatiga de alertas:

```text
# Ejemplo didáctico de verificación de umbral en laboratorio aislado
alert tcp $HOME_NET any -> $HOME_NET any (
  msg:"LAB RECON - Multiple SYN probes detected";
  flags:S,12;
  threshold:type both, track by_src, count 20, seconds 30;
  sid:9000101;
  rev:1;
)
```

## Conclusión

Medir las pruebas desde el lado defensor cambia por completo la perspectiva: permite diseñar evaluaciones más limpias y precisas, y al mismo tiempo ayuda a escribir reglas de monitoreo con menor tasa de falsos positivos.
