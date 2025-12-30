import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { UserDetailComponent } from './components/user-detail/user-detail.component';
import { SoutenanceListComponent } from './components/soutenance-list/soutenance-list.component';
import { SoutenanceFormComponent } from './components/soutenance-form/soutenance-form.component';
import { SoutenanceDetailComponent } from './components/soutenance-detail/soutenance-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },

  // Routes Utilisateurs
  { path: 'users', component: UserListComponent },
  { path: 'users/new', component: UserFormComponent },
  { path: 'users/:id', component: UserDetailComponent },

  // Routes Soutenances
  { path: 'soutenances', component: SoutenanceListComponent },
  { path: 'soutenances/new', component: SoutenanceFormComponent },
  { path: 'soutenances/:id', component: SoutenanceDetailComponent },

  { path: '**', redirectTo: '/users' }
];
