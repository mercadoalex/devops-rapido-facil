// Construye el shell y los dos microfrontends en la carpeta dist/
//   dist/index.html          -> shell
//   dist/catalog/catalog.js  -> microfrontend 1
//   dist/cart/cart.js        -> microfrontend 2
import { build } from 'vite';

// 1) El shell (la página que carga a los demás). Limpia dist/.
await build({
  configFile: false,
  root: 'shell',
  logLevel: 'warn',
  build: { outDir: '../dist', emptyOutDir: true },
});

// 2) Cada microfrontend es una librería con una función mount(el).
for (const name of ['catalog', 'cart']) {
  await build({
    configFile: false,
    root: `mfe-${name}`,
    logLevel: 'warn',
    build: {
      lib: { entry: 'src/index.js', formats: ['es'], fileName: () => `${name}.js` },
      outDir: `../dist/${name}`,
      emptyOutDir: true,
    },
  });
}

console.log('Build listo en dist/');
