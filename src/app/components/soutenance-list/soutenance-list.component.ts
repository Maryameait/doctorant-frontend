import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SoutenanceService } from '../../services/soutenance.service';
import { Soutenance, StatutLabels } from '../../models/soutenance.model';

@Component({
  selector: 'app-soutenance-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './soutenance-list.component.html',
  styleUrls: ['./soutenance-list.component.css']
})
export class SoutenanceListComponent implements OnInit {
  soutenances: Soutenance[] = [];
  filteredSoutenances: Soutenance[] = [];
  isLoading = true;
  errorMessage = '';
  searchTerm = '';
  selectedStatut = 'ALL';
  statutLabels = StatutLabels;
  statuts = Object.keys(StatutLabels);

  constructor(private soutenanceService: SoutenanceService) {}

  ngOnInit(): void {
    this.loadSoutenances();
  }

  loadSoutenances(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.soutenanceService.getAllSoutenances().subscribe({
      next: (data) => {
        this.soutenances = data;
        this.filteredSoutenances = data;
        this.isLoading = false;
        this.applyFilters();
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des soutenances';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
  }

  applyFilters(): void {
    this.filteredSoutenances = this.soutenances.filter(soutenance => {
      const matchesStatut = this.selectedStatut === 'ALL' ||
        soutenance.statut === this.selectedStatut;

      const searchLower = this.searchTerm.toLowerCase();
      const matchesSearch =
        soutenance.nomDoctorant?.toLowerCase().includes(searchLower) ||
        soutenance.prenomDoctorant?.toLowerCase().includes(searchLower) ||
        soutenance.lieu?.toLowerCase().includes(searchLower);

      return matchesStatut && matchesSearch;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onStatutFilterChange(): void {
    this.applyFilters();
  }

  getStatutBadgeClass(statut: string): string {
    const classes: { [key: string]: string } = {
      'EN_ATTENTE': 'bg-warning',
      'VALIDEE': 'bg-info',
      'PLANIFIEE': 'bg-success',
      'TERMINEE': 'bg-secondary',
      'ANNULEE': 'bg-danger'
    };
    return classes[statut] || 'bg-secondary';
  }

  deleteSoutenance(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette soutenance ?')) {
      this.soutenanceService.deleteSoutenance(id).subscribe({
        next: () => {
          this.loadSoutenances();
        },
        error: (error) => {
          alert('Erreur lors de la suppression');
          console.error(error);
        }
      });
    }
  }
}
