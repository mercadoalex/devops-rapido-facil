---
title: "08 · Limpieza de AWS"
---

# 08 · Limpieza de AWS

**Meta:** no pagar por lo que ya no usas.

Haz esto en orden. **No se puede deshacer** el borrado de un bucket con datos.

## Pasos

0. **Si usaste Terraform (02b):** vacía cada bucket con **S3 → Empty** (Terraform no borra un bucket con archivos). Luego corre uno por uno:

```
cd terraform
terraform workspace select dev
terraform destroy -var-file=dev.tfvars
```

```
terraform workspace select prod
terraform destroy -var-file=prod.tfvars
```

Escribe `yes` cuando pregunte. Después sigue con el paso 3. Los pasos 1 y 2 son para lo que hiciste a mano (ejercicio 02).

1. **CloudFront:** abre cada distribución (dev y prod) → **Disable**. Espera a que diga *Deployed*. Luego **Delete**.
2. **S3:** abre cada bucket → **Empty** → luego **Delete**.
3. **IAM → Roles:** borra `tienda-deploy-dev` y `tienda-deploy-prod`.
4. **IAM → Identity providers:** borra `token.actions.githubusercontent.com` si no lo usas en otro proyecto.
5. **GitHub:** en tu repo, borra las variables de los ambientes `dev` y `prod`.
6. **Billing:** revisa mañana que no haya cargos nuevos.

## Pídele a tu IA

"Dame un checklist de recursos de AWS que pude dejar vivos sin querer."

## Listo cuando

- No queda ninguna distribución, bucket ni rol del curso.


[← Todos los ejercicios](ejercicios.html)
