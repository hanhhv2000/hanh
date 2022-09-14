import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ChonVaitroComponent } from '../chon-vaitro/chon-vaitro.component';
import { registerLocaleData } from '@angular/common';
import { isDate } from 'moment';
// import localeFr from '@angular/common/locales/fr';
// import localEn from '@angular/common/locales/en';
// import localVi from '@angular/common/locales/vi';
// //registerLocaleData(localeFr);
// registerLocaleData(localVi);
enum ColorClass {
  on = 'status-on',
  off = 'status-off',
}

@Component({
  selector: 'app-vaitro-user',
  templateUrl: './vaitro-user.component.html',
  styleUrls: ['./vaitro-user.component.css']
})

export class VaitroUserComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  allRoles: any = [];
  selectedCode: any;
  selected: any;
  selectedDonvi: any;
  quyen: string;
  TheResult: any = [];
  selectedOption: string;
  dialogResult: string;
  options: number;
  role: any = [];
  selectedRole: any = [];
  don_vi: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private toast: ToastrService, private api: ApiService, private _clrDialogService: ClrDialogService) {
    this.content = data.content;
  }

  ngOnInit(): void {

    //  this.refresh_Org();
    this.GetInfo();
  }
  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    // console.log(res);
    let tam = res.data;
    for (let i = 0; i < tam.length; i++) {
      this.don_vi.push({ Value: tam[i].orgId, Text: tam[i].orgDescription });
    }
    // tam.forEach(el => {
    //   this.don_vi.push({ Value: el.orgId, Text: el.orgDescription });
    // });

  }
  GetInfo() {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'false';
      this.refresh_Org().then(ax => {
        this.selectedDonvi = this.don_vi[0].Value;
      })

      //  console.log(this.don_vi)
      this.selected = {
        maUser: '',
        tenUser: '',
        ngaysinh: '',
        dienthoai: '',
        email: '',
        tinhtrang: 1,
        vaitro: [],
      }
    } else {
      let tam;
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'disabled'
      // this.content.orgId.forEach((d, idx) => {
      //   tam.push({ Value: idx, Text: d })
      // });
      // this.permission = this.content.data.permissionId;
      this.refresh_Org().then(ax => {
        this.selectedDonvi = this.content.data.orgId;
      })
      // this.selectedDonvi = this.content.data.orgId
      this.selected = {
        maUser: this.content.data.username,
        tenUser: this.content.data.name,
        ngaysinh: this.formatDateToDate(this.content.data.birthday),
        dienthoai: this.content.data.phoneNumber,
        email: this.chkEmail(this.content.data.email) == true ? this.content.data.email : '',
        //  donvi: this.content.data.orgId,
        tinhtrang: this.content.data.status == true ? 1 : 0,
        vaitro: this.content.data.roleId
      }
      this.selected.vaitro.forEach(d => {
        this.selectedRole.push(d.roleId)
      });
    }
    this.getColorClass();
    console.log(this.selected);
  }
  async setData() {
    let res: any;
    //  let is = this.options === 1 ? true : false;
    if (this.selectedRole.length == 0 && this.selected.vaitro.length > 0)
      this.selected.vaitro.forEach(d => {
        this.selectedRole.push(d.roleId)
      });

    // console.log(this.selected.maUser,
    //   this.selected.tenUser,
    //   this.selected.dienthoai,
    //   this.selected.email,
    //   this.selectedDonvi,
    //   this.selectedRole,
    //   this.selected.ngaysinh,
    //   this.selected.tinhtrang);
    try {
      if (this.onchkData() === '') {
        res = await this.api.createOrUpdateUser(this.selected.maUser,
          this.selected.tenUser,
          this.selected.dienthoai,
          this.selected.email,
          this.selectedDonvi,
          this.selectedRole,
          this.formatDate(this.selected.ngaysinh),
          '',
          this.selected.tinhtrang == 1 ? 'mở' : 'đóng');
        console.log(res)
        if (res.code === 1) {
          if (this.title == 'Thêm mới người dùng') {
            if (this.chkPermission() == true) {
              this.TheResult.push('true');
              this.showSuccess('Thêm mới thành công!');
              // }
            }
            else {
              this.TheResult.push('false');
              this.showInfo('Chưa chọn vai trò!');
            }

          } else {
            if (this.chkPermission() == true) {
              this.TheResult.push('true');
              this.showSuccess('Cập nhật thành công!');
            }
            else
              this.showInfo('Chưa chọn quyền!')
          }
        } else
          this.showWarn('Không cập nhật được tới database!');
      }
      else {
        this.TheResult.push('false');
        this.showInfo(this.onchkData());
      }
    }
    catch (er) {
      this.showError('Lỗi: ' + er);
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.maUser === '')
      s = 'Chưa nhập mã người dùng';
    else if (!this.chkEmail(this.selected.email)) {
      if (s === '')
        s = 'Email chưa chuẩn!';
      else
        s = s + ', Email chưa chuẩn!'

    }

    return s;
  }
  private chkPermission() {
    if (this.selectedRole.length > 0)
      return true;
    else
      return false;
  }
  formatDateToDate(dat) {
    //if(dat)
    let d = dat.split("/");

    //let formattedDate = d[2] + '/' + d[1] + '/' + d[0];
    return new Date(d[1] + '/' + d[0] + '/' + d[2]);
  }
  formatDate(date): string {
    if (isDate(date))
      return [
        this.dateTo2digits(date.getDate()),
        this.dateTo2digits(date.getMonth() + 1),
        date.getFullYear(),
      ].join('/');
  }
  dateTo2digits(t): string {
    return (t < 10 ? '0' : '') + t;
  }
  selectOrg(e) {
    console.log(e);
    this.refresh_Org().then(sx => {
      // let tam = this.don_vi.find(d => {
      //   d.Text = e
      //   //  return d;
      // })
      // console.log(tam);
      this.selectedDonvi = e;
    })


    //  console.log(this.selectedDonvi);
  }
  chkEmail(e) {
    const regularExpression = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regularExpression.test(String(e).toLowerCase());
  }
  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;

    let inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode != 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }

  selectOption(e) {
    // console.log(e)
    this.selected.tinhtrang = e;

  }
  onCapquyen() {
    let tam: any;
    this.refresh_roles().then(ax => {
      if (this.selected.vaitro.length > 0) {
        tam = {
          current: this.selected.vaitro,
          allRoles: this.allRoles
        }
      }
      else {
        tam = {
          current: this.selected.vaitro,
          allRoles: this.allRoles
        }

      }
      console.log(tam)
      this.openDialog(ChonVaitroComponent, tam);
    });
  }
  openDialog(t: any, s: any) {
    // console.log(this.selected.permission);
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      console.log(result);
      if (t == ChonVaitroComponent) {
        if (this.dialogResult.length > 0)
          this.selectedRole = this.dialogResult;
        else
          this.selectedRole = [];
        this.getColorClass();
      }

    });
  }
  showSuccess(s: string) {
    this.toast.success(s, 'Thông báo', {
      tapToDismiss: true
    });
  }
  showError(s: string) {
    this.toast.error(s, 'Lỗi', {
      tapToDismiss: true
    });
  }
  showWarn(s: string) {
    this.toast.warning(s, 'Thông báo', {
      tapToDismiss: true
    });
  }
  showInfo(s: string) {
    this.toast.info(s, 'Thông báo', {
      tapToDismiss: true
    });
  }

  async refresh_roles() {
    const res = await this.api.getAllRoles(false);
    // console.log(res)
    if (res.code === 1) {
      this.allRoles = res.data;

    }
    //  console.log(this.allRoles)
  }
  getColorClass() {
    if (this.selectedRole.length > 0) {
      // console.log('aaa');
      return ColorClass.on;
    }
    else {
      //  console.log('bbb');
      return ColorClass.off;
    }
  }

}
