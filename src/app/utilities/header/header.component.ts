import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ClrDialogService } from 'clr-dialog';
import { Subscription } from 'rxjs';
import { DieukhoanComponent } from 'src/app/pages/dashboard/dialogs/dieukhoan/dieukhoan.component';
import { ShareDataService } from 'src/app/pages/share-data.service';

import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from '../modal/xacnhan/xacnhan.component';
import { GeneralService } from 'app/services/general.service';
import { LinkTamxaComponent } from '../link-tamxa/link-tamxa.component';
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
    private _clrDialogService: ClrDialogService,
    private router: Router,
    private api: ApiService,
    private auth: AuthService,
    private ser: ShareDataService,
    public general: GeneralService
  ) { }

  ngOnInit() {
    this.username = this.auth.userInfo.userId;
    this.subscription = this.ser.subscribe('onToggleResize', d => {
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
    this.openDialogDieuKhoan(DieukhoanComponent, tam);
  }
  openDialogDieuKhoan(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
      console.log('tam', tam);
      if (tam) {
        //User đồng ý hủy bỏ agreement
        //Mở dialog xác nhận confirm thêm lần nữa
        this.openDialogXacNhan(XacnhanComponent, { isRevertAgreement: true })
      }
    });
  }
  openDialogXacNhan(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
      console.log('tam', tam);
      if (tam) {
        this.updateUserInfo();
        this.logMeOut();
      }
    });
  }


  handleTamXa(){
    // window.open('http://10.70.39.41:81');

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
      this.openDialogDieuKhoan(LinkTamxaComponent, tam);
  }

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
}
