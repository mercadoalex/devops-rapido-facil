---
title: OIDC y deploy a dev
---

# OIDC y deploy a dev

Para publicar, GitHub necesita entrar a tu AWS. La forma vieja es guardar una llave de acceso como secreto. La forma buena es OIDC: no hay llave que se pueda robar.

## Llave guardada contra OIDC

| Llave guardada | OIDC |
|---|---|
| Dura hasta que alguien la rota | El pase dura minutos |
| Si se filtra, sirve desde cualquier lado | Solo sirve desde tu repo y ambiente |
| Hay que cambiarla cada cierto tiempo | No hay nada que rotar |

## Cómo funciona

| Paso | Qué pasa |
|---|---|
| 1 | El job de GitHub pide un pase firmado (un token) |
| 2 | Muestra el pase a AWS y pide asumir un rol |
| 3 | AWS revisa que el pase venga de **tu repo y tu ambiente** (trust policy) |
| 4 | AWS da credenciales por una hora |
| 5 | El job sube a S3 e invalida CloudFront |

## Dos políticas, dos preguntas

| Política | Pregunta que responde |
|---|---|
| Trust policy | ¿Quién puede usar este rol? Solo `repo:TU_USUARIO/TU_REPO:environment:dev` |
| Permissions policy | ¿Qué puede hacer? Solo escribir en un bucket y crear invalidaciones |

Esto se llama mínimo privilegio: el rol de dev no puede tocar prod.

## Ambientes y variables de GitHub

| Variable | Qué contiene |
|---|---|
| `AWS_ROLE_ARN` | El rol que asume el job |
| `S3_BUCKET` | El bucket de ese ambiente |
| `CLOUDFRONT_ID` | La distribución de ese ambiente |

El mismo workflow sirve para dev y prod: cambia el ambiente y con él las variables.

## Errores comunes

| Error | Causa probable |
|---|---|
| `Not authorized to perform sts:AssumeRoleWithWebIdentity` | El `sub` de la trust policy no coincide con repo o ambiente |
| Falta `id-token: write` | El workflow no tiene el permiso para pedir el pase |
| `AccessDenied` al subir | El bucket de la policy está mal escrito |
| El sitio no cambia | Falta la invalidación o el ID es de otra distribución |

## Cómo explicarlo

Es como un gafete de visitante. No te dan llave del edificio: te dan un gafete para hoy, para el piso 3.

## Ejercicio

[06 · Deploy a dev](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/06-deploy-dev.md)

## Para saber más

- [OIDC de GitHub con AWS](https://docs.github.com/actions/deployment/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services)
- [configure-aws-credentials](https://github.com/aws-actions/configure-aws-credentials)

[← Sesión 2](sesion-2.html)
