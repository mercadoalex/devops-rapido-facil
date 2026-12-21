---
title: "07 · Prod con aprobación y rollback"
---

# 07 · Prod con aprobación y rollback

**Meta:** publicar en prod solo cuando alguien lo aprueba, y poder volver atrás.

## Pasos

1. Crea **otro** bucket y otra distribución CloudFront para prod. Si hiciste el 02b, ya existen (`terraform workspace select prod`, luego `terraform output`). Si no, repite el ejercicio 02 con el nombre `tienda-prod-tunombre`.
2. Repite la Parte A del ejercicio 06 para crear el rol `tienda-deploy-prod`. Cambia dos cosas:
   - En el trust: `...:environment:prod`
   - En los permisos: el bucket y la distribución de prod.
3. En GitHub: **Settings → Environments → New environment** → `prod`.
4. En `prod` activa **Required reviewers** y agrégate a ti.
5. Agrega las 3 variables en `prod`: `AWS_ROLE_ARN`, `S3_BUCKET`, `CLOUDFRONT_ID`.
6. Copia el workflow:

```
cp workflows-ejemplo/deploy-prod.yml .github/workflows/deploy-prod.yml
```

7. Súbelo por PR y fusiónalo.
8. **Actions → Deploy prod → Run workflow.** Deja `main`. El job queda en espera.
9. Pulsa **Review deployments → Approve**. Mira cómo termina y abre el sitio de prod.

## Rollback

1. Haz un cambio malo en `main` (por ejemplo, un precio en 0) y publícalo en prod.
2. Busca el SHA del commit bueno anterior en la pestaña **Commits**.
3. **Run workflow** otra vez. En `ref` pega ese SHA.
4. Aprueba. Prod vuelve a la versión buena.

## Idea clave

Rollback = volver a publicar una versión vieja que ya funcionó. No hay que editar nada a mano.

## Nota

Los revisores requeridos funcionan en repos públicos. En repos privados necesitan un plan de pago de GitHub.

## Pídele a tu IA

"¿Qué pasa si alguien más abre un PR malicioso? ¿Puede publicar en prod?"

## Listo cuando

- Prod nunca se publica sin tu aprobación.
- Hiciste un rollback con un SHA anterior.


[← Todos los ejercicios](ejercicios.html)
