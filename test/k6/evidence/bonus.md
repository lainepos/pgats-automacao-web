# Evidência do Bônus — Endpoints fora do SLO

Preencha após executar o teste e incluir os valores reais do relatório.

## Configuração da execução

- Data/hora: 11/12/2026
- Base URL: `http://localhost:3000`
- Cenários: modelo fechado (`ramping-vus`) e modelo aberto (`constant-arrival-rate`)
- Throughput aberto: 40 requisições/s
- Duração: aproximadamente 100 segundos
- HTML exportado: `../results/dashboard.html`
- JSON exportado: `../results/execution.json`

## Endpoint 1 — GET /products

### Request

```http
GET /products?page=1&limit=20
```

### Evidência

- Média: 251,48 ms
- p95: 811,97 ms
- Taxa de erros: não predominante neste endpoint
- Métrica de threshold: `http_req_duration{endpoint:list_products}` excedeu `p(95)<400`
- O relatório registra duração máxima de 834,91 ms.

### Análise

A latência p95 foi superior ao SLO de 400 ms. A API executa o perfil `gradual-latency` nesta rota e aumenta o atraso conforme a taxa de requisições cresce.

## Endpoint 2 — GET /search/products

### Request

```http
GET /search/products?q=Notebook&category=Computers&page=1&limit=20
```

### Evidência

- Média: 678,37 ms
- p95: 2.01 s
- Máxima: 2.05 s
- Threshold global excedido: `p(95)=2 s`, limite configurado em 400 ms
- 31,89% das requisições do relatório excederam 400 ms na métrica customizada `requests_above_400ms`.

### Análise

A rota excedeu claramente o SLO de latência média e p95. A API aplica `abrupt-latency` a partir de determinada taxa de requisições e chegou a atrasar respostas em aproximadamente 2 segundos.

## Evidência adicional de erros

A execução apresentou `18,79%` de falhas HTTP, superior ao SLO de 1%. Esse resultado foi influenciado pelos perfis artificiais de erro da API em rotas como `GET /orders` e `POST /orders`, além das falhas de carrinho quando o estoque de um produto foi consumido pelas execuções consecutivas.

## Conclusão

Os resultados demonstram pelo menos dois endpoints fora do SLO: `/products` e `/search/products`, ambos com p95 acima de 400 ms. O relatório HTML e o JSON ficam disponíveis na pasta `test/k6/results`.
