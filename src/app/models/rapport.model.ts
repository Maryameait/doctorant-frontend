export interface Rapport {
  id?: number;
  avis: string;
  commentaire?: string;
  fichierUrl?: string;
  membreJuryId?: number;
  nomMembre?: string;
}

export const AvisLabels: { [key: string]: string } = {
  'FAVORABLE': 'Favorable',
  'DEFAVORABLE': 'Défavorable',
  'RESERVE': 'Avec réserve'
};
