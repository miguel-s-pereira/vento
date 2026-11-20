export type LagendaEvent = {
  id: string;
  nome: string;
  sala_id: string;
  lat: number | null;
  lon: number | null;
  tipo: string;
  sala: string;
  concelho: string;
  pagina: string;
  ligacao_oficial: string;
  datas: string[];
  hora: string;
};
