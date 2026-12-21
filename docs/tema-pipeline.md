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

## Alternativas a GitHub Actions

Usamos GitHub Actions porque el código ya vive en GitHub. En tu trabajo puedes encontrar otras herramientas. La idea es la misma: un archivo de texto que dice qué pasos correr.

| Herramienta | Idea principal | Dónde se ve |
|---|---|---|
| [GitLab CI/CD](https://docs.gitlab.com/ci/) | Viene dentro de GitLab. Se configura con `.gitlab-ci.yml` | Equipos que usan GitLab |
| [Jenkins](https://www.jenkins.io) | Servidor propio, muy flexible, con muchos plugins. Hay que mantenerlo | Empresas con años de historia y mucho código propio |
| [CircleCI](https://circleci.com) | Servicio en la nube enfocado en CI/CD | Equipos que buscan velocidad y un servicio ya listo |
| [Azure Pipelines](https://learn.microsoft.com/azure/devops/pipelines/) | Parte de Azure DevOps. Funciona con varios repositorios | Empresas que usan Microsoft y Azure |
| [Bitbucket Pipelines](https://bitbucket.org/product/features/pipelines) | Viene dentro de Bitbucket | Equipos que usan Atlassian (Jira, Bitbucket) |
| [AWS CodePipeline](https://aws.amazon.com/codepipeline/) | Servicio de AWS para armar el flujo de entrega | Equipos que quieren todo dentro de AWS |

Cómo se comparan:

| Pregunta | Qué considerar |
|---|---|
| ¿Dónde vive el código? | Lo más fácil es usar la herramienta de la misma plataforma |
| ¿Quién la mantiene? | Jenkins lo mantienes tú. Las demás las opera el proveedor |
| ¿Qué cuesta? | Revisa minutos incluidos y límites en el plan gratuito |
| ¿Se queda en un solo proveedor? | Un flujo muy ligado a un servicio es más difícil de mover |

Lo que aprendes aquí se traslada: eventos, jobs, pasos, ambientes, secretos y aprobaciones existen en todas, con otros nombres.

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
