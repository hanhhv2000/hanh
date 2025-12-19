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
import { CapnhatDonviComponent } from './quantri/donvi/capnhat-donvi/capnhat-donvi.component';
// import { ClrDialogModule } from 'clr-dialog';
import { VaitroQuyenComponent } from './quantri/vaitro/vaitro-quyen/vaitro-quyen.component';
import { QuyenComponent } from './quantri/vaitro/quyen/quyen.component';
import { CapnhatQuyenComponent } from './quantri/vaitro/quyen/capnhat-quyen/capnhat-quyen.component';
import { CapnhatVaitroComponent } from './quantri/vaitro/capnhat-vaitro/capnhat-vaitro.component';
import { ChonquyenComponent } from './quantri/vaitro/chonquyen/chonquyen.component';
import { UserComponent } from './quantri/user/user.component';
import { VaitroUserComponent } from './quantri/user/vaitro-user/vaitro-user.component';
import { CapnhatVaitroUserComponent } from './quantri/user/capnhat-vaitro-user/capnhat-vaitro-user.component';
import { ChonVaitroComponent } from './quantri/user/chon-vaitro/chon-vaitro.component';
import { ServerComponent } from './quantri/server/server.component';
import { CapnhatServerComponent } from './quantri/server/capnhat-server/capnhat-server.component';
import { RtspComponent } from './quantri/camera2/rtsp/rtsp.component';
import { ChangePasswordComponent } from './quantri/change-password/change-password.component';
import { LogchitietComponent } from './quantri/log/logchitiet/logchitiet.component';
import { ObjectTypeSidebarComponent } from './quantri/object-type/components/object-type-sidebar/object-type-sidebar.component';
import { ObjectTypeComponent } from './quantri/object-type/object-type.component';
// import localeFr from '@angular/common/locales/fr';
// import localEn from '@angular/common/locales/en';
import localVi from '@angular/common/locales/vi';
import { CutPicturesComponent } from './cut-pictures/cut-pictures.component';
import { MapComponent } from './dialogs/map/map.component';
import { BandoComponent } from './bando/bando.component';
import { PlayvideoComponent } from './playvideo/playvideo.component';
import { DieukhoanComponent } from './dialogs/dieukhoan/dieukhoan.component';
import { CircleProgressComponent } from './circle-progress/circle-progress.component';
import { ImageCropperModule } from 'ngx-image-cropper';
import { VaitroComponent } from './quantri/vaitro/vaitro.component';
import { DialogXoaTuyenduongComponent } from './quantri/tuyen-duong/dialog/dialog-xoa-tuyenduong/dialog-xoa-tuyenduong.component';
import { TuyenduongComponent } from './quantri/tuyen-duong/tuyenduong/tuyenduong.component';
import { ImportObjectTypeComponent } from './quantri/object-type/import-object-type/import-object-type.component';
import { NhomCameraComponent } from './quantri/nhom-camera/nhom-camera.component';
import { ImportTuyenduongComponent } from './quantri/tuyen-duong/tuyenduong/import-tuyenduong/import-tuyenduong/import-tuyenduong.component';
import { ObjectTypeFormComponent } from './quantri/object-type/components/object-type-form/object-type-form.component';
// import { BlacklistFaceImportComponent } from './profile-manage/blacklist-face-import/blacklist-face-import.component';
// import { ImageImportTabComponent } from './profile-manage/blacklist-face-import/image-import-tab/image-import-tab.component';
// import { NgSelect2Module } from 'ng-select2';
import { QrCodeComponent } from './dialogs/qr-code/qr-code.component';
import { PresetsComponent } from './presets/presets.component';
import { ObjectTypeDataListComponent } from './quantri/object-type/components/object-type-data-list/object-type-data-list.component';
import { ObjectTypeConfirmRemoveComponent } from './quantri/object-type/components/object-type-confirm-remove/object-type-confirm-remove.component';
import { ChoncameraComponent } from './quantri/nhom-camera/choncamera/choncamera.component';
import { CapnhatNhomComponent } from './quantri/nhom-camera/capnhat-nhom/capnhat-nhom.component';
import { LogComponent } from './quantri/log/log.component';
import { DonviComponent } from './quantri/donvi/donvi.component';
import { WsComponent } from './quantri/camera2/ws/ws.component';
import { TimerComponent } from './quantri/camera2/timer/timer.component';
import { RtmpComponent } from './quantri/camera2/rtmp/rtmp.component';
import { HlsComponent } from './quantri/camera2/hls/hls.component';
import { ChitietTuyenduongComponent } from './quantri/tuyen-duong/tuyenduong/chitiet-tuyenduong/chitiet-tuyenduong/chitiet-tuyenduong.component';
import { Capnhatcamera2Component } from './quantri/camera2/capnhatcamera2/capnhatcamera2.component';
import { Camera2Component } from './quantri/camera2/camera2.component';
import { CapnhatCameraComponent } from './quantri/camera/capnhat-camera/capnhat-camera.component';
import { FileComponent } from './quantri/camera2/file/file.component';
import { ChonComponent } from './quantri/camera/chon/chon.component';
import { CammeraChinhComponent } from './quantri/camera/cammera-chinh/cammera-chinh.component';
import { CameraComponent } from './quantri/camera/camera.component';
import { AdministrationUnitSidebarActionsComponent } from './quantri/administration-unit/components/administration-unit-sidebar/administration-unit-sidebar-actions/administration-unit-sidebar-actions.component';
import { ProfileDataFormComponent } from './profile-manage/components/profile-manage-data/profile-data-form/profile-data-form.component';
import { DeleteFaceProfileDetailComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-body/delete-face-profile-detail/delete-face-profile-detail.component';
import { EditFaceProfileDetailComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-body/edit-face-profile-detail/edit-face-profile-detail.component';
import { ProfileManageComponent } from './profile-manage/profile-manage.component';
import { ViewFaceProfileDetailComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-body/view-face-profile-detail/view-face-profile-detail.component';
import { AddNewProfileBtnComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-header/add-new-profile-btn/add-new-profile-btn.component';
import { DeleteProfileBtnComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-header/delete-profile-btn/delete-profile-btn.component';
import { ImportProfileBtnComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-header/import-profile-btn/import-profile-btn.component';
import { administrationUnit } from 'app/services/mock-data/admin/administrationUnit';
import { AdministrationUnitComponent } from './quantri/administration-unit/administration-unit.component';
import { ProfileManageSidebarComponent } from './profile-manage/components/profile-manage-sidebar/profile-manage-sidebar.component';
import { ProfileManageDataHeaderComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-header/profile-manage-data-header.component';
import { ProfileManageDataBodyComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-body/profile-manage-data-body.component';
import { AdministrationUnitFormComponent } from './quantri/administration-unit/components/administration-unit-form/administration-unit-form.component';
import { AdministrationUnitSidebarComponent } from './quantri/administration-unit/components/administration-unit-sidebar/administration-unit-sidebar.component';
import { ImageImportTabComponent } from './profile-manage/blacklist-face-import/image-import-tab/image-import-tab.component';
import { BlacklistFaceImportComponent } from './profile-manage/blacklist-face-import/blacklist-face-import.component';
import { ExportProfileBtnComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-header/export-profile-btn/export-profile-btn.component';
import { ProfileManageDataComponent } from './profile-manage/components/profile-manage-data/profile-manage-data.component';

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
    CapnhatVaitroComponent,
    ChonquyenComponent,
    CutPicturesComponent,
    ChonVaitroComponent,
    MapComponent,
    BandoComponent,
    PlayvideoComponent,
    DieukhoanComponent,
    CircleProgressComponent,
    CapnhatQuyenComponent,
    VaitroQuyenComponent,
    QuyenComponent,
    QrCodeComponent,
    PresetsComponent,
    VaitroComponent,
    VaitroUserComponent,
    UserComponent,
    CapnhatVaitroUserComponent,
    CapnhatDonviComponent,
    ServerComponent,
    CapnhatServerComponent,
    DialogXoaTuyenduongComponent,
    ObjectTypeSidebarComponent,
    RtspComponent,
    ChangePasswordComponent,
    LogchitietComponent,
    TuyenduongComponent,
    ImportObjectTypeComponent,
    ObjectTypeComponent,
    NhomCameraComponent,
    ImportTuyenduongComponent,
    ObjectTypeFormComponent,
    ObjectTypeDataListComponent,
    ObjectTypeConfirmRemoveComponent,
    ChoncameraComponent,
    CapnhatNhomComponent,
    LogComponent,
    DonviComponent,
    WsComponent,
    TimerComponent,
    RtmpComponent,
    HlsComponent,
    ChitietTuyenduongComponent,
    Capnhatcamera2Component,
    Camera2Component,
    CapnhatCameraComponent,
    FileComponent,
    ChonComponent,
    CammeraChinhComponent,
    CameraComponent,
    AdministrationUnitSidebarActionsComponent,
    ProfileDataFormComponent,
    DeleteFaceProfileDetailComponent,
    EditFaceProfileDetailComponent,
    ProfileManageComponent,
    ViewFaceProfileDetailComponent,
    AddNewProfileBtnComponent,
    DeleteFaceProfileDetailComponent,
    DeleteProfileBtnComponent,
    ImportProfileBtnComponent,
    AdministrationUnitComponent,
    ProfileManageSidebarComponent,
    ProfileManageDataHeaderComponent,
    ProfileManageDataBodyComponent,
    AdministrationUnitComponent,
    AdministrationUnitFormComponent,
    AdministrationUnitSidebarComponent,
    DieukhoanComponent,
    MapComponent,
    BandoComponent,
    ImageImportTabComponent,
    BlacklistFaceImportComponent,
    ExportProfileBtnComponent,
    ProfileManageDataComponent,
    ChoncameraComponent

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
    CapnhatVaitroComponent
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
