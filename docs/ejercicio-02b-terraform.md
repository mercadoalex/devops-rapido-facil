---
title: "02b · Infraestructura como código con Terraform"
---

# 02b · Infraestructura como código con Terraform

**Complementa el ejercicio 02.** Lo que hiciste con clics ahora lo haces con código.

**Meta:** crear los sitios dev y prod (S3 + CloudFront) con comandos repetibles.

Tiempo: unos 45 minutos, al inicio de la sesión 2. Si falta tiempo, repite el ejercicio 02 a mano para prod.

## Por qué

| A mano (02) | Con Terraform (02b) |
|---|---|
| Clics que se olvidan | Código en git |
| Dev y prod pueden quedar distintos | Mismo código, otro nombre |
| Difícil de repetir | `terraform apply` |
| Se borra uno por uno | `terraform destroy` |

## Pasos

1. Instala Terraform (una sola vez, en Mac):

```
brew tap hashicorp/tap
brew install hashicorp/tap/terraform
```

2. Revisa que AWS responda:

```
aws sts get-caller-identity
```

3. Lee los archivos de la carpeta `terraform/`:

| Archivo | Para qué |
|---|---|
| `versions.tf` | Versión de Terraform y proveedor de AWS |
| `variables.tf` | Datos que cambian: ambiente y nombre del bucket |
| `main.tf` | El bucket, CloudFront y la policy |
| `outputs.tf` | Los datos que necesitas después |
| `dev.tfvars` y `prod.tfvars` | Valores de cada ambiente |

4. Edita `dev.tfvars` y `prod.tfvars`. Cambia `tunombre` por algo único tuyo. Usa nombres distintos a los del ejercicio 02.
5. Crea dev:

```
cd terraform
terraform init
terraform workspace new dev
terraform plan -var-file=dev.tfvars
```

6. Lee el plan. Dice cuántos recursos va a crear. No crea nada todavía.
7. Aplica. Escribe `yes` cuando pregunte:

```
terraform apply -var-file=dev.tfvars
```

8. Anota las salidas (`bucket_name`, `cloudfront_id`, `url`). Se ven otra vez con `terraform output`.
9. Sube la app y abre la `url`:

```
cd ../app
npm run build
aws s3 sync dist s3://tienda-tf-dev-tunombre --delete
```

10. Cambia algo en `main.tf`. Ejemplo: agrega `Owner = "tunombre"` en los `tags` del bucket. Corre `plan` y mira que solo cambia una etiqueta.
11. Crea prod con el mismo código:

```
cd ../terraform
terraform workspace new prod
terraform apply -var-file=prod.tfvars
```

12. Usa estas salidas en los ejercicios 06 y 07: `bucket_name` y `cloudfront_id` van en las variables de GitHub `S3_BUCKET` y `CLOUDFRONT_ID` de cada ambiente.

## Cuidado

- Un **workspace** guarda su propio estado. Antes de aplicar, mira en cuál estás con `terraform workspace show`.
- El estado queda en tu laptop (`terraform.tfstate.d/`). No lo subas a git. En un equipo se guarda en un bucket S3 remoto.

## Pipeline sin credenciales

Copia `workflows-ejemplo/terraform-check.yml` a `.github/workflows/`. En cada PR que toque `terraform/` revisa formato y validez. No necesita acceso a AWS.

```
cp workflows-ejemplo/terraform-check.yml .github/workflows/terraform-check.yml
```

Rómpelo: quita una llave `}` de `main.tf` en un PR y mira el check rojo.

## Pídele a tu IA

"Lee mi `main.tf`. ¿Qué pasaría si borro el recurso `aws_s3_bucket_policy`? ¿Se vería el sitio?"

## Listo cuando

- Dev y prod existen y salieron del mismo código.
- Entiendes la diferencia entre `plan` y `apply`.
- El PR de Terraform tiene su check.


[← Todos los ejercicios](ejercicios.html)
