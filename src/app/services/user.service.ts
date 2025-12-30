import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, retry, timeout } from 'rxjs/operators';
import { User, ApiResponse } from '../models/user.model';
import { Role } from '../models/role.enum';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // URL de base - Accès direct au microservice
  private baseUrl = 'http://localhost:8082/users';

  // Alternative : Via Gateway (si configuré)
  // private baseUrl = 'http://localhost:8080/users-service/users';

  constructor(private http: HttpClient) {
    console.log('UserService initialized with baseUrl:', this.baseUrl);
  }

  /**
   * Récupérer tous les utilisateurs
   */
  getAllUsers(): Observable<User[]> {
    console.log('Fetching all users from:', this.baseUrl);

    return this.http.get<User[]>(this.baseUrl).pipe(
      timeout(10000), // Timeout après 10 secondes
      retry(2), // Réessayer 2 fois en cas d'échec
      map(users => {
        console.log('Users received:', users);
        return users;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Récupérer un utilisateur par ID
   */
  getUserById(id: number): Observable<User> {
    console.log(`Fetching user with ID: ${id}`);

    return this.http.get<ApiResponse<User>>(`${this.baseUrl}/${id}`).pipe(
      timeout(10000),
      retry(2),
      map(response => {
        console.log('User response:', response);
        return response.data;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Ajouter un nouvel utilisateur
   */
  addUser(user: User, role: Role): Observable<User> {
    console.log('Adding new user:', user);

    const params = new HttpParams().set('role', role);

    return this.http.post<ApiResponse<User>>(`${this.baseUrl}/add`, user, { params }).pipe(
      timeout(10000),
      map(response => {
        console.log('User created:', response);
        return response.data;
      }),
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
   * Tester la connexion au serveur
   */
  testConnection(): Observable<boolean> {
    console.log('Testing connection to:', this.baseUrl);

    return this.http.get<User[]>(this.baseUrl).pipe(
      timeout(5000),
      map(() => {
        console.log('Connection test: SUCCESS');
        return true;
      }),
      catchError((error) => {
        console.error('Connection test: FAILED', error);
        return throwError(() => new Error('Connection failed'));
      })
    );
  }

  /**
   * Gestion des erreurs
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Une erreur est survenue';

    console.error('HTTP Error:', error);

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client (réseau, etc.)
      errorMessage = `Erreur réseau: ${error.error.message}`;
      console.error('Client-side error:', error.error.message);
    } else {
      // Erreur côté serveur
      console.error(`Server returned code ${error.status}, body:`, error.error);

      switch (error.status) {
        case 0:
          errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré.';
          break;
        case 404:
          errorMessage = 'Ressource non trouvée';
          break;
        case 500:
          errorMessage = 'Erreur interne du serveur';
          break;
        default:
          errorMessage = `Erreur ${error.status}: ${error.message}`;
      }
    }

    return throwError(() => new Error(errorMessage));
  }
}
