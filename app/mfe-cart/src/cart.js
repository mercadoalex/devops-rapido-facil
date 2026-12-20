export function addItem(items, product) {
  const found = items.find((item) => item.id === product.id);
  if (found) {
    return items.map((item) =>
      item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
    );
  }
  return [...items, { ...product, qty: 1 }];
}

export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}
