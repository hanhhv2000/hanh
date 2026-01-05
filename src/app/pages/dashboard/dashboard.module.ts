import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { DisplayCamComponent } from './display-cam/display-cam.component';
import { UtilitiesModule } from '../../utilities/utilities.module';
import { SharedModule } from '../../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GridsterModule } from 'angular-gridster2';
import { ClarityModule, ClrFormsModule } from '@clr/angular';


@NgModule({
  declarations: [DashboardComponent,DisplayCamComponent],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    UtilitiesModule,
    SharedModule,
    FormsModule,
    GridsterModule,
    ClarityModule,
    ReactiveFormsModule,
    ClrFormsModule,
      ],
  exports:[DashboardComponent,DisplayCamComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  
})
export class DashboardModule { }
