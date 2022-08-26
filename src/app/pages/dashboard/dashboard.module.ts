import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { UtilitiesModule } from 'src/app/utilities/utilities.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { DashboardRouting } from './dashboard-routing.module';
import { VideoComponent } from './video/video.component';
import { FormsModule } from '@angular/forms';
import { GridsterModule } from 'angular-gridster2';
import { DisplayCamComponent } from './display-cam/display-cam.component';
import { ModalModule } from 'angular-custom-modal';
import { NgFloatingActionMenuModule } from 'ng-floating-action-menu';
import { PlaybackComponent } from './playback/playback.component';
import { DonviComponent } from './quantri/donvi/donvi.component';
import { VaitroComponent } from './quantri/vaitro/vaitro.component';


@NgModule({
  declarations: [
    DashboardComponent,
    VideoComponent,
    DisplayCamComponent,
    PlaybackComponent,
    DonviComponent,
    VaitroComponent,

  ],
  imports: [
    CommonModule,
    UtilitiesModule,
    SharedModule,
    DashboardRouting,
    FormsModule,
    GridsterModule,
    ModalModule,
    NgFloatingActionMenuModule
  ],
  providers: [
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DashboardModule { }
