---
title: "02 · AWS a mano (S3 + CloudFront)"
---

# 02 · AWS a mano (S3 + CloudFront)

**Meta:** publicar la app en AWS sin pipeline, para entender qué va a automatizar el pipeline.

Este sitio será tu ambiente **dev**.

## Pasos (consola de AWS, región us-east-1)

1. **S3 → Create bucket.** Nombre único, por ejemplo `tienda-dev-tunombre`. Deja **Block all public access** activado.
2. **CloudFront → Create distribution.**
   - Origin: tu bucket de S3.
   - Origin access: **Origin access control (OAC)**. Pulsa **Create new OAC**.
   - Default root object: `index.html`.
   - WAF: sin activar (cuesta).
3. Al crear, CloudFront muestra un aviso con una **policy** para el bucket. Pulsa **Copy policy**.
4. **S3 → tu bucket → Permissions → Bucket policy.** Pega la policy y guarda.
5. Construye la app y súbela:

```
cd app
npm run build
aws s3 sync dist s3://tienda-dev-tunombre --delete
```

6. Espera 3 a 5 minutos. Abre el dominio `xxxx.cloudfront.net`.

## Qué mirar

- Hay 3 partes en `dist`: `index.html`, `catalog/catalog.js`, `cart/cart.js`.
- Abre las herramientas del navegador, pestaña Network. Verás que el shell pide los dos microfrontends.

## Pídele a tu IA

"¿Por qué el bucket es privado y solo CloudFront puede leerlo?"

## Listo cuando

- El sitio abre desde CloudFront y el carrito funciona.
- Anotaste: nombre del bucket y **Distribution ID**.


[← Todos los ejercicios](ejercicios.html)
