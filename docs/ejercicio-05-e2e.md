---
title: "05 · Pruebas e2e con Playwright"
---

# 05 · Pruebas e2e con Playwright

**Meta:** que un navegador de verdad pruebe tu app en cada PR.

Una prueba e2e (de punta a punta) abre la app, hace clic y mira el resultado. Aquí prueba que el catálogo y el carrito se hablan.

## Pasos

1. Instala el navegador de pruebas (una sola vez):

```
cd app
npx playwright install chromium
```

2. Construye y corre la prueba:

```
npm run build
npm run e2e
```

3. Lee `app/e2e/tienda.spec.js`. Hace 3 cosas: abre la página, hace clic en **Agregar**, revisa el total.
4. Agrega una segunda prueba: dos clics en **Agregar** de la camiseta dan `$500.00`.
5. Cambia el pipeline: reemplaza tu `ci.yml` con `workflows-ejemplo/ci-con-e2e.yml`.

```
cp workflows-ejemplo/ci-con-e2e.yml .github/workflows/ci.yml
```

6. Sube en una rama y abre un PR. Espera el verde.
7. Rómpelo: en `app/mfe-cart/src/index.js` cambia el nombre del evento `add-to-cart` por otro. Las pruebas unitarias siguen en verde, pero la e2e falla.

## Idea clave

Las pruebas unitarias no vieron el error. La e2e sí. Cada tipo atrapa fallas distintas.

## Pídele a tu IA

"¿Qué prueba atrapó el error y por qué las otras no?"

## Listo cuando

- El PR corre lint, unitarias, build y e2e.
- Viste una falla que solo la e2e encontró.


[← Todos los ejercicios](ejercicios.html)
