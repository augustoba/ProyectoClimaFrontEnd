import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { DashboardComponent } from './components/dashboard/dashboard';
import { TemperatureAnalysisComponent } from './components/temperature-analysis/temperature-analysis';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'temperature-analysis', component: TemperatureAnalysisComponent },
  { path: '**', redirectTo: '' }
];
