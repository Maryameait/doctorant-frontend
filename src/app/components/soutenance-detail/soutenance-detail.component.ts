import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SoutenanceService } from '../../services/soutenance.service';
import { Soutenance, StatutLabels } from '../../models/soutenance.model';

@Component({
  selector: 'app-soutenance-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './soutenance-detail.component.html',
  styleUrls: ['./soutenance-detail.component.css']
})
export class SoutenanceDetailComponent implements OnInit {
  soutenance: Soutenance | null = null;
  isLoading = true;
  errorMessage = '';
  statutLabels = StatutLabels;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private soutenanceService: SoutenanceService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadSoutenance(+id);
    } else {
      this.errorMessage = 'ID soutenance invalide';
      this.isLoading = false;
    }
  }

  loadSoutenance(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.soutenanceService.getSoutenanceById(id).subscribe({
      next: (data) => {
        this.soutenance = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Soutenance non trouvée';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
  }

  getStatutBadgeClass(statut: string): string {
    const badgeClasses: { [key: string]: string } = {
      'EN_ATTENTE': 'bg-warning',
      'VALIDEE': 'bg-info',
      'PLANIFIEE': 'bg-primary',
      'TERMINEE': 'bg-success',
      'ANNULEE': 'bg-danger'
    };
    return badgeClasses[statut] || 'bg-secondary';
  }

  goBack(): void {
    this.router.navigate(['/soutenances']);
  }
}
