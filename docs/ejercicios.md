---
title: Ejercicios
---

# Ejercicios

Cada ejercicio tiene: meta, pasos y cómo saber que terminaste.

| Sesión | # | Ejercicio | Listo cuando |
|---|---|---|---|
| 1 | 01 | [Git y PR](ejercicio-01-git-pr.html) | Tu PR está fusionado |
| 1 | 02 | [AWS a mano](ejercicio-02-aws-a-mano.html) | Tu sitio abre desde CloudFront |
| 1 | 03 | [Primer pipeline](ejercicio-03-primer-pipeline.html) | El PR muestra un check verde |
| 1 | 04 | [Lint y pruebas unitarias](ejercicio-04-pruebas.html) | Una prueba rota pone el PR en rojo |
| 2 | 02b | [Terraform (complementa 02)](ejercicio-02b-terraform.html) | Dev y prod salen del mismo código |
| 2 | 05 | [Pruebas e2e](ejercicio-05-e2e.html) | Playwright corre en el pipeline |
| 2 | 06 | [Deploy a dev](ejercicio-06-deploy-dev.html) | Un merge actualiza el sitio dev |
| 2 | 07 | [Prod y rollback](ejercicio-07-prod-rollback.html) | Prod pide aprobación y puedes volver atrás |
| 2 | 08 | [Limpieza](ejercicio-08-limpieza.html) | Borraste los recursos de AWS |

## La app

La carpeta [`app/`](https://github.com/mercadoalex/devops-rapido-facil/tree/main/app) tiene una tienda con **dos microfrontends**:

| Pieza | Qué hace |
|---|---|
| `shell/` | Página que carga a los otros dos |
| `mfe-catalog/` | Lista productos y avisa con un evento |
| `mfe-cart/` | Escucha el evento y suma el total |

Comandos: `npm run lint`, `npm test`, `npm run build`, `npm run preview`, `npm run e2e`.

## Archivos que vas a copiar

| Carpeta | Qué tiene |
|---|---|
| [`workflows-ejemplo/`](https://github.com/mercadoalex/devops-rapido-facil/tree/main/workflows-ejemplo) | Los workflows de GitHub Actions |
| [`terraform/`](https://github.com/mercadoalex/devops-rapido-facil/tree/main/terraform) | El código de Terraform |
