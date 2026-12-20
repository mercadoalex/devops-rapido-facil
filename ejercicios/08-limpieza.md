# 08 · Limpieza de AWS

**Meta:** no pagar por lo que ya no usas.

Haz esto en orden. **No se puede deshacer** el borrado de un bucket con datos.

## Pasos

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
