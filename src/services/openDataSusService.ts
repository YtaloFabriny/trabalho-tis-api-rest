import axios from 'axios';

const BASE = 'https://elasticsearch-saps.saude.gov.br/desc-esus-notifica-estado-';
const USER = 'user-public-notificacoes';
const PASS = 'Za4qNXdyQNSa9YaA';

export async function queryByUf(uf: string, body: any = { size: 10, query: { match_all: {} }}) {
  const lower = uf.toLowerCase();
  const url = `${BASE}${lower}/_search`;
  const resp = await axios.post(url, body, {
    auth: { username: USER, password: PASS },
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000
  });
  return resp.data;
}
