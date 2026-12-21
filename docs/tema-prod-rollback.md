---
title: Prod con aprobación y rollback
---

# Prod con aprobación y rollback

Dev puede publicar solo. Prod es donde están los usuarios, así que una persona debe decir "sí".

## Cómo se logra

| Pieza | Para qué |
|---|---|
| Environment `prod` | Un ambiente de GitHub con reglas propias |
| Required reviewers | Quién debe aprobar antes de que corra |
| `workflow_dispatch` | El workflow se lanza a mano, con un botón |
| Rol de AWS distinto | El rol de prod solo acepta el ambiente `prod` |

## Dev contra prod

| | Dev | Prod |
|---|---|---|
| Quién lo dispara | Cada merge a `main` | Una persona |
| Aprobación | No | Sí |
| Usuarios | Tú y el equipo | Reales |
| Rol de AWS | Solo dev | Solo prod |

## Rollback

Rollback es volver a publicar una versión vieja que sí funcionaba. En nuestro workflow se hace pasando un commit anterior en `ref`.

| Paso | Acción |
|---|---|
| 1 | Detecta el problema |
| 2 | Busca el commit bueno en la pestaña Commits |
| 3 | Run workflow con ese SHA en `ref` |
| 4 | Aprueba y verifica el sitio |

Regla: primero vuelve a lo bueno, después investiga. El arreglo se hace con calma, en un PR.

## Después de publicar: vigilar

Publicar no es el final. Hay que ver si la app está sana: errores, lentitud, uso. Eso se llama monitoreo y observabilidad. Está en [Referencias](referencias.html#monitoreo-y-observabilidad).

## Errores comunes

| Síntoma | Causa probable |
|---|---|
| El job no pide aprobación | Falta activar Required reviewers en `prod` |
| `Not authorized` en prod | La trust policy del rol dice `dev` y no `prod` |
| El rollback publica lo mismo | Pasaste `main` y no el SHA anterior |

## Nota

Los revisores requeridos funcionan gratis en repos públicos. En privados necesitan un plan de pago.

## Cómo explicarlo

Pregunta: "¿Quién aprueba un cambio a prod en tu trabajo hoy?". Muestra que el botón de aprobar deja registro de quién y cuándo.

## Ejercicio

[07 · Prod y rollback](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/07-prod-rollback.md)

## Para saber más

- [Environments en GitHub](https://docs.github.com/actions/deployment/targeting-different-environments)
- [Eventos manuales: workflow_dispatch](https://docs.github.com/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#workflow_dispatch)

[← Sesión 2](sesion-2.html)
