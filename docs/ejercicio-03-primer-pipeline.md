---
title: "03 · Primer pipeline"
---

# 03 · Primer pipeline

**Meta:** que cada PR construya la app solo.

## Pasos

1. Crea la carpeta de workflows en tu repo:

```
mkdir -p .github/workflows
```

2. Copia el ejemplo:

```
cp workflows-ejemplo/ci.yml .github/workflows/ci.yml
```

3. Lee el archivo. Responde en voz alta:
   - ¿Cuándo corre? (`on`)
   - ¿En qué máquina? (`runs-on`)
   - ¿Qué pasos hace? (`steps`)
4. Súbelo en una rama nueva y abre un PR:

```
git checkout -b feature/ci
git add -A
git commit -m "Agrega pipeline de CI"
git push -u origin feature/ci
```

5. En el PR, mira la pestaña **Checks** o **Actions**. Espera el check verde.
6. Rómpelo a propósito: en `app/shell/main.js` cambia `/catalog/` por `/catalogo/` y mira qué pasa. Regresa el cambio.

## Pídele a tu IA

"Explica línea por línea mi archivo `ci.yml`, con palabras simples."

## Listo cuando

- El PR muestra un check verde de **CI**.
- Sabes qué hace `npm ci` y por qué no es `npm install`.


[← Todos los ejercicios](ejercicios.html)
