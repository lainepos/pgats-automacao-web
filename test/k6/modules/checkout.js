import http from 'k6/http';
import { check, fail } from 'k6';
import { orderFailures } from './metrics.js';

export function addToCart(baseUrl, token, productId = 1) {
  const response = http.post(`${baseUrl}/cart/items`, JSON.stringify({ productId, quantity: 1 }), {
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    tags: { endpoint: 'cart_items' },
  });
  check(response, { 'item adicionado ao carrinho': (r) => r.status === 201 });
  return response;
}

export function getCart(baseUrl, token) {
  return http.get(`${baseUrl}/cart`, {
    headers: { Authorization: `Bearer ${token}` },
    tags: { endpoint: 'cart' },
  });
}

export function createOrder(baseUrl, token) {
  const response = http.post(`${baseUrl}/orders`, null, {
    headers: { Authorization: `Bearer ${token}` },
    tags: { endpoint: 'create_order' },
  });
  const created = check(response, { 'pedido criado': (r) => r.status === 201 });
  if (!created) orderFailures.add(1);
  return response;
}
