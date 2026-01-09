import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { routeGuard } from '../../services/route-guard.service';
import { DisplayCamComponent } from './display-cam/display-cam.component';
import { PresetsComponent } from './presets/presets.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,          
    canActivate: [routeGuard],
    data: { link: 'dashboard' },

    children: [
      {
        path: '',
        redirectTo: 'display-cam',
        pathMatch: 'full'
      },
      {
        path: 'display-cam',
        component: DisplayCamComponent,
        canActivate: [routeGuard],
        data: { link: 'display-cam' }
      },
      {
        canActivate: [routeGuard],
        path: 'presets',
        data: { link: 'presets' },
        component: PresetsComponent,
      },
    ]
  
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
