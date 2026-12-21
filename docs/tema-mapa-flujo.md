---
title: Mapa del flujo
---

# Mapa del flujo

Es el camino que recorre un cambio, desde tu laptop hasta los usuarios. Cada parada revisa algo antes de dejarlo pasar.

| Etapa | Qué pasa | Quién lo hace | Herramienta del curso |
|---|---|---|---|
| Código | Escribes el cambio en una rama | Tú | Git |
| PR | Pides que revisen el cambio | Tú y un compañero | GitHub Pull Request |
| Pruebas | Se revisa solo: lint, pruebas, build | Una máquina | GitHub Actions |
| Dev | Se publica en un sitio de prueba | Una máquina | AWS S3 + CloudFront |
| Aprobar | Una persona dice "sí, a prod" | Una persona | GitHub Environments |
| Prod | Se publica para los usuarios | Una máquina | AWS S3 + CloudFront |

## Palabras que vas a oír

| Palabra | Significado simple |
|---|---|
| Pipeline | La cadena de pasos automáticos de arriba |
| CI (integración continua) | Cada cambio se construye y se prueba solo |
| CD (entrega continua) | Cada cambio queda listo para publicar |
| Despliegue continuo | Cada cambio se publica solo, sin aprobar |
| Ambiente | Una copia de la app: dev para probar, prod para usuarios |
| Rollback | Volver a una versión anterior que sí funcionaba |
| Artefacto | El resultado del build (la carpeta `dist`) |

## Cómo explicarlo (5 minutos)

1. Pregunta: "¿Cómo publicas hoy tu app?" Casi siempre es `npm run build` y subir archivos a mano.
2. Di: "Hoy haces 5 cosas a mano. Pueden olvidarse o hacerse mal. El pipeline las hace igual siempre."
3. Dibuja las 6 etapas en una pizarra. Pregunta qué falla si se salta una.
4. Cierra: "Hoy automatizamos hasta prod. Lo que falta es vigilar la app después (monitoreo)."

## Una imagen para recordarlo

Una fábrica con controles de calidad. Si una pieza sale mal, la banda se detiene antes de llegar al cliente. Es más barato parar en dev que arreglar en prod.

## Preguntas para el alumno

- ¿Qué pasaría hoy si publicas con un error?
- ¿En qué etapa prefieres encontrar un error? ¿Por qué?
- ¿Qué cosas NO debería hacer una máquina sin que una persona apruebe?

## Para saber más

- [Presentación de DevOps](https://docs.google.com/presentation/d/1OvpJ89hZba-M85yd8S6tfn66c-KrmzwN6zqGcC4HCu4/edit?usp=sharing)
- [Qué es CI/CD (GitHub)](https://github.com/resources/articles/devops/ci-cd)
- [Monitoreo y observabilidad](referencias.html#monitoreo-y-observabilidad): lo que sigue después de prod

[← Sesión 1](sesion-1.html)
