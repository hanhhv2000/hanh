import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GeneralService } from 'src/app/services/general.service';
import { AppConfigService } from '../services/app-config.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  constructor(private authen: AuthService, private router: Router,
    private generalService: GeneralService, private globalConfig: AppConfigService) { }

  ngOnInit(): void {
    console.log('Home');

    if (this.globalConfig.isProd) {
      let checkIfThisIsPopup = false
      for (const [key, value] of Object.entries(this.globalConfig.isPersistentData?localStorage:sessionStorage)) {
        if (key.includes('popup')) {
          checkIfThisIsPopup = true; break;
        }
      }
      if (checkIfThisIsPopup)
        this.router.navigate(['/preset-popup']);
      else {
        if (this.authen.userInfo == null)
          this.router.navigate(['/login'])
        else {
          this.router.navigate(['/dashboard/display-cam']).then(res => {
            console.log("navigate video ok")
          });
          // this.router.navigate(['/dashboard/ffmpeg'])
        }
      }
    }
    else {
      if (this.authen.userInfo == null)
        this.router.navigate(['/login'])
      else {
        this.router.navigate(['/dashboard/display-cam']).then(res => {
          console.log("navigate video ok")
        });
        // this.router.navigate(['/dashboard/ffmpeg'])
      }
    }



  }



}