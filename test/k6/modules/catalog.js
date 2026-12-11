import http from 'k6/http';
import { check } from 'k6';

export function status(baseUrl) {
  const response = http.get(`${baseUrl}/status`, { tags: { endpoint: 'status' } });
  check(response, { 'status disponível': (r) => r.status === 200 });
  return response;
}

export function searchProducts(baseUrl, term, category) {
  const url = `${baseUrl}/search/products?q=${encodeURIComponent(term)}&category=${encodeURIComponent(category)}&page=1&limit=20`;
  const response = http.get(url, { tags: { endpoint: 'search_products' } });
  check(response, {
    'busca retorna 200': (r) => r.status === 200,
    'busca possui items': (r) => r.json('items') !== undefined,
  });
  return response;
}

export function listProducts(baseUrl) {
  const response = http.get(`${baseUrl}/products?page=1&limit=20`, { tags: { endpoint: 'list_products' } });
  check(response, { 'produtos retornam 200': (r) => r.status === 200 });
  return response;
}
