export enum Role {
  ADMIN = 'ADMIN',
  DOCTORANT = 'DOCTORANT',
  DIRECTEUR = 'DIRECTEUR'
}

export const RoleLabels: { [key in Role]: string } = {
  [Role.ADMIN]: 'Administrateur',
  [Role.DOCTORANT]: 'Doctorant',
  [Role.DIRECTEUR]: 'Directeur de Thèse'
};
