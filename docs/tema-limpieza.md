---
title: Rompe, arregla y limpia
---

# Rompe, arregla y limpia

Cierre de la sesión: rompes algo a propósito para ver cómo reacciona el pipeline y después borras lo que cobra.

## Rompe y arregla

| Qué rompes | Qué debes ver | Qué aprendes |
|---|---|---|
| Un nombre de evento en el carrito | Falla la e2e, las unitarias no | Cada capa atrapa cosas distintas |
| Una prueba unitaria | PR rojo | El pipeline protege `main` |
| El nombre del bucket en una variable | `AccessDenied` en deploy | Leer el error de AWS |
| Publicas algo malo en prod | Haces rollback | Volver atrás es rutina |

Método para cualquier falla:

1. Lee el primer error, no el último.
2. Pregunta qué cambió desde la última vez que funcionó.
3. Arregla en una rama y sube un PR.

## Por qué limpiar

| Recurso | Costo si lo olvidas |
|---|---|
| CloudFront | Cobra por tráfico y solicitudes |
| S3 | Cobra por almacenamiento |
| Roles de IAM | No cobran, pero son accesos abiertos que sobran |

## Orden para borrar

| Paso | Por qué en este orden |
|---|---|
| 1. Vaciar los buckets | No se puede borrar un bucket con archivos |
| 2. Borrar con `terraform destroy` o a mano | CloudFront se desactiva antes de borrarse |
| 3. Borrar roles y proveedor OIDC | Ya no hacen falta |
| 4. Revisar facturación al día siguiente | Confirmas que no hay cargos |

Borrar un bucket con datos no se puede deshacer.

## Cómo explicarlo

Una cuenta de nube es como dejar una llave de agua abierta: no hace ruido, pero cobra. El hábito de limpiar es parte de DevOps.

## Ejercicio

[08 · Limpieza](https://github.com/mercadoalex/devops-rapido-facil/blob/main/ejercicios/08-limpieza.md)

## Para saber más

- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Terraform destroy](https://developer.hashicorp.com/terraform/cli/commands/destroy)

[← Sesión 2](sesion-2.html)
