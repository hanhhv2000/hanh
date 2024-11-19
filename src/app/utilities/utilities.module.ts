import { CUSTOM_ELEMENTS_SCHEMA, LOCALE_ID, NgModule } from '@angular/core';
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
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SidebarNavComponent } from './sidebar-nav/sidebar-nav.component';
import { LayoutComponent } from './modal/layout/layout.component';
import { ClrDialogModule } from 'clr-dialog';
import { disableNode } from './disablenode.component';
import "@cds/core/icon/register.js"
// import "@clr/icons";
import "@cds/core/time/register.js";
import "@cds/core/date/register.js";
// import "@clr/core/date/register.js";
// import "@clr/core/time/register.js";

import {
  ClarityIcons, homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, replayOneIcon,
  userIcon, boltIcon, sadFaceIcon, bugIcon, shieldIcon, certificateIcon, folderIcon, starIcon, angleIcon,
  mapIcon, lineChartIcon, dashboardIcon, fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, applicationIcon,
  plusIcon, recycleIcon, vmwAppIcon, playIcon, storageIcon, warningStandardIcon, noteIcon, trashIcon, nodeIcon,
  cogIcon, gridViewIcon, objectsIcon, wrenchIcon, atomIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon,
  angleDoubleIcon, resizeIcon, shrinkIcon, videoGalleryIcon, imageGalleryIcon, networkGlobeIcon, shieldCheckIcon, shieldXIcon, folderOpenIcon, tabletIcon
} from '@cds/core/icon';
import '@cds/core/alert/register.js';
import '@cds/core/modal/register';
import '@cds/core/button/register';
import { SidebarCamComponent } from './sidebar-cam/sidebar-cam.component';
import { ConfirmModalComponent } from './confirm-modal/confirm-modal.component';
import { PresetComponent } from './modal/preset/preset.component';
import { CameraTreeListComponent } from './camera-tree-list/camera-tree-list.component';
import { ChildpresetComponent } from './modal/childpreset/childpreset.component';
import { SequenceComponent } from './modal/sequence/sequence.component';
import { ChildsequenceComponent } from './modal/childsequence/childsequence.component';
import { ListpresetComponent } from './modal/listpreset/listpreset.component';
import { ChildlistpresetComponent } from './modal/childlistpreset/childlistpreset.component';
import { XacnhanComponent } from './modal/xacnhan/xacnhan.component';
import { SequenceAppComponent } from './modal/sequence-app/sequence-app.component';
import { SequenceAppChildComponent } from './modal/sequence-app-child/sequence-app-child.component';
import { IvmsplayerVideoJSComponent } from './ivmsplayer_videojs/ivmsplayer_videojs.component';
import { SidebarplaybackComponent } from './playback/sidebarplayback/sidebarplayback.component';
import { PlaybackTimelineComponent } from './playback-timeline/playback-timeline.component';
// import { DashboardModule } from '../pages/dashboard/dashboard.module';
import { GridsterModule } from 'angular-gridster2';
import { CameraActiveComponent } from './modal/camera-active/camera-active.component';
import { SubviewComponent } from './subview/subview.component';
import { LuongComponent } from './modal/luong/luong.component';
import { ChitietComponent } from './modal/luong/chitiet/chitiet.component';
import { ListfilevideoComponent } from './modal/listfilevideo/listfilevideo.component';
import { SidebarPresetComponent } from './sidebar-preset/sidebar-preset.component';
import { PresetAppComponent } from './modal/preset-app/preset-app.component';
import { LinkTamxaComponent } from './link-tamxa/link-tamxa.component';
// import { disableNode } from 'app/services/disablenode.component';
// import { LuongComponent } from '../utilities/modal/luong/luong.component';
// import { ClrIconModule } from '@clr/angular';

// import { BrowserModule } from '@angular/platform-browser';


ClarityIcons.addIcons(homeIcon, angleIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, userIcon, boltIcon, replayOneIcon,
  fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, plusIcon, vmwAppIcon, playIcon, storageIcon, starIcon,
  sadFaceIcon, shieldIcon, certificateIcon, bugIcon, folderIcon, mapIcon, warningStandardIcon, noteIcon, trashIcon,
  lineChartIcon, cogIcon, gridViewIcon, objectsIcon, wrenchIcon, recycleIcon, atomIcon, resizeIcon, shrinkIcon, applicationIcon,
  dashboardIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon, folderOpenIcon, nodeIcon,
  angleDoubleIcon, videoGalleryIcon, imageGalleryIcon, networkGlobeIcon, shieldCheckIcon, shieldXIcon, tabletIcon);
@NgModule({
  declarations: [
    IvmsplayerComponent, HeaderComponent, FooterComponent, SidebarComponent, SidebarCamComponent,
    ConfirmComponent, SidebarNavComponent, ConfirmModalComponent, LayoutComponent, PresetComponent,
    CameraTreeListComponent, ChildpresetComponent, SequenceComponent, ChildsequenceComponent, ListpresetComponent, disableNode,
    ChildlistpresetComponent, XacnhanComponent, SequenceAppComponent, SequenceAppChildComponent, IvmsplayerVideoJSComponent,
    SidebarplaybackComponent, PlaybackTimelineComponent, CameraActiveComponent, SubviewComponent, LuongComponent, ChitietComponent, ListfilevideoComponent, SidebarPresetComponent, PresetAppComponent, LinkTamxaComponent],

  imports: [
    CommonModule, FlexLayoutModule, RouterModule, ClarityModule, ModalModule, FormsModule, ClrDialogModule
    , ReactiveFormsModule, GridsterModule
    //  CoreModule
  ],
  exports: [
    SubviewComponent, IvmsplayerComponent, HeaderComponent, FooterComponent, SidebarComponent, ConfirmComponent, SidebarNavComponent,
    ConfirmModalComponent, LayoutComponent, PresetComponent, ChildpresetComponent, SequenceComponent, CameraTreeListComponent,
    ChildsequenceComponent, SequenceAppComponent, SequenceAppChildComponent, IvmsplayerVideoJSComponent, PlaybackTimelineComponent
  ],
  providers: [],
  // providers: [{ provide: LOCALE_ID, useValue: 'en-GB' }],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  // entryComponents: [SequenceComponent]
})
export class UtilitiesModule { }  
