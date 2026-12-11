import { Counter, Rate, Trend } from 'k6/metrics';

export const registrationDuration = new Trend('cadastro_duration', true);
export const registrationSuccess = new Rate('cadastro_success');
export const orderFailures = new Counter('pedido_failures');
export const slowRequests = new Rate('requests_above_400ms');
