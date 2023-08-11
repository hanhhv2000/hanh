import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogService, CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
// import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ChonVaitroComponent } from '../chon-vaitro/chon-vaitro.component';
// import { registerLocaleData } from '@angular/common';
import { isDate } from 'moment';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShareDataService } from 'src/app/pages/share-data.service';
// import * as moment from 'moment';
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
  quyen: boolean;
  TheResult: any = [];
  selectedVaitro: any = [];
  dialogResult: string;
  options: number;
  role: any = [];
  selectedRole: any = [];
  don_vi: any = [];
  userForm: FormGroup;
  tinhtrang: string;
  selectVaitroUser: any = [];
  toggleStatus: boolean = true;
  modal: boolean = true;
  chonVaitro: boolean = false;
  toggleTwo: boolean = false;

  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private api: ApiService,
    private _clrDialogService: ClrDialogService, private ser: ShareDataService,
    public dialogRef: ClrDialogRef<VaitroUserComponent>) {
    this.content = data.content;
    this.userForm = this.fb.group({
      maUser: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(12)
      ]],
      tenUser: ['', [
        Validators.required,
        // Validators.minLength(3),
        Validators.maxLength(45),
      ]],
      ngaysinh: ['', []],

      sodt: ['', [
        // Validators.required,
        Validators.min(99999999),
        Validators.max(19999999999),
        // Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$'),
        // passwordMatchValidator('password')
      ]],
      email: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(32),
        Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'),

        // passwordMatchValidator('password')
      ]],
      selectedDonvi: ['', [

      ]],
      tinhtrang: ['', []],
    })
  }

  ngOnInit(): void {

    this.refresh_Org();
    this.GetInfo();
  }
  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    // console.log(res);
    this.don_vi = res.data;
  }
  GetInfo() {
    // console.log(this.content);
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.userForm.controls.tinhtrang.setValue(true);
      this.tinhtrang = this.userForm.controls.tinhtrang.value == true ? 'mở' : 'khóa';

    } else {
      this.chonVaitro = false;
      this.chonVaitro = this.content.data.roleId.length > 0 ? true : false;
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;

      this.userForm.get('maUser').disable();
      this.userForm.controls.maUser.setValue(this.content.data.username);
      this.userForm.controls.tenUser.setValue(this.content.data.name);
      this.userForm.controls.email.setValue(this.content.data.email);
      this.userForm.controls.tinhtrang.setValue(this.content.data.status);
      this.tinhtrang = this.content.data.status ? 'mở' : 'khóa';
      // this.quyen = true;
      this.refresh_Org().then(ax => {
        this.userForm.controls.selectedDonvi.setValue(this.content.data.orgId);
      });
      if (this.content.data.roleId.length > 0) {
        this.content.data.roleId.forEach(r => {
          this.selectVaitroUser.push({ roleId: r.roleId, roleDescription: r.roleDescription.replace(/^\s+/g, '') })
        })
      }
      this.userForm.controls.sodt.setValue(this.content.data.phoneNumber);
      this.userForm.controls.ngaysinh.patchValue(this.content.data.birthday);
      // if (!this.ser.checkIfAllControlsAreValid(this.userForm)) {
      //   this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
      // }
    }
    // this.getColorClass();

  }
  async setData() {
    let res: any;
    // console.log(this.selectVaitroUser, this.selectedVaitro);
    let vaitroUser: any = [];
    //  let is = this.options === 1 ? true : false;
    if (this.selectedVaitro.length > 0) {
      this.selectedVaitro.forEach(d => {
        vaitroUser.push(d.roleId)
      });
    } else {
      this.selectVaitroUser.forEach(d => {
        vaitroUser.push(d.roleId)
      });
    }
    let user: string = this.userForm.controls.maUser.value;
    let ten: string = this.userForm.controls.tenUser.value;
    let sodt: string = this.userForm.controls.sodt.value.toString();
    let email: string = this.userForm.controls.email.value;
    let donvi: string = this.userForm.controls.selectedDonvi.value;
    let vaitro: string[] = vaitroUser;
    let ngaysinh: string = this.userForm.controls.ngaysinh.value;
    let tinhtrang: string = this.userForm.controls.tinhtrang.value ? 'mở' : 'khóa';
    // console.log(user, ten, sodt, email, donvi, vaitro, ngaysinh, tinhtrang);
    try {
      if (!this.ser.checkIfAllControlsAreValid(this.userForm)) {
        this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
        this.modal = true;
      } else {
        res = await this.api.createOrUpdateUser(user, ten, sodt, email, donvi, vaitro, ngaysinh, '', tinhtrang);
        //  console.log(res)
        if (res.code === 1) {
          if (this.title == 'Thêm mới người dùng') {
            // if (this.chkPermission() == true) {
            this.ser.showSuccess('Thêm mới thành công!');
            // this.modal = false;
            // this.ser.transferData('InsertUser', true);
            this.dialogRef.close({ data: true });
          } else {
            // if (this.chkPermission() == true) {
            // this.TheResult.push('true');
            this.ser.showSuccess('Cập nhật thành công!');
            // this.modal = false;
            // this.ser.transferData('InsertUser', true);
            this.dialogRef.close({ data: true });
          }
        } else {
          this.ser.showWarn('Không cập nhật được tới database! ' + res.msg);
          this.modal = true;
        }
      }
      // else {
      //   this.TheResult.push('false');
      //   this.ser.showInfo(this.onchkData());
      // }
    }
    catch (er) {
      this.ser.showError('Lỗi: ' + er);
      this.modal = true;
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.userForm.controls.maUser.value === '')
      s = 'Chưa nhập mã người dùng';
    else if (!this.chkEmail(this.userForm.controls.email.value)) {
      if (s === '')
        s = 'Email chưa chuẩn!';
      else
        s = s + ', Email chưa chuẩn!'

    }

    return s;
  }
  private chkPermission() {
    if (this.selectedVaitro.length > 0 || this.selectVaitroUser.length > 0)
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
      //  console.log(tam)
      this.openDialog(ChonVaitroComponent, tam);
    });
  }
  openDialog(t: any, s: any) {
    // console.log(this.selected.permission);
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      //  console.log(result);
      if (t == ChonVaitroComponent) {
        if (this.dialogResult.length > 0)
          this.selectedRole = this.dialogResult;
        else
          this.selectedRole = [];
        this.getColorClass();
      }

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
  onChange(e) {
    // console.log(e, this.toggleTwo)
    this.toggleTwo = !this.toggleTwo;
    this.tinhtrang = this.toggleTwo == true ? 'mở' : 'khóa';
  }
  onChonVaitro(e) {
    if (e.length > 0) {
      this.selectedVaitro = e;
    } else
      this.selectedVaitro = [];

    this.chonVaitro = this.selectedVaitro.length > 0 ? true : false;
    //console.log(e);
  }
  onChangeX(e) {
    this.modal = e;
  }

}
