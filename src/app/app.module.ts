import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FlexLayoutModule } from '@angular/flex-layout';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { UtilitiesModule } from './utilities/utilities.module';
import { FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
// import { ClarityIcons } from '@cds/core/icon';
import '@clr/icons';

// AFTER: import the ClarityIcons API and any icon shapes you need
import {
  ClarityIcons,
  homeIcon,
  successStandardIcon,
  infoStandardIcon,
  imageIcon,
  cameraIcon
} from '@cds/core/icon';

// AFTER: import the file that creates the cds-icon component
import '@cds/core/icon/register.js';
import '@cds/core/radio/register.js';

// add the icons to the @cds/core ClarityIcons API
ClarityIcons.addIcons(homeIcon, successStandardIcon, infoStandardIcon, imageIcon, cameraIcon);

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    UtilitiesModule,
    FormsModule,
    ClarityModule,
    //ClarityIcons
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
