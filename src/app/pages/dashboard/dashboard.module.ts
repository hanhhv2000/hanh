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
import { PresetsComponent } from './presets/presets.component';
import { DragDropModule } from '@angular/cdk/drag-drop';


@NgModule({
  declarations: [DashboardComponent,DisplayCamComponent,PresetsComponent],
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
    DragDropModule
      ],
  exports:[DashboardComponent,DisplayCamComponent,PresetsComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  
})
export class DashboardModule { }
