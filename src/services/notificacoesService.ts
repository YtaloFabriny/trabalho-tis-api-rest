import { resolveCep } from './cepService';
import { queryByUf } from './openDataSusService';

export async function getNotificacoesByCep(cep: string) {
  const { uf, localidade } = await resolveCep(cep);
  if (!uf) throw { status: 500, message: 'UF não encontrada para o CEP' };
  // Query default: top 10 documents (adjust as needed)
  const body = { size: 10, query: { match_all: {} } };
  const data = await queryByUf(uf, body);
  return { meta: { cep, uf, localidade }, data };
}
