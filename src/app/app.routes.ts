import { Routes } from '@angular/router';
import { ClienteComponent } from './pages/dashboard/cliente/cliente.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EntrenadorComponent } from './pages/dashboard/entrenador/entrenador.component';
import { HomeComponent } from './pages/dashboard/home/home.component';
import { ReservasComponent } from './pages/dashboard/reservas/reservas.component';

export const routes: Routes = [
  {
    path:'dashboard', component: DashboardComponent,
    children:[
      {path:'clientes', component:ClienteComponent },

      {path:'entrenador', component:EntrenadorComponent },

      {path:'home', component: HomeComponent },

      {path:'reservas', component:ReservasComponent },
    ]
  },

   { path: '', redirectTo: 'dashboard/home', pathMatch: 'full' },

];
