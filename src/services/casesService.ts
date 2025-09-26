import { resolveCep } from './cepService';
import { queryByUf } from './openDataSusService';
import { CaseNotification } from '../dto/caseNotification';

function mapToCaseNotification(src: any): CaseNotification {
  return {
    id: src.id,
    dataNotificacao: src.dataNotificacao || null,
    estado: src.estado || null,
    municipio: src.municipio || null,
    sexo: src.sexo || null,
    idade: src.idade,
    classificacaoFinal: src.classificacaoFinal || null,
    evolucaoCaso: src.evolucaoCaso || null,
    resultadoTeste: src.resultadoTeste || null,
  };
}

export async function getCasesByCep(cep: string) {
  const { uf } = await resolveCep(cep);
  if (!uf) throw { status: 500, message: 'UF não encontrada para o CEP' };
  const body = { size: 10, query: { match_all: {} } };
  const data = await queryByUf(uf, body);
  const cases: CaseNotification[] = data.hits?.hits?.map((h: any) => mapToCaseNotification(h._source)) || [];
  return {
    meta: {
      cep,
      uf,
      total: data.hits?.total?.value || 0,
    },
    cases,
  };
}
