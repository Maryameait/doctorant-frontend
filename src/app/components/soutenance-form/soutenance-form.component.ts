import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SoutenanceService } from '../../services/soutenance.service';
import { UserService } from '../../services/user.service';
import { DemandeSoutenance } from '../../models/soutenance.model';
import { User } from '../../models/user.model';
import { Role } from '../../models/role.enum';

@Component({
  selector: 'app-soutenance-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './soutenance-form.component.html',
  styleUrls: ['./soutenance-form.component.css']
})
export class SoutenanceFormComponent implements OnInit {
  demande: DemandeSoutenance = {
    doctorantId: 0,
    nombrePublications: 0,
    creditsFormation: 0,
    demandeManuscrite: '',
    rapportThese: '',
    rapportAntiPlagiat: '',
    rapportPublications: '',
    attestationsFormations: ''
  };

  doctorants: User[] = [];
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private soutenanceService: SoutenanceService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDoctorants();
  }

  loadDoctorants(): void {
    this.userService.getUsersByRole(Role.DOCTORANT).subscribe({
      next: (data) => {
        this.doctorants = data;
      },
      error: (error) => {
        console.error('Erreur chargement doctorants:', error);
      }
    });
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.soutenanceService.creerDemande(this.demande).subscribe({
      next: (response) => {
        this.successMessage = 'Demande de soutenance créée avec succès !';
        this.isSubmitting = false;

        setTimeout(() => {
          this.router.navigate(['/soutenances']);
        }, 2000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la création de la demande';
        this.isSubmitting = false;
        console.error('Erreur:', error);
      }
    });
  }

  validateForm(): boolean {
    if (!this.demande.doctorantId) {
      this.errorMessage = 'Veuillez sélectionner un doctorant';
      return false;
    }

    if (this.demande.nombrePublications < 1) {
      this.errorMessage = 'Au moins 1 publication est requise';
      return false;
    }

    if (this.demande.creditsFormation < 60) {
      this.errorMessage = 'Au moins 60 crédits de formation sont requis';
      return false;
    }

    if (!this.demande.demandeManuscrite || !this.demande.rapportThese) {
      this.errorMessage = 'Les documents obligatoires doivent être fournis';
      return false;
    }

    return true;
  }

  resetForm(): void {
    this.demande = {
      doctorantId: 0,
      nombrePublications: 0,
      creditsFormation: 0,
      demandeManuscrite: '',
      rapportThese: '',
      rapportAntiPlagiat: '',
      rapportPublications: '',
      attestationsFormations: ''
    };
    this.errorMessage = '';
    this.successMessage = '';
  }
}
