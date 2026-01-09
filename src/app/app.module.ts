import { APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ClarityModule } from '@clr/angular';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { SharedModule } from './shared/shared.module';
import { GridsterModule } from 'angular-gridster2';
import { FormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
import { AppRoutingModule } from './app-routing.module';
import { UtilitiesModule } from './utilities/utilities.module';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './home/home.component';
import { RouterModule } from '@angular/router';
import { AppConfigService } from './services/app-config.service';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// const config: ExtraOptions = {
//   useHash: false,
//   initialNavigation: 'enabledBlocking'
// };
@NgModule({
    declarations: [AppComponent, LoginComponent, HomeComponent],
    imports: [BrowserModule, BrowserAnimationsModule, ClarityModule, SharedModule, GridsterModule, AppRoutingModule,
        FormsModule, UtilitiesModule, HttpClientModule,
        ToastrModule.forRoot({
            timeOut: 3000,
            positionClass: 'toast-top-right',
            preventDuplicates: true,
        }),
        // RouterModule.forRoot(routes, config)
    ],
    exports:[RouterModule],
    bootstrap: [AppComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: (appConfigService: AppConfigService) => () =>
        appConfigService.load(),
      deps: [AppConfigService, HttpClient],
      multi: true,
    },
    Title,
  ],
})
export class AppModule { }