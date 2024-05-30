import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouteGuardService } from 'src/app/services/route-guard.service';
import { DashboardComponent } from './dashboard.component';
import { DisplayCamComponent } from './display-cam/display-cam.component';
import { DonviComponent } from './quantri/donvi/donvi.component';
import { PlaybackComponent } from './playback/playback.component';
import { VaitroComponent } from './quantri/vaitro/vaitro.component';
import { UserComponent } from './quantri/user/user.component';
import { ChangePasswordComponent } from './quantri/change-password/change-password.component';
import { CameraComponent } from './quantri/camera/camera.component';
import { NhomCameraComponent } from './quantri/nhom-camera/nhom-camera.component';
import { ServerComponent } from './quantri/server/server.component';
import { CutPicturesComponent } from './cut-pictures/cut-pictures.component';
import { LogComponent } from './quantri/log/log.component';
import { TestComponent } from './quantri/test/test.component';
import { BandoComponent } from './bando/bando.component';
import { PlayvideoComponent } from './playvideo/playvideo.component';
import { CircleProgressComponent } from './circle-progress/circle-progress.component';
import { ProfileManageComponent } from './profile-manage/profile-manage.component';
import { BlacklistFaceImportComponent } from 'app/pages/dashboard/profile-manage/blacklist-face-import/blacklist-face-import.component';
import { AdministrationUnitComponent } from 'app/pages/dashboard/quantri/administration-unit/administration-unit.component';
import { ObjectTypeComponent } from 'app/pages/dashboard/quantri/object-type/object-type.component';
import { ImportObjectTypeComponent } from 'app/pages/dashboard/quantri/object-type/import-object-type/import-object-type.component';
import { TuyenduongComponent } from './quantri/tuyen-duong/tuyenduong/tuyenduong.component';
import { ProfileManageDataBodyComponent } from './profile-manage/components/profile-manage-data/profile-manage-data-body/profile-manage-data-body.component';


const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    data: { link: '/dashboard' },
    children: [
      {
        canActivate: [RouteGuardService],
        path: 'display-cam',
        data: { link: '/dashboard/display-cam' },
        component: DisplayCamComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'playback',
        data: { link: '/dashboard/playback' },
        component: PlaybackComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/donvi',
        data: { link: '/dashboard/quantri/donvi' },
        component: DonviComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/vaitro',
        data: { link: '/dashboard/quantri/vaitro' },
        component: VaitroComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/user',
        data: { link: '/dashboard/quantri/user' },
        component: UserComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/change-password',
        data: { link: '/dashboard/quantri/change-password' },
        component: ChangePasswordComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/camera',
        data: { link: '/dashboard/quantri/camera' },
        component: CameraComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/nhom-camera',
        data: { link: '/dashboard/quantri/nhom-camera' },
        component: NhomCameraComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/server',
        data: { link: '/dashboard/quantri/server' },
        component: ServerComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/log',
        data: { link: '/dashboard/quantri/log' },
        component: LogComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/test',
        data: { link: '/dashboard/quantri/test' },
        component: TestComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'cut-pictures',
        data: { link: '/dashboard/cut-pictures' },
        component: CutPicturesComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'bando',
        data: { link: '/dashboard/bando' },
        component: BandoComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'playvideo',
        data: { link: '/dashboard/playvideo' },
        component: PlayvideoComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'bieudo',
        data: { link: '/dashboard/bieudo' },
        component: CircleProgressComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'black-list-face',
        data: { link: '/dashboard/black-list-face' },
        component: ProfileManageDataBodyComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'black-list-face-import',
        data: { link: '/dashboard/black-list-face-import' },
        component: BlacklistFaceImportComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/administration-unit',
        data: { link: '/dashboard/quantri/administration-unit' },
        component: AdministrationUnitComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/object-type',
        data: { link: '/dashboard/quantri/object-type' },
        component: ObjectTypeComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/object-type-import',
        data: { link: '/dashboard/quantri/object-type-import' },
        component: ImportObjectTypeComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'quantri/tuyen-duong',
        data: { link: '/dashboard/quantri/tuyen-duong' },
        component: TuyenduongComponent,
      },

      {
        canActivate: [RouteGuardService],
        path: 'quantri/log',
        data: { link: '/dashboard/quantri/log' },
        component: LogComponent,
      },

    ],
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRouting {}
