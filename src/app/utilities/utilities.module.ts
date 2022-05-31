import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IvmsplayerComponent } from './ivmsplayer/ivmsplayer.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ClarityModule } from '@clr/angular';
import { ConfirmComponent } from './confirm/confirm.component';
import { ModalModule } from 'angular-custom-modal';
import { FormsModule } from '@angular/forms';
import { SidebarNavComponent } from './sidebar-nav/sidebar-nav.component';
import { LayoutComponent } from './modal/layout/layout.component';
//import {}
//import { ClarityModule } from '@clr/angular';

// import '@cds/core/icon/register.js';
// import '@cds/core/button/register.js';
// import '@cds/core/modal/register.js';

//import { ClarityIcons } from '@cds/core/icon';
import {
  ClarityIcons,
  homeIcon,
  successStandardIcon,
  infoStandardIcon,
  imageIcon,
  cameraIcon,
  userIcon,
  boltIcon,
  sadFaceIcon,
  bugIcon,
  shieldIcon,
  certificateIcon,
  folderIcon,
  mapIcon,
  lineChartIcon,
  dashboardIcon,
  fileIcon,
  rewindIcon,
  plusCircleIcon
} from '@cds/core/icon';
import '@cds/core/alert/register.js';
import { SidebarCamComponent } from './sidebar-cam/sidebar-cam.component';
import { ConfirmModalComponent } from './confirm-modal/confirm-modal.component';


ClarityIcons.addIcons(homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, userIcon, boltIcon,
  fileIcon, rewindIcon, plusCircleIcon,
  sadFaceIcon, shieldIcon, certificateIcon, bugIcon, folderIcon, mapIcon,
  lineChartIcon,
  dashboardIcon);
@NgModule({
  declarations: [
    IvmsplayerComponent,
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    SidebarCamComponent,
    ConfirmComponent,
    SidebarNavComponent,
    ConfirmModalComponent,
    LayoutComponent
  ],
  imports: [
    CommonModule,
    FlexLayoutModule,
    RouterModule,
    ClarityModule,
    ModalModule,
    FormsModule
  ],
  exports: [
    IvmsplayerComponent,
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    ConfirmComponent,
    SidebarNavComponent,
    ConfirmModalComponent,
    LayoutComponent
  ],

  providers: []
})
export class UtilitiesModule { }
