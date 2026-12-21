---
title: "01 · Git y Pull Request"
---

# 01 · Git y Pull Request

**Meta:** correr la app en tu laptop y cambiarla con un PR.

## Pasos

1. Crea tu repo con el botón **Use this template** (o haz un fork) de este repo.
2. Clónalo y entra a la app:

```
git clone https://github.com/TU_USUARIO/TU_REPO.git
cd TU_REPO/app
```

3. Instala y construye:

```
npm install
npm run build
npm run preview
```

4. Abre http://localhost:4173. Agrega un producto. El total del carrito debe cambiar.
5. Crea una rama:

```
git checkout -b feature/nuevo-producto
```

6. Abre `app/mfe-catalog/src/products.js` y agrega un producto nuevo a la lista.
7. Guarda el cambio:

```
git add -A
git commit -m "Agrega un producto"
git push -u origin feature/nuevo-producto
```

8. En GitHub abre el PR (botón **Compare & pull request**) y fusiónalo.

## Pídele a tu IA

"Explícame qué hace cada archivo de la carpeta `app/` en 5 líneas."

## Listo cuando

- Tu PR está fusionado en `main`.
- Puedes explicar qué hace el shell y qué hace cada microfrontend.


[← Todos los ejercicios](ejercicios.html)
