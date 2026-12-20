import { products, formatPrice } from './products.js';

// Microfrontend 1: lista productos y avisa al carrito con un evento.
export function mount(el) {
  el.innerHTML = `
    <h2>Catálogo</h2>
    <ul>
      ${products
        .map(
          (p) => `<li>${p.name} - ${formatPrice(p.price)}
            <button data-id="${p.id}">Agregar</button></li>`,
        )
        .join('')}
    </ul>`;

  el.addEventListener('click', (event) => {
    const id = Number(event.target.dataset?.id);
    const product = products.find((p) => p.id === id);
    if (product) {
      window.dispatchEvent(new CustomEvent('add-to-cart', { detail: product }));
    }
  });
}
