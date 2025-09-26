export interface CaseNotification {
  id: string;
  dataNotificacao: string | null;
  estado: string | null;
  municipio: string | null;
  sexo: string | null;
  idade: number | null;
  classificacaoFinal: string | null;
  evolucaoCaso: string | null;
  resultadoTeste?: string | null;
}
