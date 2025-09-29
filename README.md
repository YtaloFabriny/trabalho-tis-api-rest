# Node CEP -> OpenDataSUS Example

This project provides a simple Express + TypeScript API with one endpoint:

`GET /notificacoes/:cep`

- Resolves the CEP using [ViaCEP](https://viacep.com.br/)
- Extracts the `uf` (state)
- Queries the OpenDataSUS Elasticsearch API for that UF and returns the results (proxied)

Notes:
- The OpenDataSUS Elasticsearch endpoint and credentials are documented in the project's `docs/architecture.md`.
- This is an example starter. Add error handling, caching, rate-limiting or other production concerns as needed.

## Run locally

1. `npm install`
2. `npm run build`
3. `npm start`

For development:
- `npm run dev`

## Tests

Run `npm test` (uses jest + supertest; tests are simple examples).

Análise e Planejamento - Brenna
Desing de API - Ytalo / Flávio
Implementação - Ytalo / Flávio
Finalização - Glicia
