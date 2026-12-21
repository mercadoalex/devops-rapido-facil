---
title: "04 · Lint y pruebas unitarias"
---

# 04 · Lint y pruebas unitarias

**Meta:** que el pipeline se ponga rojo cuando el código está mal.

El pipeline ya corre `npm run lint` y `npm test`. Ahora los vas a usar.

## Pasos

1. Corre las pruebas en tu laptop:

```
cd app
npm test
```

2. Abre `app/mfe-cart/src/cart.test.js`. Lee las 3 pruebas.
3. Agrega una prueba nueva: el total de un carrito vacío debe ser 0.

```js
it('es 0 con el carrito vacío', () => {
  expect(total([])).toBe(0);
});
```

4. Rompe el código a propósito. En `app/mfe-cart/src/cart.js` cambia `item.price * item.qty` por `item.price`.
5. Corre `npm test`. Verás una prueba en rojo.
6. Sube el cambio roto en una rama y abre un PR. El check de CI debe ponerse **rojo**.
7. Arréglalo, sube otro commit y espera el verde.
8. Prueba el lint: agrega una variable que no uses, como `const x = 1;`. Corre `npm run lint`.

## Pídele a tu IA

"Escribe una prueba para `formatPrice` con un precio de 0 y explícame por qué sirve."

## Listo cuando

- Viste un PR rojo por una prueba y lo pusiste verde.
- Agregaste al menos 1 prueba tuya.


[← Todos los ejercicios](ejercicios.html)
