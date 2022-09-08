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
import { ClarityModule } from '@clr/angular';
import {
  ClarityIcons, homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, usersIcon,
  userIcon, boltIcon, sadFaceIcon, bugIcon, shieldIcon, certificateIcon, folderIcon, starIcon,
  mapIcon, lineChartIcon, dashboardIcon, fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon,
  plusIcon, recycleIcon, vmwAppIcon, playIcon, storageIcon, warningStandardIcon, noteIcon, trashIcon,
  cogIcon, gridViewIcon, objectsIcon, wrenchIcon, atomIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon, angleDoubleIcon, resizeIcon, shrinkIcon, administratorIcon
} from '@cds/core/icon';
import { CapnhatDonviComponent } from './quantri/donvi/capnhat-donvi/capnhat-donvi.component'
import { ClrDialogModule } from 'clr-dialog';
import { VaitroQuyenComponent } from './quantri/vaitro/vaitro-quyen/vaitro-quyen.component';
import { QuyenComponent } from './quantri/vaitro/quyen/quyen.component';
import { CapnhatQuyenComponent } from './quantri/vaitro/quyen/capnhat-quyen/capnhat-quyen.component';
import { CapnhatVaitroComponent } from './quantri/vaitro/capnhat-vaitro/capnhat-vaitro.component';
import { ChonquyenComponent } from './quantri/vaitro/chonquyen/chonquyen.component';

ClarityIcons.addIcons(homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, userIcon, boltIcon, sadFaceIcon, bugIcon, shieldIcon, certificateIcon, folderIcon, starIcon, administratorIcon,
  mapIcon, lineChartIcon, dashboardIcon, fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, plusIcon, recycleIcon, vmwAppIcon, playIcon, storageIcon, warningStandardIcon, noteIcon, trashIcon,
  cogIcon, gridViewIcon, objectsIcon, wrenchIcon, atomIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon, angleDoubleIcon, resizeIcon, shrinkIcon, usersIcon)
@NgModule({
  declarations: [
    DashboardComponent,
    VideoComponent,
    DisplayCamComponent,
    PlaybackComponent,
    DonviComponent,
    VaitroComponent,
    CapnhatDonviComponent,
    VaitroQuyenComponent,
    QuyenComponent,
    CapnhatQuyenComponent,
    CapnhatVaitroComponent,
    ChonquyenComponent,

  ],
  imports: [
    CommonModule,
    UtilitiesModule,
    SharedModule,
    DashboardRouting,
    FormsModule,
    GridsterModule,
    ModalModule,
    NgFloatingActionMenuModule,
    ClarityModule,
    ClrDialogModule
  ],
  providers: [
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DashboardModule { }
