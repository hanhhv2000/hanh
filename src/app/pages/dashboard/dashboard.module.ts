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
// import { ModalModule } from 'angular-custom-modal';
// import { NgFloatingActionMenuModule } from 'ng-floating-action-menu';
import { PlaybackComponent } from './playback/playback.component';
// import { DonviComponent } from './quantri/donvi/donvi.component';
// import { VaitroComponent } from './quantri/vaitro/vaitro.component';
import { ClarityModule, ClrFormsModule } from '@clr/angular';
// import '@cds/core/icon/register.js';
// import '@cds/core/modal/register';
// import '@cds/core/button/register';
// import '@clr/icons/shapes/travel-shapes';

import {
  ClarityIcons,
  administratorIcon,
  angleDoubleIcon,
  arrowIcon,
  atomIcon,
  boltIcon,
  bugIcon,
  cameraIcon,
  certificateIcon,
  checkIcon,
  cogIcon,
  computerIcon,
  containerIcon,
  cpuIcon,
  dashboardIcon,
  downloadIcon,
  exportIcon,
  fileIcon,
  floppyIcon,
  folderIcon,
  gridViewIcon,
  hardDiskIcon,
  hardDriveDisksIcon,
  homeIcon,
  hostIcon,
  imageIcon,
  importIcon,
  inboxIcon,
  infoCircleIcon,
  infoStandardIcon,
  lineChartIcon,
  mapIcon,
  noteIcon,
  objectsIcon,
  pauseIcon,
  pencilIcon,
  playIcon,
  plusCircleIcon,
  plusIcon,
  recycleIcon,
  resizeIcon,
  rewindIcon,
  sadFaceIcon,
  searchIcon,
  shieldIcon,
  shrinkIcon,
  shuffleIcon,
  starIcon,
  stepForwardIcon,
  stopIcon,
  storageIcon,
  successStandardIcon,
  timesCircleIcon,
  timesIcon,
  trashIcon,
  uploadCloudIcon,
  uploadIcon,
  userIcon,
  usersIcon,
  videoCameraIcon,
  vmwAppIcon,
  warningStandardIcon,
  wrenchIcon,
  angleIcon,
  ellipsisVerticalIcon
} from '@cds/core/icon';

// import localeFr from '@angular/common/locales/fr';
// import localEn from '@angular/common/locales/en';
import localVi from '@angular/common/locales/vi';
import { MapComponent } from './dialogs/map/map.component';

import { PlayvideoComponent } from './playvideo/playvideo.component';
import { DieukhoanComponent } from './dialogs/dieukhoan/dieukhoan.component';
import { CircleProgressComponent } from './circle-progress/circle-progress.component';
import { ImageCropperModule } from 'ngx-image-cropper';

// import { BlacklistFaceImportComponent } from './profile-manage/blacklist-face-import/blacklist-face-import.component';
// import { ImageImportTabComponent } from './profile-manage/blacklist-face-import/image-import-tab/image-import-tab.component';
// import { NgSelect2Module } from 'ng-select2';
import { QrCodeComponent } from './dialogs/qr-code/qr-code.component';
import { PresetsComponent } from './presets/presets.component';


registerLocaleData(localVi);
ClarityIcons.addIcons(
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
  starIcon,
  administratorIcon,
  mapIcon,
  lineChartIcon,
  dashboardIcon,
  fileIcon,
  rewindIcon,
  plusCircleIcon,
  videoCameraIcon,
  plusIcon,
  recycleIcon,
  vmwAppIcon,
  playIcon,
  storageIcon,
  warningStandardIcon,
  noteIcon,
  trashIcon,
  cogIcon,
  gridViewIcon,
  objectsIcon,
  wrenchIcon,
  atomIcon,
  inboxIcon,
  timesCircleIcon,
  pauseIcon,
  computerIcon,
  cpuIcon,
  containerIcon,
  hardDiskIcon,
  shuffleIcon,
  stopIcon,
  stepForwardIcon,
  angleDoubleIcon,
  resizeIcon,
  shrinkIcon,
  usersIcon,
  hostIcon,
  // updateIcon,
  hardDriveDisksIcon,
  exportIcon,
  importIcon,
  plusIcon,
  searchIcon,
  infoCircleIcon,
  pencilIcon,
  timesIcon,
  floppyIcon,
  arrowIcon,
  uploadIcon,
  downloadIcon,
  uploadCloudIcon,
  noteIcon,
  trashIcon,
  checkIcon,
  timesCircleIcon,
  angleIcon,
  ellipsisVerticalIcon
);

@NgModule({
  declarations: [
    DashboardComponent,
    VideoComponent,
    DisplayCamComponent,
    PlaybackComponent,
    MapComponent,
     PlayvideoComponent,
    DieukhoanComponent,
    CircleProgressComponent,
     QrCodeComponent,
    PresetsComponent,
     DieukhoanComponent,
    MapComponent,
      ],
  imports: [
    CommonModule,
    UtilitiesModule,
    SharedModule,
    DashboardRouting,
    FormsModule,
    GridsterModule,
    // ModalModule,
    // NgFloatingActionMenuModule,
    ClarityModule,
    // ClrDialogModule,
    ReactiveFormsModule,
    ClrFormsModule,
    // NgMultiSelectDropDownModule.forRoot(),
    ImageCropperModule,
    // NgSelect2Module
  ],
  exports: [
    DieukhoanComponent,
    CircleProgressComponent,
  ],
  providers: [
    // { provide: LOCALE_ID, useValue: 'fr' },
    { provide: LOCALE_ID, useValue: 'vi' },
  ],
  // providers: [
  // ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DashboardModule { }
