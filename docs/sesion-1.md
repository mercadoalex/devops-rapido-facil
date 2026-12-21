---
title: Sesión 1
---

# Sesión 1 (4 h): del código al primer pipeline

Cada bloque tiene una **explicación** (para entender y para explicar a otros) y un **ejercicio** (para practicar).

| Hora | Bloque | Explicación | Ejercicio | Resultado |
|---|---|---|---|---|
| 0:00–0:20 | Mapa del flujo | [Mapa del flujo](tema-mapa-flujo.html) | | Entiendes cada paso |
| 0:20–1:00 | Git, ramas y PR | [Git y PR](tema-git-pr.html) | [01](ejercicio-01-git-pr.html) | Un PR hecho por ti |
| 1:00–1:35 | AWS base | [S3 y CloudFront](tema-aws-base.html) | [02](ejercicio-02-aws-a-mano.html) | Un sitio en S3 + CloudFront |
| 1:35–2:00 | Evaluación | [Examen de la sesión 1](examen-sesion-1.html) · [Formulario](https://docs.google.com/forms/d/e/1FAIpQLScrLVJo1Gd8thy7C08vqV7yEEv6AYD0N63Np_chdqRmLRa_Xw/viewform) | | Sabemos qué reforzar |
| 2:00–2:15 | Descanso | | | |
| 2:15–3:15 | Primer pipeline | [GitHub Actions](tema-pipeline.html) | [03](ejercicio-03-primer-pipeline.html) | Build verde en cada PR |
| 3:15–4:00 | Lint y pruebas unitarias | [Pruebas](tema-pruebas.html) | [04](ejercicio-04-pruebas.html) | El pipeline falla si hay error |

## La app

Una tienda con **dos microfrontends** en la carpeta [`app/`](https://github.com/mercadoalex/devops-rapido-facil/tree/main/app):

| Pieza | Qué hace |
|---|---|
| `shell/` | Página que carga a los otros dos |
| `mfe-catalog/` | Lista productos y avisa con un evento |
| `mfe-cart/` | Escucha el evento y suma el total |

## Workflow de la sesión

- [`ci.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/ci.yml): lint, pruebas y build en cada PR.

## Tarea para la sesión 2

- Deja el repo con CI verde.
- Ten a mano: nombre de tu bucket y tu Distribution ID del ejercicio 02.
