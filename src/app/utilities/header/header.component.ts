import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { XacnhanComponent } from '../../shared/components/xacnhan/xacnhan.component';
import { DieukhoanComponent } from '../../shared/components/dieukhoan/dieukhoan.component';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { ShareDataService } from '../../services/share-data.service';
import { GeneralService } from '../../services/general.service';
// import { ShareDataService } from 'src/app/pages/share-data.service';
// import { ApiService } from 'src/app/services/api.service';
// import { AuthService } from 'src/app/services/auth.service';
// // import { XacnhanComponent } from '../modal/xacnhan/xacnhan.component';
// import { GeneralService } from 'app/services/general.service';
// // import { DieukhoankhachhangComponent } from 'app/shared/components/dieukhoankhachhang/dieukhoankhachhang.component';
// import { DieukhoanComponent } from 'app/shared/components/dieukhoan/dieukhoan.component';
// import { XacnhanComponent } from 'app/shared/components/xacnhan/xacnhan.component';
// import { forEach } from 'lodash';
//declare var loadSFdata: Function;

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  @ViewChildren('resizeBtn', { read: ElementRef }) resizeBtnChildren!: QueryList<ElementRef>;
  @ViewChild('xacnhanApp') xacnhanApp!: XacnhanComponent;
  // @ViewChild('dkkh') dkkh!: DieukhoankhachhangComponent;
  @ViewChild('dkApp') dkApp!: DieukhoanComponent;
  // @ViewChild(DieukhoanComponent)dieukhoan!: DieukhoanComponent;
  // @ViewChild(DieukhoankhachhangComponent)dieukhoan!: DieukhoankhachhangComponent;
  username: string ='';
  attShape: any;
  attTitle: any;
  titleOption: string = " Chức năng ";
  Open: boolean = false;
  clrCloseMenuOnItemClick: boolean = false;
  resizeBtn_:any;
  resizeBtn_Groups:any;
  btnsize:any;
  titleBtn: string = ' Phóng lớn ';
  private subscription: Subscription[] =[];
  constructor(
    private router: Router,
    private api: ApiService,
    private auth: AuthService,
    private ser: ShareDataService,
    public general: GeneralService,
    // private dieuKhoanService: DieuKhoanService
  ) { }

  ngOnInit() {
    this.username = this.auth.userInfo?.username ||'';
    this.subscription.push(this.ser.subscribe('onToggleResize', d => {
      if (!d) {
        this.ontoggleResize();
      }
    }))
    this.clrCloseMenuOnItemClick = true;

  }
  
  onXacNhanHuy(e:any) {
    if (e) {
      const tam = { Name: e }
      this.xacnhanApp.open(tam);
    }
  }

  ngAfterViewInit() {
    const currentUrl = this.router.url;
    setTimeout(() => {
      this.attShape = document.getElementsByClassName('nav-icon-text')[0].children;
      if (currentUrl.includes('presets')) {
        this.attShape[0].setAttribute('shape', 'video-gallery');
        this.titleOption = " Preset ";
      } else if (currentUrl.includes('playback')) {
        this.attShape[0].setAttribute('shape', 'replay-all');
        this.titleOption = " Xem lại ";
      } else if (currentUrl.includes('display-cam')) {
        this.attShape[0].setAttribute('shape', 'video-camera');
        this.titleOption = " Trực tiếp ";
      }
    }, 400);
    this.resizeBtn_ = this.resizeBtnChildren.first.nativeElement;
    this.resizeBtn_Groups = this.resizeBtn_.getElementsByTagName('clr-dropdown')[0];
    this.resizeBtn_Groups.addEventListener('click', this.onClickOpen.bind(this));
  }
  onClickOpen(e:any) {
  }

  public async logMeOut() {
    const id = this.auth.userInfo?.userId ||'';
    try {
      const res = await this.api.logout_aicam(id);
      if (res.status == 'OK')
        this.ser.showSuccess('Logout thành công !');
    } catch (err) {
    } finally {
      this.auth.clearCache();
      this.router.navigate(['login']);
    }
  }
  onResize(): void {
      this.ser.transferData('onResize', 'true');
    if (this.attShape[0].getAttribute('shape') === 'shrink') {
      this.attShape[0].setAttribute('shape', 'resize');
      this.titleOption = " Phóng lớn ";
    }
    else {
      this.attShape[0].setAttribute('shape', 'shrink');
      this.titleOption = " Thu nhỏ ";
    }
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
        this.subscription.forEach(subscription => { subscription.unsubscribe() });
      }
  }
  onShowDieuKhoan() {
    let tua = 'Điều khoản khách hàng';
    const tamData: any = [];
    let tam = {
      title: tua,
      data: tamData,
      btn_title: 'Lưu',
      shape: 'check',
      shapeTitle: 'world',
      isReview: true
    }
    this.dkApp?.open(tam);

  }
  onDeleteConfirm(e:any) {
    // console.log(e);
  }

  
  play() {
    this.router.navigate(['/dashboard/display-cam']);
    this.attShape[0].setAttribute('shape', 'video-camera');
    this.titleOption = " Trực tiếp ";
  }
  playBack() {
    this.router.navigate(['/dashboard/playback']);
    this.attShape[0].setAttribute('shape', 'replay-all');
    this.titleOption = " Xem lại ";
  }
  onPreset() {
    this.router.navigate(['/dashboard/presets']);
    this.attShape[0].setAttribute('shape', 'video-gallery');
    this.titleOption = " Preset ";
  }

}
