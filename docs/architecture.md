# Arquitetura do Projeto (v2)

## Objetivo
Disponibilizar endpoints que recebem um CEP, resolvem a UF e consultam a API Elasticsearch do OpenDataSUS.

## Endpoints
- `GET /notificacoes/:cep`: retorna JSON cru do ES (proxy).
- `GET /cases/:cep`: retorna lista de notificações tratadas, mapeadas para DTO.

## DTO
Definido em `src/dto/caseNotification.ts`, com campos principais da notificação:
- id
- dataNotificacao
- estado
- municipio
- sexo
- idade
- classificacaoFinal
- evolucaoCaso
- resultadoTeste

## Fluxo
1. Resolve CEP → UF (ViaCEP).
2. Query no ES correspondente ao índice da UF.
3. Mapeamento para DTO (no caso do `/cases`).

## Observações
- Implementação simplificada: consulta com `match_all` e `size=10`.
- Em produção, ajustar para filtros por data, classificação, paginação etc.
- Avaliar paginação (`from`/`size` ou `search_after`) para datasets grandes.
