export interface Jury {
  id?: number;
  membreId: number;
  nomComplet: string;
  etablissement: string;
  role: string;
  ordre: number;
}

export const RoleJuryLabels: { [key: string]: string } = {
  'PRESIDENT': 'Président',
  'RAPPORTEUR': 'Rapporteur',
  'EXAMINATEUR': 'Examinateur',
  'INVITE': 'Invité'
};
