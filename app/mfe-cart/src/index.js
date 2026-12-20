import { addItem, total } from './cart.js';

// Microfrontend 2: escucha el evento del catálogo y muestra el total.
export function mount(el) {
  let items = [];

  function render() {
    el.innerHTML = `
      <h2>Carrito</h2>
      <ul>${items.map((i) => `<li>${i.name} x${i.qty}</li>`).join('')}</ul>
      <p>Total: <strong data-testid="cart-total">$${total(items).toFixed(2)}</strong></p>`;
  }

  window.addEventListener('add-to-cart', (event) => {
    items = addItem(items, event.detail);
    render();
  });

  render();
}
