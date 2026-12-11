import http from 'k6/http';
import { check, fail } from 'k6';
import { registrationDuration, registrationSuccess } from './metrics.js';

export function registerAndLogin(baseUrl, prefix = 'k6') {
  const unique = `${prefix}-${Date.now()}-${__VU}-${__ITER}`;
  const email = `${unique}@example.com`;
  const password = 'Test123456';

  const register = http.post(`${baseUrl}/auth/register`, JSON.stringify({
    name: `User ${unique}`,
    email,
    password,
  }), { headers: { 'Content-Type': 'application/json' }, tags: { endpoint: 'auth_register' } });

  registrationDuration.add(register.timings.duration);
  const registered = check(register, {
    'cadastro retorna 201': (r) => r.status === 201,
  });
  registrationSuccess.add(registered);
  if (!registered) fail(`Falha no cadastro: ${register.status} ${register.body}`);

  const login = http.post(`${baseUrl}/auth/login`, JSON.stringify({ email, password }), {
    headers: { 'Content-Type': 'application/json' },
    tags: { endpoint: 'auth_login' },
  });

  const logged = check(login, {
    'login retorna 200': (r) => r.status === 200,
    'login retorna token': (r) => r.json('token') !== undefined,
  });
  if (!logged) fail(`Falha no login: ${login.status} ${login.body}`);

  return { token: login.json('token'), email, password };
}
