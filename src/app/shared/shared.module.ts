import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { DieukhoankhachhangComponent } from './components/dieukhoankhachhang/dieukhoankhachhang.component';
import { ClarityModule, ClrFormsModule } from '@clr/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DieukhoanComponent } from './components/dieukhoan/dieukhoan.component';
import { XacnhanComponent } from './components/xacnhan/xacnhan.component';
import {
  ClarityIcons, homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, replayOneIcon, replayAllIcon,listIcon,
  userIcon, boltIcon, sadFaceIcon, bugIcon, shieldIcon, certificateIcon, folderIcon, starIcon, angleIcon,logoutIcon,minusIcon,
  mapIcon, lineChartIcon, dashboardIcon, fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, applicationIcon,timesIcon,
  plusIcon, recycleIcon, vmwAppIcon, playIcon, storageIcon, warningStandardIcon, noteIcon, trashIcon, nodeIcon,
  cogIcon, gridViewIcon, objectsIcon, wrenchIcon, atomIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon,
  angleDoubleIcon, resizeIcon, shrinkIcon, videoGalleryIcon, imageGalleryIcon, networkGlobeIcon, shieldCheckIcon, shieldXIcon, folderOpenIcon, tabletIcon
} from '@cds/core/icon';
import { UpdateModalComponent } from './components/update-modal/update-modal.component';
// import { UpdateModalComponent } from './components/update-modal/update-modal.component';

ClarityIcons.addIcons(homeIcon, angleIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, userIcon, boltIcon, replayOneIcon,
  fileIcon, rewindIcon, plusCircleIcon, videoCameraIcon, plusIcon, vmwAppIcon, playIcon, storageIcon, starIcon,replayAllIcon, timesIcon,
  sadFaceIcon, shieldIcon, certificateIcon, bugIcon, folderIcon, mapIcon, warningStandardIcon, noteIcon, trashIcon,listIcon,minusIcon,
  lineChartIcon, cogIcon, gridViewIcon, objectsIcon, wrenchIcon, recycleIcon, atomIcon, resizeIcon, shrinkIcon, applicationIcon,
  dashboardIcon, inboxIcon, timesCircleIcon, pauseIcon, shuffleIcon, stopIcon, stepForwardIcon, folderOpenIcon, nodeIcon,logoutIcon,
  angleDoubleIcon, videoGalleryIcon, imageGalleryIcon, networkGlobeIcon, shieldCheckIcon, shieldXIcon, tabletIcon);
@NgModule({
  declarations: [
    SpinnerComponent,
    DieukhoankhachhangComponent,
    DieukhoanComponent,
    XacnhanComponent,
    UpdateModalComponent
  ],
  imports: [
    CommonModule,
    ClarityModule,
    ReactiveFormsModule,
    ClrFormsModule,
    FormsModule,
    ],
  exports: [
    SpinnerComponent,
    DieukhoankhachhangComponent,
    DieukhoanComponent,
    XacnhanComponent,
    UpdateModalComponent,
  
  ],
})
export class SharedModule { }
