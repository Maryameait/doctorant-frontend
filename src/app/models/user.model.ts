import { Role } from './role.enum';

export interface User {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  password?: string;
  role: Role;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
