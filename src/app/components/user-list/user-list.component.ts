import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { Role, RoleLabels } from '../../models/role.enum';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  isLoading = true;
  errorMessage = '';

  // Filtres
  searchTerm = '';
  selectedRole: Role | 'ALL' = 'ALL';

  // Énumérations pour le template
  roles = Object.values(Role);
  roleLabels = RoleLabels;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data;
        this.isLoading = false;
        this.applyFilters();
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des utilisateurs';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
  }

  applyFilters(): void {
    this.filteredUsers = this.users.filter(user => {
      // Filtre par rôle
      const matchesRole = this.selectedRole === 'ALL' || user.role === this.selectedRole;

      // Filtre par recherche
      const searchLower = this.searchTerm.toLowerCase();
      const matchesSearch =
        user.nom.toLowerCase().includes(searchLower) ||
        user.prenom.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower);

      return matchesRole && matchesSearch;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onRoleFilterChange(): void {
    this.applyFilters();
  }

  getRoleBadgeClass(role: Role): string {
    const badgeClasses: { [key in Role]: string } = {
      [Role.ADMIN]: 'bg-danger',
      [Role.DOCTORANT]: 'bg-primary',
      [Role.DIRECTEUR]: 'bg-success'
    };
    return badgeClasses[role];
  }

  getRoleIcon(role: Role): string {
    const icons: { [key in Role]: string } = {
      [Role.ADMIN]: 'bi-shield-fill-check',
      [Role.DOCTORANT]: 'bi-mortarboard-fill',
      [Role.DIRECTEUR]: 'bi-person-badge-fill'
    };
    return icons[role];
  }
}
