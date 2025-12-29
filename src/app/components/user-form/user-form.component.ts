import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { Role, RoleLabels } from '../../models/role.enum';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {
  user: User = {
    nom: '',
    prenom: '',
    email: '',
    password: '',
    role: Role.DOCTORANT
  };

  confirmPassword = '';
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  // Pour le template
  roles = Object.values(Role);
  roleLabels = RoleLabels;
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Initialisation si nécessaire
  }

  onSubmit(): void {
    // Validation
    if (!this.validateForm()) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.userService.addUser(this.user, this.user.role).subscribe({
      next: (response) => {
        this.successMessage = 'Utilisateur créé avec succès !';
        this.isSubmitting = false;

        // Redirection après 2 secondes
        setTimeout(() => {
          this.router.navigate(['/users']);
        }, 2000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la création de l\'utilisateur';
        this.isSubmitting = false;
        console.error('Erreur:', error);
      }
    });
  }

  validateForm(): boolean {
    // Vérifier que tous les champs sont remplis
    if (!this.user.nom || !this.user.prenom || !this.user.email || !this.user.password) {
      this.errorMessage = 'Tous les champs sont obligatoires';
      return false;
    }

    // Vérifier le format de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.user.email)) {
      this.errorMessage = 'Format d\'email invalide';
      return false;
    }

    // Vérifier la correspondance des mots de passe
    if (this.user.password !== this.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas';
      return false;
    }

    // Vérifier la longueur du mot de passe
    if (this.user.password.length < 6) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères';
      return false;
    }

    return true;
  }

  resetForm(): void {
    this.user = {
      nom: '',
      prenom: '',
      email: '',
      password: '',
      role: Role.DOCTORANT
    };
    this.confirmPassword = '';
    this.errorMessage = '';
    this.successMessage = '';
  }

  togglePasswordVisibility(field: 'password' | 'confirm'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  getRoleDescription(role: Role): string {
    const descriptions: { [key in Role]: string } = {
      [Role.ADMIN]: 'Accès complet à toutes les fonctionnalités du système',
      [Role.DOCTORANT]: 'Étudiant en doctorat avec accès aux inscriptions et soutenances',
      [Role.DIRECTEUR]: 'Directeur de thèse avec accès à la supervision des doctorants'
    };
    return descriptions[role];
  }
}
