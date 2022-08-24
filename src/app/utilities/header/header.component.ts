import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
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
  //  @ViewChild('div') button: ElementRef;
  attShape: any;
  attTitle: any;
  private subscription: Subscription;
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
    this.subscription = this.ser.subscribe('onToggleResize', d => {
      //   console.log(d);
      if (!d) {
        this.ontoggleResize();
      }
    })

  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.attShape = document.getElementsByClassName('btn')[0].children;
      this.attTitle = document.getElementsByClassName('btn')[0]
    }, 300);
    // console.log(this.attTitle);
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
    // console.log(this.attTitle)
    if (this.attShape[0].getAttribute('shape') === 'resize') {
      this.attShape[0].setAttribute('shape', 'shrink')
      this.attTitle.setAttribute('title', 'Thu nhỏ')
    }
    else {
      this.attShape[0].setAttribute('shape', 'resize')
      this.attTitle.setAttribute('title', 'Phóng lớn')
    }
    this.ser.transferData('onResize', 'true');
  }
  ontoggleResize() {
    if (this.attShape[0].getAttribute('shape') === 'resize') {
      this.attShape[0].setAttribute('shape', 'shrink')
      this.attTitle.setAttribute('title', 'Thu nhỏ')
    }
    this.ser.transferData('onResize', 'true');
  }
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

}
