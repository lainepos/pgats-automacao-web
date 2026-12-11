import http from 'k6/http';
import { sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { registerAndLogin } from './modules/auth.js';
import { status, searchProducts, listProducts } from './modules/catalog.js';
import { addToCart, getCart, createOrder } from './modules/checkout.js';
import { slowRequests } from './modules/metrics.js';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

const searches = new SharedArray('dados de busca', function () {
  return JSON.parse(open('./data/searches.json'));
});

export const options = {
  scenarios: {
    modelo_fechado: {
      executor: 'ramping-vus',
      exec: 'closedModel',
      startVUs: 1,
      stages: [
        { duration: '20s', target: 5 },
        { duration: '40s', target: 10 },
        { duration: '20s', target: 3 },
        { duration: '20s', target: 0 },
      ],
      gracefulRampDown: '10s',
    },
    modelo_aberto: {
      executor: 'constant-arrival-rate',
      exec: 'openModel',
      duration: '60s',
      rate: Number(__ENV.OPEN_RPS || 40),
      timeUnit: '1s',
      preAllocatedVUs: 10,
      maxVUs: 30,
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<400'],
    'http_req_duration{endpoint:auth_register}': ['p(95)<400'],
    'http_req_duration{endpoint:auth_login}': ['p(95)<400'],
    'http_req_duration{endpoint:list_products}': ['p(95)<400'],
    'http_req_duration{endpoint:search_products}': ['p(95)<400'],
    'http_req_duration{endpoint:create_order}': ['p(95)<400'],
    cadastro_success: ['rate>0.99'],
  },
};

export function setup() {
  const health = http.get(`${BASE_URL}/status`, { tags: { endpoint: 'status' } });
  const login = http.post(`${BASE_URL}/auth/login`, JSON.stringify({
    email: 'admin@ecommerce.local',
    password: '123456',
  }), { headers: { 'Content-Type': 'application/json' }, tags: { endpoint: 'setup_login' } });

  if (health.status !== 200 || login.status !== 200) {
    throw new Error(`API indisponível. Status=${health.status}, setup login=${login.status}`);
  }

  return { adminToken: login.json('token'), startedAt: Date.now() };
}

export function closedModel(setupData) {
  status(BASE_URL);

  const account = registerAndLogin(BASE_URL, 'closed');
  listProducts(BASE_URL);
  addToCart(BASE_URL, account.token, 1);

  const cart = getCart(BASE_URL, account.token);
  if (cart.status === 200) {
    createOrder(BASE_URL, account.token);
  }

  sleep(__ENV.THINK_TIME ? Number(__ENV.THINK_TIME) : 1);
}

export function openModel(setupData) {
  const item = searches[Math.floor(Math.random() * searches.length)];
  const response = searchProducts(BASE_URL, item.term, item.category);
  slowRequests.add(response.timings.duration > 400);
  sleep(__ENV.THINK_TIME ? Number(__ENV.THINK_TIME) : 0.5);
}
