import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { UtilitiesModule } from 'src/app/utilities/utilities.module';
import { DashboardRouting } from './dashboard-routing.module';
import { VideoComponent } from './video/video.component';

@NgModule({
  declarations: [
    DashboardComponent,
    VideoComponent
  ],
  imports: [
    CommonModule,
    UtilitiesModule,
    DashboardRouting,
  ]
})
export class DashboardModule { }
