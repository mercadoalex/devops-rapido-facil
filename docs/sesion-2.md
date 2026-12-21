# Sesión 2 (4 h): Terraform, e2e, dev y prod

[Inicio](index.md) · [Sesión 1](sesion-1.md)

| Hora | Bloque | Ejercicio | Resultado |
|---|---|---|---|
| 0:00–0:15 | Repaso | | CI verde |
| 0:15–1:00 | Infraestructura como código | [02b · Terraform](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/02b-terraform.md) | Dev y prod salen del mismo código |
| 1:00–1:40 | Pruebas e2e | [05 · e2e](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/05-e2e.md) | Un navegador prueba tu app |
| 1:40–2:30 | OIDC y deploy a dev | [06 · Deploy a dev](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/06-deploy-dev.md) | Cada merge sube a dev |
| 2:30–2:45 | Descanso | | |
| 2:45–3:30 | Prod con aprobación y rollback | [07 · Prod y rollback](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/07-prod-rollback.md) | Prod sube tras aprobar |
| 3:30–4:00 | Rompe, arregla y limpia | [08 · Limpieza](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/08-limpieza.md) | Sin recursos que cobren |

## Si falta tiempo

1. El e2e (05) se puede dejar de tarea.
2. Terraform (02b) se puede cambiar por repetir el 02 a mano para prod.

## Workflows de la sesión

| Archivo | Para qué |
|---|---|
| [`ci-con-e2e.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/ci-con-e2e.yml) | CI con prueba e2e |
| [`terraform-check.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/terraform-check.yml) | Revisa el código de Terraform |
| [`deploy-dev.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/deploy-dev.yml) | Merge a `main` publica en dev |
| [`deploy-prod.yml`](https://github.com/mercadoalex/devops-rapido-facil/blob/main/workflows-ejemplo/deploy-prod.yml) | Publica en prod tras aprobación |

## Idea clave de OIDC

GitHub entra a AWS con un pase temporal. No guardas llaves en ningún lado.

El código de Terraform está en la carpeta [`terraform/`](https://github.com/mercadoalex/devops-rapido-facil/tree/main/terraform).
