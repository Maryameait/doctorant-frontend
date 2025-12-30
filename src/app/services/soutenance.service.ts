import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, map, retry, timeout } from 'rxjs/operators';
import { Soutenance, DemandeSoutenance } from '../models/soutenance.model';
import { Jury } from '../models/jury.model';
import { Rapport } from '../models/rapport.model';

@Injectable({
  providedIn: 'root'
})
export class SoutenanceService {
  private baseUrl = 'http://localhost:8084/api/soutenances';

  constructor(private http: HttpClient) {
    console.log('SoutenanceService initialized with baseUrl:', this.baseUrl);
  }

  // ========== DEMANDES ==========

  creerDemande(demande: DemandeSoutenance): Observable<Soutenance> {
    return this.http.post<Soutenance>(`${this.baseUrl}/demandes`, demande).pipe(
      timeout(10000),
      retry(2),
      catchError(this.handleError)
    );
  }

  validerChecklist(soutenanceId: number, adminId: number): Observable<Soutenance> {
    const params = new HttpParams().set('adminId', adminId.toString());
    return this.http.put<Soutenance>(
      `${this.baseUrl}/${soutenanceId}/valider-checklist`,
      null,
      { params }
    ).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  // ========== JURY ==========

  proposerJury(soutenanceId: number, membresJury: Jury[]): Observable<Soutenance> {
    return this.http.post<Soutenance>(
      `${this.baseUrl}/${soutenanceId}/jury/proposer`,
      membresJury
    ).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  ajouterMembreJury(soutenanceId: number, jury: Jury): Observable<Jury> {
    return this.http.post<Jury>(
      `${this.baseUrl}/${soutenanceId}/jury`,
      jury
    ).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  supprimerMembreJury(juryId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/jury/${juryId}`).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  // ========== RAPPORTS ==========

  soumettreRapport(soutenanceId: number, rapport: Rapport): Observable<Rapport> {
    return this.http.post<Rapport>(
      `${this.baseUrl}/${soutenanceId}/rapports`,
      rapport
    ).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  verifierRapportsFavorables(soutenanceId: number): Observable<boolean> {
    return this.http.get<boolean>(
      `${this.baseUrl}/${soutenanceId}/rapports/favorables`
    ).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  // ========== AUTORISATION ==========

  autoriserEtPlanifier(
    soutenanceId: number,
    date: Date,
    lieu: string,
    adminId: number
  ): Observable<Soutenance> {
    const params = new HttpParams()
      .set('date', date.toISOString())
      .set('lieu', lieu)
      .set('adminId', adminId.toString());

    return this.http.put<Soutenance>(
      `${this.baseUrl}/${soutenanceId}/autoriser`,
      null,
      { params }
    ).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  // ========== CONSULTATION ==========

  getAllSoutenances(): Observable<Soutenance[]> {
    return this.http.get<Soutenance[]>(this.baseUrl).pipe(
      timeout(10000),
      retry(2),
      catchError(this.handleError)
    );
  }

  getSoutenanceById(id: number): Observable<Soutenance> {
    return this.http.get<Soutenance>(`${this.baseUrl}/${id}`).pipe(
      timeout(10000),
      retry(2),
      catchError(this.handleError)
    );
  }

  getSoutenancesByDoctorant(doctorantId: number): Observable<Soutenance[]> {
    return this.http.get<Soutenance[]>(
      `${this.baseUrl}/doctorant/${doctorantId}`
    ).pipe(
      timeout(10000),
      retry(2),
      catchError(this.handleError)
    );
  }

  getSoutenancesByStatut(statut: string): Observable<Soutenance[]> {
    return this.http.get<Soutenance[]>(
      `${this.baseUrl}/statut/${statut}`
    ).pipe(
      timeout(10000),
      retry(2),
      catchError(this.handleError)
    );
  }

  deleteSoutenance(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      timeout(10000),
      catchError(this.handleError)
    );
  }

  // ========== GESTION DES ERREURS ==========

  private handleError(error: any): Observable<never> {
    console.error('Erreur service soutenance:', error);
    throw error;
  }
}
