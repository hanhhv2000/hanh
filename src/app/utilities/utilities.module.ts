import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ClarityModule, ClrTreeViewModule  } from '@clr/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SidebarNavComponent } from './sidebar-nav/sidebar-nav.component';
import { SidebarCamComponent } from './sidebar-cam/sidebar-cam.component';
import { GridsterModule } from 'angular-gridster2';
import { SharedModule } from '../shared/shared.module';
import { CameraTreeListComponent } from './camera-tree-list/camera-tree-list.component';


import {
  ClarityIcons, homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, replayOneIcon, replayAllIcon,listIcon,
  userIcon, boltIcon, sadFaceIcon, bugIcon, shieldIcon, certificateIcon, folderIcon, starIcon, angleIcon,logoutIcon,minusIcon,
  mapIcon, lineChartIcon, dashboardIcon, fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, applicationIcon,syncIcon,searchIcon,
  plusIcon, recycleIcon, vmwAppIcon, playIcon, storageIcon, warningStandardIcon, noteIcon, trashIcon, nodeIcon,tapeDriveIcon,
  cogIcon, gridViewIcon, objectsIcon, wrenchIcon, atomIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon,
  angleDoubleIcon, resizeIcon, shrinkIcon, videoGalleryIcon, imageGalleryIcon, networkGlobeIcon, shieldCheckIcon, shieldXIcon, folderOpenIcon
  ,timesIcon, tabletIcon
} from '@cds/core/icon';
import { IvmsplayerVideoJSComponent } from './ivmsplayer_videojs/ivmsplayer_videojs.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { PresetComponent } from './modal/preset/preset.component';
import { PresetAppComponent } from './modal/preset-app/preset-app.component';
import { SequenceComponent } from './modal/sequence/sequence.component';
import { SequenceAppComponent } from './modal/sequence-app/sequence-app.component';
import { ListpresetComponent } from './modal/listpreset/listpreset.component';
import { ChildlistpresetComponent } from './modal/childlistpreset/childlistpreset.component';
import { SequenceAppChildComponent } from './modal/sequence-app-child/sequence-app-child.component';

// import { TreeboxComponent } from './modal/treebox/treebox.component';


ClarityIcons.addIcons(homeIcon, angleIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, userIcon, boltIcon, replayOneIcon,
  fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, plusIcon, vmwAppIcon, playIcon, storageIcon, starIcon,replayAllIcon,tapeDriveIcon,
  sadFaceIcon, shieldIcon, certificateIcon, bugIcon, folderIcon, mapIcon, warningStandardIcon, noteIcon, trashIcon,listIcon,minusIcon,
  lineChartIcon, cogIcon, gridViewIcon, objectsIcon, wrenchIcon, recycleIcon, atomIcon, resizeIcon, shrinkIcon, applicationIcon,syncIcon,
  dashboardIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon, folderOpenIcon, nodeIcon,logoutIcon,timesIcon,
  angleDoubleIcon, videoGalleryIcon, imageGalleryIcon, networkGlobeIcon, shieldCheckIcon, shieldXIcon, tabletIcon,searchIcon);
@NgModule({
  declarations: [
     HeaderComponent, SidebarComponent, SidebarCamComponent, SidebarNavComponent,CameraTreeListComponent, ChildlistpresetComponent,
     IvmsplayerVideoJSComponent,PresetComponent,PresetAppComponent,SequenceComponent,SequenceAppComponent,ListpresetComponent,SequenceAppChildComponent],

  imports: [
    CommonModule, RouterModule, ClarityModule, FormsModule
    , ReactiveFormsModule, GridsterModule,SharedModule,ClrTreeViewModule,DragDropModule
    
  ],
  exports: [
     HeaderComponent,  SidebarComponent, SidebarNavComponent,SidebarCamComponent,IvmsplayerVideoJSComponent,
     PresetComponent,PresetAppComponent,SequenceComponent,SequenceAppComponent,ChildlistpresetComponent,SequenceAppChildComponent
    
  ],
  providers: [],
  // providers: [{ provide: LOCALE_ID, useValue: 'en-GB' }],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  // entryComponents: [SequenceComponent]
})
export class UtilitiesModule { }  
