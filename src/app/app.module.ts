import { HttpClient, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { BrowserModule, Title } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ClarityModule } from '@clr/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { SharedModule } from './shared/shared.module';
import { UtilitiesModule } from './utilities/utilities.module';
import { ModalModule } from 'angular-custom-modal';
import { AppConfigService } from './services/app-config.service';
import { NgxVideoTimelineModule } from 'ngx-video-timeline';
import '@cds/core/icon/register.js';

// AFTER: import the ClarityIcons API and any icon shapes you need
import {
  cameraIcon, ClarityIcons, cloudIcon, homeIcon, imageIcon, infoStandardIcon, playIcon, successStandardIcon
} from '@cds/core/icon';

// AFTER: import the file that creates the cds-icon component
import '@cds/core/alert/register.js';
import '@cds/core/button/register.js';
import '@cds/core/modal/register.js';
import '@cds/core/radio/register.js';
import '@cds/core/select/register.js';
import '@cds/core/tag/register.js';
import { ToastrModule } from 'ngx-toastr';
import { AutofocusDirective } from './pages/autofocus.directive';
import { PresetPopupComponent } from './pages/preset-popup/preset-popup.component';
import { GridsterModule } from 'angular-gridster2';
import { HomeComponent } from './home/home.component';

// import { CameraActiveComponent } from './utilities/modal/camera-active/camera-active.component';
//import { CamidshowComponent } from './pages/camidshow/camidshow.component';
// import { PlaybackComponent } from './pages/playback/playback.component';
// import { SidebarplaybackComponent } from './pages/utilities/playback/sidebarplayback/sidebarplayback.component';

// add the icons to the @cds/core ClarityIcons API
ClarityIcons.addIcons(homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon
  , playIcon, cloudIcon);

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    AutofocusDirective,
    PresetPopupComponent,
    HomeComponent
    // CameraActiveComponent,
    // CamidshowComponent,
    // PlaybackComponent,
    // SidebarplaybackComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    UtilitiesModule,
    SharedModule,
    FormsModule,
    ClarityModule,
    HttpClientModule,
    GridsterModule,
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    ModalModule,
    NgxVideoTimelineModule,

  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: (appConfigService: AppConfigService) => () => appConfigService.load(),
      deps: [AppConfigService, HttpClient],
      multi: true,
    },
    Title,
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule { }
