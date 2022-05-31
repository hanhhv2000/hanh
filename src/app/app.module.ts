import { BrowserModule, Title } from '@angular/platform-browser';
import { APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FlexLayoutModule } from '@angular/flex-layout';
import { LoginComponent } from './pages/login/login.component';
import { UtilitiesModule } from './utilities/utilities.module';
import { FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { SpinnerComponent } from './shared/components/spinner/spinner.component';
import { SpinnerpageComponent } from './pages/dashboard/spinnerpage/spinnerpage.component';
// import { SidebarComponent } from './utilities/sidebar/sidebar.component';
// import { HeaderComponent } from './utilities/header/header.component';
import { AppConfigService } from './services/app-config.service';
import { ModalModule } from 'angular-custom-modal';

// import { ClarityIcons } from '@cds/core/icon';
//import '@clr/icons';


// AFTER: import the ClarityIcons API and any icon shapes you need
import {
  ClarityIcons,
  homeIcon,
  successStandardIcon,
  infoStandardIcon,
  imageIcon,
  cameraIcon,
  playIcon,
  cloudIcon
} from '@cds/core/icon';

// AFTER: import the file that creates the cds-icon component
import '@cds/core/icon/register.js';
import '@cds/core/radio/register.js';
import '@clr/icons';
import '@cds/core/select/register.js';
import { ToastrModule } from 'ngx-toastr';
import "@cds/core/alert/register.js";
import "@cds/core/button/register.js";
import "@cds/core/modal/register.js";
import "@cds/core/tag/register.js";
//import { LayoutComponent } from './modal/layout/layout.component';
//import { AutofocusDirectiveDirective } from './autofocus-directive.directive';
import { AutofocusDirective } from './pages/autofocus.directive';
//import { FormsModule } from '@angular/forms';
//import { SidebarNavComponent } from './pages/utilities/sidebar-nav/sidebar-nav.component';

//import { SidebarComponent } from './utilities/sidebar/sidebar.component';


// add the icons to the @cds/core ClarityIcons API
ClarityIcons.addIcons(homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon, playIcon, cloudIcon);

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SpinnerpageComponent,
    SpinnerComponent,
    //LayoutComponent,
    //  AutofocusDirectiveDirective,
    AutofocusDirective
    // SidebarComponent,
    // HeaderComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    UtilitiesModule,
    FormsModule,
    ClarityModule,
    HttpClientModule,
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,

    }),
    ModalModule
    //SidebarComponent
    //ClrFormsNextModule
    //ClarityIcons
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: (appConfigService: AppConfigService) => () => appConfigService.load(),
      deps: [AppConfigService, HttpClient],
      multi: true
    },
    Title,
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule { }
