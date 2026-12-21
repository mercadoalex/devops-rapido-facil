---
title: Lint y pruebas unitarias
---

# Lint y pruebas unitarias

Una prueba es código que revisa tu código. Si falla, el pipeline se pone rojo y el cambio no entra.

## Tres capas

| Capa | Qué revisa | Velocidad | Ejemplo en la app |
|---|---|---|---|
| Lint (ESLint) | Errores y mal estilo, sin ejecutar | Segundos | Variable sin usar |
| Unitaria (Vitest) | Una función sola | Segundos | `total()` suma bien |
| e2e (Playwright) | La app completa en un navegador | Minutos | Clic en Agregar cambia el total |

La regla: muchas pruebas rápidas, pocas lentas.

## Una buena prueba unitaria

| Parte | Ejemplo |
|---|---|
| Preparar | Un carrito con una taza |
| Actuar | Llamar `addItem` otra vez con la taza |
| Revisar | La cantidad es 2 |

## Qué probar y qué no

- Prueba reglas: totales, formatos, validaciones.
- No pruebes que React o el navegador funcionan.
- Una prueba debe dar el mismo resultado siempre. Si a veces falla sin razón, se llama *flaky* y hay que arreglarla.

## Por qué en el pipeline

En tu laptop las pruebas dependen de que te acuerdes. En el pipeline corren siempre, con todos.

## Cómo explicarlo

Rompe el código a propósito frente al alumno. Muestra el PR en rojo. Es la forma más rápida de que entienda para qué sirve.

## Errores comunes

| Síntoma | Causa probable |
|---|---|
| Vitest corre archivos e2e | Falta `exclude` en `vitest.config.js` |
| `describe is not defined` | Falta `import { describe, it, expect } from 'vitest'` |
| Lint se queja de `window` | Falta declarar globals del navegador en `eslint.config.js` |

## Ejercicio

[04 · Lint y pruebas](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/04-pruebas.md)

## Para saber más

- [Vitest](https://vitest.dev/guide/)
- [ESLint](https://eslint.org/docs/latest/use/getting-started)

[← Sesión 1](sesion-1.html)
