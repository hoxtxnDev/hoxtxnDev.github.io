---
layout: ../../layouts/BaseLayout.astro
title: "Auditoría de JWT en APIs REST: errores recurrentes de implementación y checklist de hardening"
date: "2026-11-14"
category: "articulo"
target: "WEB // BACKEND // JWT"
readingTime: "7 MIN"
tags: ["jwt", "rest-api", "spring-boot", "appsec", "backend"]
excerpt: "Revisión práctica desde el lado de desarrollo y auditoría sobre verificación de algoritmos, gestión de claves, expiración de tokens y almacenamiento seguro en clientes web."
---

## Por qué fallan tantas implementaciones de JWT

JSON Web Token (RFC 7519) suele adoptarse por su portabilidad en arquitecturas stateless, pero delegar seguridad en un token autodescriptivo introduce errores sutiles cuando la librería no se configura de forma defensiva. El problema rara vez está en la criptografía subyacente, sino en aceptar decisiones del propio encabezado enviado por el cliente.

## 1. Confiar en el algoritmo declarado en el header

Un error clásico consiste en leer el campo `alg` del encabezado del token para decidir cómo verificar la firma.

| Riesgo | Causa raíz | Contramedida |
| --- | --- | --- |
| Aceptación de `alg: none` | Verificador permisivo o modo debug activo | Rechazar explícitamente tokens sin firma en el parser |
| Confusión asimétrica/simétrica | Uso de la clave pública RSA como secreto HMAC | Fijar en servidor una lista blanca con un único algoritmo esperado |
| Parámetros `jku` / `kid` sin validar | Resolución dinámica de claves desde rutas o URLs externas | Resolver `kid` únicamente contra un mapa interno controlado |

## 2. Secretos débiles y falta de rotación

Cuando se emplea `HS256` con cadenas cortas o reutilizadas en múltiples entornos, cualquier filtración de un token expone la integridad del sistema de sesiones. Para servicios distribuidos resulta preferible `RS256` o `EdDSA` con claves administradas mediante un endpoint `JWKS` interno y rotación periódica.

```java
// Ejemplo defensivo en Spring Security: fijar algoritmo y claims obligatorios
NimbusJwtDecoder decoder = NimbusJwtDecoder
    .withPublicKey(rsaPublicKey)
    .signatureAlgorithm(SignatureAlgorithm.RS256)
    .build();

OAuth2TokenValidator<Jwt> validator = new DelegatingOAuth2TokenValidator<>(
    JwtValidators.createDefaultWithIssuer("https://auth.hoxtxndev.local"),
    new JwtClaimValidator<List<String>>("aud", aud -> aud != null && aud.contains("orders-api"))
);

decoder.setJwtValidator(validator);
```

## 3. Validación incompleta de claims temporales y de contexto

En auditorías de microservicios es frecuente ver APIs que comprueban la firma, pero omiten validar quién emitió el token y para qué servicio fue creado:

1. **`exp` (Expiration Time):** mantener ventanas cortas (5 a 15 minutos) para access tokens y usar refresh tokens rotatorios con revocación en servidor.
2. **`iss` y `aud`:** impiden que un token emitido para un módulo de soporte pueda reutilizarse en una API administrativa.
3. **`jti` (JWT ID):** útil cuando se requiere revocación inmediata ante cierre de sesión o cambio de contraseña.

## 4. Almacenamiento en cliente y superficie XSS

Guardar tokens de acceso en `localStorage` simplifica el código frontend, pero cualquier script inyectado en el origen puede leerlos directamente.

> Si una aplicación web tradicional consume su propia API bajo el mismo sitio, preferir cookies con atributos `HttpOnly`, `Secure` y `SameSite=Lax` (o `Strict`), acompañadas de protección CSRF adecuada.

## Checklist rápido de auditoría

- [ ] Algoritmo fijado del lado del servidor (nunca inferido del header del token).
- [ ] Validación estricta de `exp`, `nbf`, `iss` y `aud`.
- [ ] Claves privadas fuera del repositorio y rotables mediante `kid` en lista blanca.
- [ ] Tokens excluidos de logs de proxy, query strings y trazas de error.
- [ ] Mecanismo real de invalidación en logout y revocación de sesiones activas.
