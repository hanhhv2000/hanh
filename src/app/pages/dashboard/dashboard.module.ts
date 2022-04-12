import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { UtilitiesModule } from 'src/app/utilities/utilities.module';
import { DashboardRouting } from './dashboard-routing.module';
import { VideoComponent } from './video/video.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    DashboardComponent,
    VideoComponent
  ],
  imports: [
    CommonModule,
    UtilitiesModule,
    DashboardRouting,
    FormsModule,
  ],
  providers: [
  ]
})
export class DashboardModule { }
