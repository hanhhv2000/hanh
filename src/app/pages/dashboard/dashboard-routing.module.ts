import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteGuardService } from 'src/app/services/route-guard.service';
import { DashboardComponent } from './dashboard.component';
import { DisplayCamComponent } from './display-cam/display-cam.component';
import { DonviComponent } from './quantri/donvi/donvi.component';
import { PlaybackComponent } from './playback/playback.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    data: { link: '/dashboard' },
    children: [
      {
        canActivate: [RouteGuardService],
        path: 'display-cam',
        data: { link: '/dashboard/display-cam' },
        component: DisplayCamComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'playback',
        data: { link: '/dashboard/playback' },
        component: PlaybackComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/donvi',
        data: { link: '/dashboard/quantri/donvi' },
        component: DonviComponent,
      }
    ]
  }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class DashboardRouting { }
