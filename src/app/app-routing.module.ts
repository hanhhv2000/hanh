import { NgModule } from '@angular/core';
import { Routes, RouterModule, ExtraOptions } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { PresetPopupComponent } from './pages/preset-popup/preset-popup.component';
import { RouteGuardService } from './services/route-guard.service';

const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    canActivate: [RouteGuardService],
    path: 'preset-popup',
    component: PresetPopupComponent,
  },
  {
    canActivate: [RouteGuardService],
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard.module').then(m => m.DashboardModule),
  },
  { path: '', redirectTo: 'dashboard/display-cam', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard/display-cam' },
];
const config: ExtraOptions = {
  useHash: false,
  initialNavigation: 'disabled'
};
@NgModule({
  imports: [RouterModule.forRoot(routes, config)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
