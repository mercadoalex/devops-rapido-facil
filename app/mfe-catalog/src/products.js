export const products = [
  { id: 1, name: 'Camiseta', price: 250 },
  { id: 2, name: 'Taza', price: 120 },
  { id: 3, name: 'Gorra', price: 180 },
];

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}
