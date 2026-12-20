// El shell carga cada microfrontend en tiempo de ejecución.
async function load(name) {
  const el = document.querySelector(`#${name}`);
  try {
    const mod = await import(/* @vite-ignore */ `/${name}/${name}.js`);
    mod.mount(el);
  } catch (error) {
    el.textContent = `No se pudo cargar ${name}`;
    console.error(error);
  }
}

load('catalog');
load('cart');
