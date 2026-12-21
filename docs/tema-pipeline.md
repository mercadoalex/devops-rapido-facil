---
title: Primer pipeline
---

# Primer pipeline con GitHub Actions

Un pipeline es un archivo de texto (YAML) que dice qué hacer cada vez que pasa algo en el repo. GitHub lo ejecuta en una máquina temporal.

## Piezas

| Palabra | Significado simple | Ejemplo en `ci.yml` |
|---|---|---|
| Workflow | El archivo completo | `.github/workflows/ci.yml` |
| Evento (`on`) | Qué lo dispara | `pull_request` |
| Job | Un grupo de pasos en una máquina | `ci` |
| Runner (`runs-on`) | La máquina | `ubuntu-latest` |
| Step | Un paso | `run: npm test` |
| Action (`uses`) | Un paso ya hecho por otros | `actions/checkout@v4` |

## Lo que hace nuestro `ci.yml`

| Paso | Para qué |
|---|---|
| `checkout` | Baja tu código a la máquina |
| `setup-node` | Instala Node 20 y guarda caché |
| `npm ci` | Instala exactamente lo del `package-lock.json` |
| `npm run lint` | Revisa estilo y errores tontos |
| `npm test` | Corre pruebas unitarias |
| `npm run build` | Construye la app |

## Continuous Delivery contra Continuous Deployment

Las dos se abrevian CD y se confunden mucho. La diferencia es **quién da el último paso hacia producción**.

| | Continuous Delivery (entrega continua) | Continuous Deployment (despliegue continuo) |
|---|---|---|
| Cambio listo para publicar | Sí, siempre | Sí, siempre |
| Quién publica en prod | **Una persona** aprueba o presiona el botón | **Nadie**: se publica solo si pasan las pruebas |
| Riesgo | Menor: hay una revisión humana | Mayor: todo depende de las pruebas |
| Requiere | Pruebas confiables | Pruebas muy confiables, monitoreo y rollback rápido |
| Dónde se usa | Empresas reguladas, cambios delicados | Equipos con pruebas maduras y cambios pequeños y frecuentes |

En una línea: en Delivery **puedes** publicar cuando quieras. En Deployment **se publica** solo.

### En nuestro curso

| Ambiente | Qué hacemos | Es |
|---|---|---|
| Dev | Cada merge a `main` publica solo | Continuous Deployment |
| Prod | Una persona aprueba antes de publicar | Continuous Delivery |

Muchas empresas hacen justo esto: despliegue continuo en los ambientes bajos y entrega continua en producción.

### La CI que va antes

CI (integración continua) es el paso previo: cada cambio se construye y se prueba solo. Sin CI no hay ni Delivery ni Deployment.

| Sigla | Qué automatiza |
|---|---|
| CI | Construir y probar cada cambio |
| CD (Delivery) | Dejar el cambio listo para publicar |
| CD (Deployment) | Publicarlo sin intervención humana |

## `npm ci` o `npm install`

`npm install` puede cambiar versiones. `npm ci` instala lo del lock, siempre igual. En pipelines usa `npm ci`.

## Opciones que cuidan tu bolsillo

| Opción | Efecto |
|---|---|
| `timeout-minutes: 10` | Corta el job si se cuelga |
| `concurrency` con `cancel-in-progress` | Cancela la corrida vieja si subes otro commit |
| `on: pull_request` | No corre en cada push a cualquier rama |

## Errores comunes

| Error | Causa probable |
|---|---|
| `package.json not found` | Falta `working-directory: app` |
| El workflow no aparece | El archivo no está en `.github/workflows/` |
| Error de sintaxis | Indentación del YAML: usa 2 espacios, nunca tabs |
| Falla solo en CI | Tu laptop tiene algo que la máquina no: otra versión de Node |

## Cómo explicarlo

Es tu `npm run build` de siempre, pero lo ejecuta una máquina limpia. Si funciona ahí, funciona para cualquiera.

## Ejercicio

[03 · Primer pipeline](ejercicio-03-primer-pipeline.html)

## Para saber más

- [Documentación de GitHub Actions](https://docs.github.com/actions)
- [Sintaxis de workflows](https://docs.github.com/actions/writing-workflows)

[← Sesión 1](sesion-1.html)
