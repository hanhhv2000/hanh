import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RouteGuardService } from "src/app/services/route-guard.service";
import { DashboardComponent } from "./dashboard.component";
import { DisplayCamComponent } from "./display-cam/display-cam.component";
import { VideoComponent } from "./video/video.component";


const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    data: { "link": "/dashboard" },
    children: [
      {
        canActivate: [RouteGuardService],
        path: 'video',
        data: { "link": "/dashboard/video" },
        component: VideoComponent,
      },
      {
        canActivate: [RouteGuardService],
        path: 'display-cam',
        data: { "link": "/dashboard/display-cam" },
        component: DisplayCamComponent,
      }
    ]
  }
];


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class DashboardRouting { }