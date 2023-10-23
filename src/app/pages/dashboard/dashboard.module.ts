import { CUSTOM_ELEMENTS_SCHEMA, LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { UtilitiesModule } from 'src/app/utilities/utilities.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { DashboardRouting } from './dashboard-routing.module';
import { VideoComponent } from './video/video.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GridsterModule } from 'angular-gridster2';
import { DisplayCamComponent } from './display-cam/display-cam.component';
import { ModalModule } from 'angular-custom-modal';
import { NgFloatingActionMenuModule } from 'ng-floating-action-menu';
import { PlaybackComponent } from './playback/playback.component';
import { DonviComponent } from './quantri/donvi/donvi.component';
import { VaitroComponent } from './quantri/vaitro/vaitro.component';
import { ClarityModule, ClrFormsModule } from '@clr/angular';
import '@cds/core/icon/register.js';
import '@cds/core/modal/register';
import '@cds/core/button/register';

import {
  ClarityIcons, homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, usersIcon, containerIcon, hardDiskIcon,
  userIcon, boltIcon, sadFaceIcon, bugIcon, shieldIcon, certificateIcon, folderIcon, starIcon, hardDriveDisksIcon,
  mapIcon, lineChartIcon, dashboardIcon, fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon,
  plusIcon, recycleIcon, vmwAppIcon, playIcon, storageIcon, warningStandardIcon, noteIcon, trashIcon,
  cogIcon, gridViewIcon, objectsIcon, wrenchIcon, atomIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon, angleDoubleIcon, resizeIcon, shrinkIcon, administratorIcon, hostIcon, computerIcon, cpuIcon
} from '@cds/core/icon';
import { CapnhatDonviComponent } from './quantri/donvi/capnhat-donvi/capnhat-donvi.component'
import { ClrDialogModule } from 'clr-dialog';
import { VaitroQuyenComponent } from './quantri/vaitro/vaitro-quyen/vaitro-quyen.component';
import { QuyenComponent } from './quantri/vaitro/quyen/quyen.component';
import { CapnhatQuyenComponent } from './quantri/vaitro/quyen/capnhat-quyen/capnhat-quyen.component';
import { CapnhatVaitroComponent } from './quantri/vaitro/capnhat-vaitro/capnhat-vaitro.component';
import { ChonquyenComponent } from './quantri/vaitro/chonquyen/chonquyen.component';
import { UserComponent } from './quantri/user/user.component';
import { VaitroUserComponent } from './quantri/user/vaitro-user/vaitro-user.component';
import { CapnhatVaitroUserComponent } from './quantri/user/capnhat-vaitro-user/capnhat-vaitro-user.component';
import { ChonVaitroComponent } from './quantri/user/chon-vaitro/chon-vaitro.component'
import { ServerComponent } from './quantri/server/server.component';
// import localeFr from '@angular/common/locales/fr';
// import localEn from '@angular/common/locales/en';
import localVi from '@angular/common/locales/vi';
import { NhomCameraComponent } from './quantri/nhom-camera/nhom-camera.component';
import { CapnhatNhomComponent } from './quantri/nhom-camera/capnhat-nhom/capnhat-nhom.component';
import { ChoncameraComponent } from './quantri/nhom-camera/choncamera/choncamera.component';
import { CameraComponent } from './quantri/camera/camera.component';
import { CapnhatCameraComponent } from './quantri/camera/capnhat-camera/capnhat-camera.component';
import { ChonComponent } from './quantri/camera/chon/chon.component';
import { CammeraChinhComponent } from './quantri/camera/cammera-chinh/cammera-chinh.component';
import { CammeraPhuComponent } from './quantri/camera/cammera-phu/cammera-phu.component';
import { CapnhatServerComponent } from './quantri/server/capnhat-server/capnhat-server.component';
import { ChangePasswordComponent } from './quantri/change-password/change-password.component';
import { CutPicturesComponent } from './cut-pictures/cut-pictures.component';
import { LogComponent } from './quantri/log/log.component';
import { LogchitietComponent } from './quantri/log/logchitiet/logchitiet.component';
import { TestComponent } from './quantri/test/test.component';
import { MapComponent } from './dialogs/map/map.component';
import { BandoComponent } from './bando/bando.component';
import { Camera2Component } from './quantri/camera2/camera2.component';
import { Capnhatcamera2Component } from './quantri/camera2/capnhatcamera2/capnhatcamera2.component';
import { HlsComponent } from './quantri/camera2/hls/hls.component';
import { FileComponent } from './quantri/camera2/file/file.component';
import { RtspComponent } from './quantri/camera2/rtsp/rtsp.component';
import { WsComponent } from './quantri/camera2/ws/ws.component';
import { updateIcon } from '@cds/core/icon/shapes/update';
import { RtmpComponent } from './quantri/camera2/rtmp/rtmp.component';
import { PlayvideoComponent } from './playvideo/playvideo.component';
import { DieukhoanComponent } from './dialogs/dieukhoan/dieukhoan.component';
import { CircleProgressComponent } from './circle-progress/circle-progress.component';

// import { RoundProgressModule } from 'angular-svg-round-progressbar';
//import { PresetPopupComponent } from '../preset-popup/preset-popup.component';
//registerLocaleData(localeFr);
registerLocaleData(localVi);
ClarityIcons.addIcons(homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, userIcon, boltIcon, sadFaceIcon, bugIcon, shieldIcon, certificateIcon, folderIcon, starIcon, administratorIcon,
  mapIcon, lineChartIcon, dashboardIcon, fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, plusIcon, recycleIcon, vmwAppIcon, playIcon, storageIcon, warningStandardIcon, noteIcon, trashIcon,
  cogIcon, gridViewIcon, objectsIcon, wrenchIcon, atomIcon, inboxIcon, timesCircleIcon, pauseIcon, computerIcon, cpuIcon, containerIcon, hardDiskIcon,
  shuffleIcon, stopIcon, stepForwardIcon, angleDoubleIcon, resizeIcon, shrinkIcon, usersIcon, hostIcon, updateIcon, hardDriveDisksIcon)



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
    UserComponent,
    VaitroUserComponent,
    CapnhatVaitroUserComponent,
    ChonVaitroComponent,
    ServerComponent,
    NhomCameraComponent,
    CapnhatNhomComponent,
    ChoncameraComponent,
    CameraComponent,
    CapnhatCameraComponent,
    ChonComponent,
    CammeraChinhComponent,
    CammeraPhuComponent,
    CapnhatServerComponent,
    ChangePasswordComponent,
    CutPicturesComponent,
    LogComponent,
    LogchitietComponent,
    TestComponent,
    MapComponent,
    BandoComponent,
    Camera2Component,
    Capnhatcamera2Component,
    HlsComponent,
    FileComponent,
    RtspComponent,
    WsComponent,
    RtmpComponent,
    PlayvideoComponent,
    DieukhoanComponent,
    CircleProgressComponent
    // PresetPopupComponent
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
    ClrDialogModule,
    ReactiveFormsModule,
    ClrFormsModule,
    // RoundProgressModule
  ],
  exports: [
    VaitroComponent, CapnhatQuyenComponent, CapnhatQuyenComponent,
    CapnhatVaitroComponent, LogComponent,
    CapnhatVaitroComponent, CapnhatServerComponent, DieukhoanComponent, CircleProgressComponent
  ],
  providers: [
    // { provide: LOCALE_ID, useValue: 'fr' },
    { provide: LOCALE_ID, useValue: 'vi' }
  ],
  // providers: [
  // ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})


export class DashboardModule { }
