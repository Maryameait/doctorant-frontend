import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User, ApiResponse } from '../models/user.model';
import { Role } from '../models/role.enum';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // URL de base - via Gateway
  private baseUrl = 'http://localhost:8888/users-service/users';

  // Alternative directe (sans gateway)
  // private baseUrl = 'http://localhost:8082/users';

  constructor(private http: HttpClient) { }

  /**
   * Récupérer tous les utilisateurs
   */
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Récupérer un utilisateur par ID
   */
  getUserById(id: number): Observable<User> {
    return this.http.get<ApiResponse<User>>(`${this.baseUrl}/${id}`).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  /**
   * Ajouter un nouvel utilisateur
   */
  addUser(user: User, role: Role): Observable<User> {
    const params = new HttpParams().set('role', role);

    return this.http.post<ApiResponse<User>>(`${this.baseUrl}/add`, user, { params }).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  /**
   * Filtrer les utilisateurs par rôle
   */
  getUsersByRole(role: Role): Observable<User[]> {
    return this.getAllUsers().pipe(
      map(users => users.filter(user => user.role === role))
    );
  }

  /**
   * Gestion des erreurs
   */
  private handleError(error: any): Observable<never> {
    let errorMessage = 'Une erreur est survenue';

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur côté serveur
      errorMessage = `Code d'erreur: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
