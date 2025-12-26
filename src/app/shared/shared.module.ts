import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { DieukhoankhachhangComponent } from './components/dieukhoankhachhang/dieukhoankhachhang.component';
import { ClarityModule, ClrFormsModule } from '@clr/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DieukhoanComponent } from './components/dieukhoan/dieukhoan.component';
import { XacnhanComponent } from './components/xacnhan/xacnhan.component';
// import { UtilitiesModule } from 'app/utilities/utilities.module';

@NgModule({
  declarations: [
    SpinnerComponent,
    DieukhoankhachhangComponent,
    DieukhoanComponent,
    XacnhanComponent
  ],
  imports: [
    CommonModule,
    ClarityModule,
    ReactiveFormsModule,
    ClrFormsModule,
    FormsModule,
    // UtilitiesModule
  ],
  exports: [
    SpinnerComponent,
    DieukhoankhachhangComponent,
    DieukhoanComponent,
    XacnhanComponent
  ],
})
export class SharedModule { }
