---
title: "06 · Deploy automático a dev"
---

# 06 · Deploy automático a dev

**Meta:** que cada merge a `main` publique en tu sitio dev, sin llaves guardadas.

Usamos **OIDC**: GitHub le muestra un pase temporal a AWS. No hay claves en el repo.

## Parte A · AWS (consola, IAM)

1. **IAM → Identity providers → Add provider.**
   - Tipo: OpenID Connect.
   - Provider URL: `https://token.actions.githubusercontent.com`
   - Audience: `sts.amazonaws.com`
2. **IAM → Roles → Create role.** Elige **Web identity**, ese provider y la audience. Nómbralo `tienda-deploy-dev`.
3. Abre el rol → **Trust relationships → Edit**. Deja solo tu repo y tu ambiente `dev`:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "arn:aws:iam::TU_CUENTA:oidc-provider/token.actions.githubusercontent.com" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
        "token.actions.githubusercontent.com:sub": "repo:TU_USUARIO/TU_REPO:environment:dev"
      }
    }
  }]
}
```

4. **Add permissions → Create inline policy** (JSON). Solo lo necesario:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": "arn:aws:s3:::tienda-dev-tunombre"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::tienda-dev-tunombre/*"
    },
    {
      "Effect": "Allow",
      "Action": "cloudfront:CreateInvalidation",
      "Resource": "arn:aws:cloudfront::TU_CUENTA:distribution/TU_ID_DEV"
    }
  ]
}
```

5. Copia el **ARN** del rol.

## Parte B · GitHub

1. Repo → **Settings → Environments → New environment** → `dev`.
2. En `dev`, agrega 3 **variables** (Environment variables, no secrets):

| Nombre | Valor |
|---|---|
| `AWS_ROLE_ARN` | el ARN del rol |
| `S3_BUCKET` | `tienda-dev-tunombre` |
| `CLOUDFRONT_ID` | tu Distribution ID |

3. Copia el workflow:

```
cp workflows-ejemplo/deploy-dev.yml .github/workflows/deploy-dev.yml
```

4. Súbelo por PR y fusiónalo. Ese merge ya dispara el deploy.
5. Mira **Actions → Deploy dev**. Cuando termine, abre tu sitio de CloudFront.
6. Prueba el ciclo completo: cambia el nombre de un producto, PR, merge, y mira el cambio en dev.

## Pídele a tu IA

"Revisa mi trust policy y mi policy de permisos. ¿Algo está de más?"

## Si falla

| Error | Causa probable |
|---|---|
| `Not authorized to perform sts:AssumeRoleWithWebIdentity` | El `sub` no coincide con tu repo o con el ambiente |
| `AccessDenied` en s3 | Nombre de bucket mal escrito en la policy |
| El sitio no cambia | Espera la invalidación o revisa el `CLOUDFRONT_ID` |

## Listo cuando

- Un merge a `main` actualiza dev solo.
- No hay llaves de AWS en ningún archivo ni secret.


[← Todos los ejercicios](ejercicios.html)
