---
title: Git y Pull Request
---

# Git y Pull Request

Git guarda la historia de tu código. Un Pull Request (PR) es la forma de pedir que tu cambio entre a `main` después de que lo revisen.

## Conceptos

| Palabra | Significado simple |
|---|---|
| Repositorio | La carpeta del proyecto con toda su historia |
| Commit | Una foto del código con un mensaje |
| Rama (branch) | Una línea paralela donde trabajas sin tocar `main` |
| Push | Subir tus commits a GitHub |
| Pull Request | Petición para unir tu rama con `main` |
| Merge | Unir los cambios a `main` |
| Conflicto | Dos personas cambiaron la misma línea. Hay que elegir |

## El flujo diario

| Paso | Comando |
|---|---|
| 1. Crear rama | `git checkout -b feature/mi-cambio` |
| 2. Guardar cambios | `git add -A` y `git commit -m "mensaje"` |
| 3. Subir | `git push -u origin feature/mi-cambio` |
| 4. Abrir PR | Botón en GitHub |
| 5. Revisar y fusionar | Botón **Merge** cuando los checks estén verdes |

## Por qué el PR es parte de DevOps

- El PR es el momento donde corre el pipeline. Sin PR no hay puerta de calidad.
- Otra persona ve el cambio antes de que llegue a usuarios.
- Queda un registro: quién cambió qué y por qué.

## Errores comunes

| Error | Qué hacer |
|---|---|
| Hice commit directo en `main` | Crea una rama desde ahí y no lo subas todavía |
| `git push` pide permiso | Revisa que clonaste tu repo, no el original |
| Mi PR tiene conflictos | Trae `main` a tu rama, resuelve y vuelve a subir |
| El mensaje del commit dice "cambios" | Escribe qué y por qué: "Agrega producto Gorra" |

## Cómo explicarlo

Una rama es una copia de trabajo. Si sale mal, la tiras y `main` no sufre. El PR es la pregunta: "¿Puedo meter esto?".

## Ejercicio

[01 · Git y PR](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/01-git-pr.md)

## Para saber más

- [GitHub flow](https://docs.github.com/get-started/using-github/github-flow)
- [Pro Git, libro gratis (español)](https://git-scm.com/book/es/v2)

[← Sesión 1](sesion-1.html)
