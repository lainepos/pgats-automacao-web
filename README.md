# Trabalho de Conclusão — Testes de Performance com k6

Este projeto contém testes de carga da API de e-commerce disponibilizada pelo professor e preserva os testes Cypress já existentes neste repositório.

## Estrutura

- `test/k6/main.js`: cenários, setup, thresholds e métricas.
- `test/k6/modules/`: modularização por autenticação, catálogo e checkout.
- `test/k6/data/searches.json`: massa externa de buscas.
- `test/k6/results/`: saída JSON/HTML das execuções.
- `test/k6/evidence/`: evidências dos bônus e do relatório.

## Pré-requisitos

1. Instalar Node.js 18+.
2. Instalar k6:
   - Windows (winget): `winget install k6 --source winget`
   - Mais opções: https://grafana.com/docs/k6/latest/set-up/install-k6/
3. Subir a API em `http://localhost:3000`:

```bash
git clone https://github.com/tiagotaq/ecommerce_performance_lab_api.git
cd ecommerce_performance_lab_api
npm install
npm start
```

## Como executar

Na raiz deste repositório:

```bash
k6 run test/k6/main.js
```

Com variável de ambiente:

```bash
k6 run -e BASE_URL=http://localhost:3000 -e OPEN_RPS=40 -e THINK_TIME=1 test/k6/main.js
```

Dashboard HTML:

```bash
k6 run --out web-dashboard=test/k6/results/dashboard.html test/k6/main.js
```

O k6 também pode exportar JSON:

```bash
k6 run --out json=test/k6/results/execution.json test/k6/main.js
```

Scripts npm:

```bash
npm run test:k6
npm run test:k6:dashboard
```

## Aplicação dos conceitos

| Conceito obrigatório | Aplicação no código |
|---|---|
| Ramp-up e ramp-down (stages) | `main.js`, cenário `modelo_fechado`: stages evoluem de 1 para 5, 10 e 3 VUs antes de fechar em 0 VUs. |
| Think time (sleep) | `closedModel` e `openModel` em `main.js` usam `sleep`, configurável por `THINK_TIME`. |
| Checks | `modules/auth.js`, `modules/catalog.js` e `modules/checkout.js` validam status codes e dados das respostas. |
| Thresholds | `options.thresholds` em `main.js` exige falha HTTP menor que 1%, duração global p95 menor que 400 ms e métricas por endpoint. |
| Dados dinâmicos únicos | `modules/auth.js` gera email com timestamp, `__VU` e `__ITER`; portanto, o mesmo e-mail não é reutilizado entre cadastros. |
| Reaproveitamento de dados | `registerAndLogin` recebe o token da resposta de login e o envia no header `Authorization` nos módulos de carrinho e pedido. O login do `setup` entrega `adminToken` para o teste. |
| Variáveis de ambiente | `BASE_URL`, `OPEN_RPS` e `THINK_TIME` são obtidas de `__ENV` em `main.js`. |
| Shared Array / Data Driven | `searches.json` é carregado por `SharedArray` em `main.js`; os dados são alternados entre as iterações. |
| Função setup | `setup()` em `main.js` verifica `/status`, autentica o administrador e retorna dados reutilizáveis pelos cenários. |
| Métricas customizadas | `modules/metrics.js`: `cadastro_duration`, `cadastro_success`, `pedido_failures` e `requests_above_400ms`. |
| Modelo fechado | cenário `modelo_fechado` usa `ramping-vus` e controla a quantidade de usuários virtuais. |
| Modelo aberto | cenário `modelo_aberto` usa `constant-arrival-rate` e controla throughput por requisições por segundo. |
| Modularização | código dividido entre `modules/auth.js`, `modules/catalog.js`, `modules/checkout.js` e `modules/metrics.js`. |

## Cenários

### Modelo fechado

- Verifica `/status`.
- Cadastra um usuário único.
- Faz login e reutiliza o token.
- Lista produtos.
- Adiciona produto ao carrinho.
- Consulta carrinho e cria pedido.
- Utiliza ramp-up/ramp-down e think time.

### Modelo aberto

- Executa buscas externas em throughput constante.
- Usa dados do Shared Array.
- Simula requisições independentes por segundo.

## SLO

Os thresholds seguem:

- menos de 1% de requisições HTTP falhas;
- p95 de duração menor que 400 ms;
- cadastro com pelo menos 99% de sucesso.

Como a API contém perfis artificiais de lentidão e erros, os endpoints podem gerar evidência para o bônus.

## Recomendação para bônus

Considere os relatórios gerados em `/search/products`, `/products`, `/orders` e `/products/:id`. O ambiente artificial possui:

- `gradual-latency` em `/products`;
- `abrupt-latency` em `/search/products`;
- `gradual-errors` em `GET /orders`;
- `abrupt-errors` em `POST /orders`.

Ao subir a carga, os valores podem ultrapassar o SLO de 400 ms e 1% de erros. Use o arquivo HTML/JSON e `test/k6/evidence/bonus.md` para documentar o endpoint, request e métricas observadas.
