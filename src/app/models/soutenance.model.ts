import {Jury} from "./jury.model";
import {Rapport} from "./rapport.model";

export interface Soutenance {
  id?: number;
  doctorantId: number;
  nomDoctorant?: string;
  prenomDoctorant?: string;
  emailDoctorant?: string;
  dateSoutenance?: Date;
  lieu?: string;
  statut: string;
  nombrePublications?: number;
  creditsFormation?: number;
  checklistValidee?: boolean;
  jury?: Jury[];
  rapports?: Rapport[];
}

export interface DemandeSoutenance {
  doctorantId: number;
  nombrePublications: number;
  creditsFormation: number;
  demandeManuscrite: string;
  rapportThese: string;
  rapportAntiPlagiat: string;
  rapportPublications: string;
  attestationsFormations: string;
}

export const StatutLabels: { [key: string]: string } = {
  'EN_ATTENTE': 'En attente de validation',
  'VALIDEE': 'Validée',
  'PLANIFIEE': 'Planifiée',
  'TERMINEE': 'Terminée',
  'ANNULEE': 'Annulée'
};
