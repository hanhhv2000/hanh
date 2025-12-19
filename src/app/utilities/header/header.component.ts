import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
// import { ClrDialogService } from 'clr-dialog';
import { Subscription } from 'rxjs';
import { DieukhoanComponent } from 'src/app/pages/dashboard/dialogs/dieukhoan/dieukhoan.component';
import { ShareDataService } from 'src/app/pages/share-data.service';

import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from '../modal/xacnhan/xacnhan.component';
import { GeneralService } from 'app/services/general.service';
import { forEach } from 'lodash';
//declare var loadSFdata: Function;
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  @ViewChildren('resizeBtn', { read: ElementRef }) resizeBtnChildren!: QueryList<ElementRef>;
  username: string;
  //  @ViewChild('div') button: ElementRef;
  attShape: any;
  attTitle: any;
  titleOption: string = " Chức năng ";
  Open: boolean = false;
  clrCloseMenuOnItemClick: boolean = false;
  resizeBtn_;
  resizeBtn_Groups;
  btnsize;
  titleBtn: string = ' Phóng lớn ';
  private subscription: Subscription;
  constructor(
    
    private router: Router,
    private api: ApiService,
    private auth: AuthService,
    private ser: ShareDataService,
    public general: GeneralService
  ) { }

  ngOnInit() {
    this.username = this.auth.userInfo.username;
    this.subscription = this.ser.subscribe('onToggleResize', d => {
      if (!d) {
        this.ontoggleResize();
      }
    })
    this.clrCloseMenuOnItemClick = true;

  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.attShape = document.getElementsByClassName('nav-icon-text')[0].children;
      // this.attTitle = document.getElementsByClassName('nav-icon-text')[0];
      this.attShape[0].setAttribute('shape', 'video-camera');
      this.titleOption = " Trực tiếp ";
    }, 400);
    this.resizeBtn_ = this.resizeBtnChildren.first.nativeElement;
    this.resizeBtn_Groups = this.resizeBtn_.getElementsByTagName('clr-dropdown')[0];
    console.log('group', this.resizeBtn_Groups)
    this.resizeBtn_Groups.addEventListener('click', this.onClickOpen.bind(this));
    
  }
  onClickOpen(e) {
    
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
    console.log('resized', this.attShape[0].getAttribute('shape'));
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
      this.subscription.unsubscribe();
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
    // this.openDialogDieuKhoan(DieukhoanComponent, tam);
  }
  // openDialogDieuKhoan(t: any, s: any) {
  //   const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
  //   dialogRef.afterClosed().subscribe(result => {
  //     const tam = result.data;
  //     console.log('tam', tam);
  //     if (tam) {
  //       //User đồng ý hủy bỏ agreement
  //       //Mở dialog xác nhận confirm thêm lần nữa
  //       this.openDialogXacNhan(XacnhanComponent, { isRevertAgreement: true })
  //     }
  //   });
  // }
  // openDialogXacNhan(t: any, s: any) {
  //   const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
  //   dialogRef.afterClosed().subscribe(result => {
  //     const tam = result.data;
  //     console.log('tam', tam);
  //     if (tam) {
  //       this.updateUserInfo();
  //       this.logMeOut();
  //     }
  //   });
  // }

  async updateUserInfo() {
    let res: any;
    let user: string = this.auth.userInfo.userId;
    let ten: string = this.auth.userInfo.name;
    let sodt: string = this.auth.userInfo.phoneNumber;
    let email: string = this.auth.userInfo.email;
    let donvi: string = this.auth.userInfo.orgId;
    let vaitro: any = [];//= this.auth.userRoles;
    let ngaysinh: string = this.auth.userInfo.birthday;
    let tinhtrang: string = this.auth.userInfo.status;
    let userData: string = JSON.stringify({ 'acceptCutomer': false });
    vaitro = [...new Set(this.auth.userRoles.map((c: any) => c.roleId).flat())];
    console.log(user, ten, sodt, email, donvi, vaitro, ngaysinh, userData, tinhtrang);

    try {
      res = await this.api.createOrUpdateUser(user, ten, sodt, email, donvi, vaitro, ngaysinh, userData, tinhtrang);
      console.log('Cập nhật bỏ điều khoản thành công')
    }
    catch (er) {
      console.log('Cập nhật bỏ điều khoản thất bại')
    }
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
