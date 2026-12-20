# Ejercicios

Cada ejercicio tiene: meta, pasos y cómo saber que terminaste.

| Sesión | # | Ejercicio | Listo cuando |
|---|---|---|---|
| 1 | [01](01-git-pr.md) | Git y PR | Tu PR está fusionado |
| 1 | [02](02-aws-a-mano.md) | AWS a mano | Tu sitio abre desde CloudFront |
| 1 o 2 | [02b](02b-terraform.md) | Terraform (complementa 02) | Dev y prod salen del mismo código |
| 1 | [03](03-primer-pipeline.md) | Primer pipeline | El PR muestra un check verde |
| 1 | [04](04-pruebas.md) | Lint y pruebas unitarias | Una prueba rota pone el PR en rojo |
| 2 | [05](05-e2e.md) | Pruebas e2e | Playwright corre en el pipeline |
| 2 | [06](06-deploy-dev.md) | Deploy a dev | Un merge actualiza el sitio dev |
| 2 | [07](07-prod-rollback.md) | Prod y rollback | Prod pide aprobación y puedes volver atrás |
| 2 | [08](08-limpieza.md) | Limpieza | Borraste los recursos de AWS |

## La app

La carpeta `app/` tiene una tienda con **dos microfrontends**:

| Pieza | Qué hace |
|---|---|
| `shell/` | Página que carga a los otros dos |
| `mfe-catalog/` | Lista productos y avisa con un evento |
| `mfe-cart/` | Escucha el evento y suma el total |

Comandos: `npm run lint`, `npm test`, `npm run build`, `npm run preview`, `npm run e2e`.
