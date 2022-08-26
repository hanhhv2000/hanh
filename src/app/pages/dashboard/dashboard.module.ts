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
import { HethongComponent } from './quantri/hethong/hethong.component';
import { QuantriComponent } from './quantri/quantri.component';
import { DonviComponent } from './donvi/donvi.component';


@NgModule({
  declarations: [
    DashboardComponent,
    VideoComponent,
    DisplayCamComponent,
    PlaybackComponent,
    HethongComponent,
    QuantriComponent,
    DonviComponent,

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
