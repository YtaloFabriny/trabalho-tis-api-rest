import axios from 'axios';

export async function resolveCep(cep: string): Promise<{uf: string, localidade?: string}> {
  const clean = cep.replace(/\D/g, '');
  if (!/^\d{8}$/.test(clean)) throw { status: 400, message: 'CEP inválido (deve ter 8 dígitos)' };
  const url = `https://viacep.com.br/ws/${clean}/json/`;
  const resp = await axios.get(url, { timeout: 5000 });
  if (resp.data && resp.data.erro) throw { status: 404, message: 'CEP não encontrado' };
  return { uf: resp.data.uf, localidade: resp.data.localidade };
}
