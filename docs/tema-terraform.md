---
title: Infraestructura como código
---

# Infraestructura como código con Terraform

En el ejercicio 02 hiciste clics en la consola de AWS. Con Terraform escribes lo mismo en archivos. Se guarda en git, se revisa en un PR y se repite igual.

## Clics contra código

| A mano | Con Terraform |
|---|---|
| Se olvidan los pasos | Los pasos quedan escritos |
| Dev y prod acaban distintos | Mismo código, otro nombre |
| Nadie sabe quién cambió qué | Historial en git |
| Borrar es pesado | `terraform destroy` |

## Palabras clave

| Palabra | Significado simple |
|---|---|
| Declarativo | Describes cómo debe quedar, no los pasos |
| Provider | El plugin que habla con AWS |
| Recurso (`resource`) | Una pieza: un bucket, una distribución |
| Variable | Un dato que cambia entre ambientes |
| Estado (state) | El archivo donde Terraform anota lo que ya creó |
| Workspace | Un estado separado: uno para dev, otro para prod |
| Drift | Alguien cambió algo a mano y ya no coincide con el código |

## Los tres comandos

| Comando | Qué hace | Riesgo |
|---|---|---|
| `terraform plan` | Muestra qué cambiaría | Ninguno |
| `terraform apply` | Hace los cambios | Crea y puede cobrar |
| `terraform destroy` | Borra lo creado | No se deshace |

Siempre lee el `plan` antes de aplicar. Un `-` o `-/+` en rojo significa que algo se borra.

## Cuidados

- El estado puede traer datos sensibles. No lo subas a git (ya está en `.gitignore`).
- En equipo el estado vive en un bucket S3 compartido, con bloqueo.
- Mira en qué workspace estás: `terraform workspace show`.

## Errores comunes

| Error | Causa probable |
|---|---|
| `BucketAlreadyExists` | El nombre no es único. Cambia `tunombre` |
| `No valid credential sources` | AWS CLI sin sesión. Corre `aws sts get-caller-identity` |
| Quiere borrar mi sitio de a mano | Es el sitio del ejercicio 02. Usa nombres distintos |

## Cómo explicarlo

Es una receta contra cocinar a ojo. Con la receta, dos cocineros obtienen el mismo platillo. Con `plan` ves los ingredientes antes de cocinar.

## Ejercicio

[02b · Terraform](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/02b-terraform.md)

## Para saber más

- [Terraform: empezar con AWS](https://developer.hashicorp.com/terraform/tutorials/aws-get-started)
- [Proveedor AWS](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)

[← Sesión 2](sesion-2.html)
