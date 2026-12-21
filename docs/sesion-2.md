---
title: Sesión 2
---

# Sesión 2 (4 h): Terraform, e2e, dev y prod

Cada bloque tiene una **explicación** (para entender y para explicar a otros) y un **ejercicio** (para practicar).

| Hora | Bloque | Explicación | Ejercicio | Resultado |
|---|---|---|---|---|
| 0:00–0:15 | Repaso | [Mapa del flujo](tema-mapa-flujo.html) | | CI verde |
| 0:15–1:00 | Infraestructura como código | [Terraform](tema-terraform.html) | [02b](ejercicio-02b-terraform.html) | Dev y prod salen del mismo código |
| 1:00–1:40 | Pruebas e2e | [Playwright](tema-e2e.html) | [05](ejercicio-05-e2e.html) | Un navegador prueba tu app |
| 1:40–2:30 | OIDC y deploy a dev | [OIDC y dev](tema-oidc-dev.html) | [06](ejercicio-06-deploy-dev.html) | Cada merge sube a dev |
| 2:30–2:45 | Descanso | | | |
| 2:45–3:25 | Prod con aprobación y rollback | [Prod y rollback](tema-prod-rollback.html) | [07](ejercicio-07-prod-rollback.html) | Prod sube tras aprobar |
| 3:25–3:50 | Evaluación final | [Examen de la sesión 2](examen-sesion-2.html) · [Formulario](https://docs.google.com/forms/d/e/1FAIpQLSe9CMyJhkTKRXRbTN4BK0QAP7CvzX-j5I-KvOr9azbICXAnUw/viewform) | | Sabemos qué reforzar |
| 3:50–4:00 | Cierre y limpieza | [Rompe y limpia](tema-limpieza.html) | [08](ejercicio-08-limpieza.html) | Sin recursos que cobren |

## Si falta tiempo

1. El e2e (05) se puede dejar de tarea.
2. Terraform (02b) se puede cambiar por repetir el 02 a mano para prod.
3. La limpieza (08) es lo último que se recorta, porque los recursos cobran. Si no alcanza, el alumno la termina **el mismo día**.

## Workflows de la sesión

| Archivo | Para qué |
|---|---|
| [`ci-con-e2e.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/ci-con-e2e.yml) | CI con prueba e2e |
| [`terraform-check.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/terraform-check.yml) | Revisa el código de Terraform |
| [`deploy-dev.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/deploy-dev.yml) | Merge a `main` publica en dev |
| [`deploy-prod.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/deploy-prod.yml) | Publica en prod tras aprobación |

El código de Terraform está en la carpeta [`terraform/`](https://github.com/mercadoalex/devops-rapido-facil/tree/main/terraform).
