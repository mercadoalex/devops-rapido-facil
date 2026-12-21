---
title: Referencias
---

# Referencias

| Tema | Enlace |
|---|---|
| GitHub Actions | [docs.github.com/actions](https://docs.github.com/actions) |
| Workflows: sintaxis | [Writing workflows](https://docs.github.com/actions/writing-workflows) |
| Environments y aprobaciones | [Targeting different environments](https://docs.github.com/actions/deployment/targeting-different-environments) |
| OIDC con AWS | [Configuring OIDC in AWS](https://docs.github.com/actions/deployment/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services) |
| Acción de credenciales AWS | [aws-actions/configure-aws-credentials](https://github.com/aws-actions/configure-aws-credentials) |
| S3 sitio estático | [Website hosting en S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html) |
| CloudFront con OAC | [Restringir acceso a S3](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) |
| Terraform | [developer.hashicorp.com/terraform](https://developer.hashicorp.com/terraform) |
| Proveedor AWS de Terraform | [registry.terraform.io](https://registry.terraform.io/providers/hashicorp/aws/latest/docs) |
| Vitest | [vitest.dev](https://vitest.dev) |
| Playwright | [playwright.dev](https://playwright.dev) |
| ESLint | [eslint.org](https://eslint.org) |
| GitHub Pages | [docs.github.com/pages](https://docs.github.com/pages) |
| CI/CD, qué es | [Qué es CI/CD (GitHub)](https://github.com/resources/articles/devops/ci-cd) |
| Git | [Pro Git en español](https://git-scm.com/book/es/v2) |

## Monitoreo y observabilidad

Lo que sigue después de publicar: saber si la app está sana.

| Lectura | Para quién |
|---|---|
| [Observability primer (OpenTelemetry)](https://opentelemetry.io/docs/concepts/observability-primer/) | Empezar aquí. Explica qué es observabilidad, logs, métricas, trazas, SLI y SLO |
| [Monitoring Distributed Systems (Google SRE Book)](https://sre.google/sre-book/monitoring-distributed-systems/) | Lectura siguiente. Qué vigilar y cuándo avisar a una persona |

| Palabra | Significado simple |
|---|---|
| Monitoreo | Mirar números conocidos y avisar si pasan un límite |
| Observabilidad | Poder preguntar "¿por qué pasa esto?" aun si nunca lo viste |
| Log | Un mensaje con fecha que deja la app |
| Métrica | Un número en el tiempo: errores por minuto, latencia |
| Traza | El recorrido de una petición por varios servicios |
| SLO | La meta de calidad: "99% de las páginas cargan en menos de 2 s" |
