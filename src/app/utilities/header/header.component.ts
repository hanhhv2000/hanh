import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ShareDataService } from 'src/app/pages/share-data.service';

import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
//declare var loadSFdata: Function;
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  username: string;
  @ViewChild('div') button: ElementRef;
  attShape: any;
  constructor(
    private router: Router,
    private api: ApiService,
    private auth: AuthService,
    private ser: ShareDataService
  ) { }

  ngOnInit() {
    this.username = this.auth.userInfo.userId;
    //console.log(this.attShape)
    //let ele =el.


  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.attShape = document.getElementsByClassName('btn')[0].children;
    }, 200);

  }

  public async logMeOut() {
    console.log('Logout clicked');
    try {
      await this.api.logout(this.username, this.auth.userInfo.token);
    } catch (err) {
      console.log(JSON.stringify(err));
    } finally {
      this.auth.clearCache();
      this.router.navigate(['login']);
    }
  }
  onResize(): void {
    if (this.attShape[0].getAttribute('shape') === 'resize')
      this.attShape[0].setAttribute('shape', 'shrink')
    else
      this.attShape[0].setAttribute('shape', 'resize')
    this.ser.transferData('onResize', 'true');

  }


}
