import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { Role, RoleLabels } from '../../models/role.enum';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent implements OnInit {
  user: User | null = null;
  isLoading = true;
  errorMessage = '';
  roleLabels = RoleLabels;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadUser(+id);
    } else {
      this.errorMessage = 'ID utilisateur invalide';
      this.isLoading = false;
    }
  }

  loadUser(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userService.getUserById(id).subscribe({
      next: (data) => {
        this.user = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Utilisateur non trouvé';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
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

  goBack(): void {
    this.router.navigate(['/users']);
  }
}
