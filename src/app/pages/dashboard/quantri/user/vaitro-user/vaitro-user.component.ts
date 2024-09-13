import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { ClrDialogService, CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';
import { ChonVaitroComponent } from '../chon-vaitro/chon-vaitro.component';
import { isDate } from 'moment';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ClrForm } from '@clr/angular';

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
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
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
        Validators.maxLength(20)
      ]],
      tenUser: ['', [
        Validators.required,
        // Validators.minLength(3),
        Validators.maxLength(45),
      ]],
      ngaysinh: ['', []],

      sodt: ['', [
        // Validators.min(99999999),
        // Validators.maxLength(10),
        // Validators.pattern('(0)(32|33|34|35|36|37|38|39|52|56|58|59|70|76|78|79|81|82|83|84|85|87|86|90|91|92|93|94|96|97|98|99)\\d{7}')
        // Validators.pattern(new RegExp('[0-9]{12}'))
        // Validators.pattern('^(212|213|214|215|216|218|203|204|205|206|207|208|209|210|219|211|220|221|222|024|225|226|227|228|229|232|233|234|237|238|239|235|236|252|255|256|257|258|259|260|261|262|263|269|028|251|254|271|274|276|270|272|273|275|277|290|291|292|293|294|296|297|299)\\d{8}|(0)(32|33|34|35|36|37|38|39|52|56|58|59|70|76|78|79|81|82|83|84|85|87|86|90|91|92|93|94|96|97|98|99)\\d{7}$')
        Validators.pattern(new RegExp('^(0|84)(2(0[3-9]|1[0-6|8|9]|2[0-2|5-9]|3[2-9]|4[0-9]|5[1|2|4-9]|6[0-3|9]|7[0-7]|8[0-9]|9[0-4|6|7|9])|3[2-9]|5[5|6|8|9]|7[0|6-9]|8[0-6|8|9]|9[0-4|6-9])([0-9]{7})$'))
      ]],
      email: ['', [
        Validators.maxLength(100),
        Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'),
      ]],
      selectedDonvi: ['', [Validators.required,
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
    this.don_vi = res.data;
  }
  GetInfo() {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.userForm.controls.tinhtrang.setValue(true);
      this.tinhtrang = this.userForm.controls.tinhtrang.value == true ? 'Mở' : 'Khóa';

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
      this.tinhtrang = this.content.data.status ? 'Mở' : 'Khóa';
      // this.refresh_Org().then(ax => {
      //   this.userForm.controls.selectedDonvi.setValue(this.content.data.orgId);
      // });
      this.userForm.controls.selectedDonvi.setValue(this.content.data.orgId);

      if (this.content.data.roleId.length > 0) {
        this.content.data.roleId.forEach(r => {
          this.selectVaitroUser.push({ roleId: r.roleId, roleDescription: r.roleDescription.replace(/^\s+/g, '') })
        })
      }
      this.userForm.controls.sodt.setValue(this.content.data.phoneNumber);
      this.userForm.controls.ngaysinh.patchValue(this.content.data.birthday);
    }
  }
  async setData() {
    let res: any;
    let vaitroUser: any = [];
    if (this.selectedVaitro.length > 0) {
      this.selectedVaitro.forEach(d => {
        vaitroUser.push(d.roleId)
      });
    } else {
      this.selectVaitroUser.forEach(d => {
        vaitroUser.push(d.roleId)
      });
    }
    let user: string = this.replaceSpace(this.userForm.controls.maUser.value.toString());//.replaceAll(' ','');
    let ten: string = this.userForm.controls.tenUser.value.toString().trimEnd().trimStart();
    let sodt: string = this.replaceSpace(this.userForm.controls.sodt.value.toString());//.replaceAll(' ','');
    let email: string = this.replaceSpace(this.userForm.controls.email.value.toString());//.replaceAll(' ','');
    let donvi: string = this.userForm.controls.selectedDonvi.value;
    let vaitro: string[] = vaitroUser;
    let ngaysinh: string = this.userForm.controls.ngaysinh.value;
    let tinhtrang: string = this.userForm.controls.tinhtrang.value ? 'mở' : 'đóng';
    console.log(user, ten, sodt, email, donvi, vaitro, ngaysinh, tinhtrang);
    console.log(this.userForm.invalid)
    try {
      const controls = this.userForm.controls;
      this.clrForm.markAsTouched();
      if (this.userForm.invalid) {
        Object.keys(controls).forEach((controlName) =>
          controls[controlName].markAsTouched()
        );
        this.ser.showInfo("Kiểm tra dữ liệu nhập !");
        return false;

      } else {
        res = await this.api.createOrUpdateUser(user, ten, sodt, email, donvi, vaitro, ngaysinh, '', tinhtrang, this.title == 'Thêm mới người dùng' ? 1 : 0);
        if (res.code === 1) {
          if (this.title == 'Thêm mới người dùng') {
            this.ser.showSuccess('Thêm mới thành công!');
            this.dialogRef.close({ data: true });
          } else {
            this.ser.showSuccess('Cập nhật thành công!');
            this.dialogRef.close({ data: true });
          }
        } else {
          this.ser.showWarn('Không cập nhật được tới database! ' + res.msg);
          this.modal = true;
        }
      }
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
    let d = dat.split("/");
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
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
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
    if (res.code === 1) {
      this.allRoles = res.data;
    }
  }
  getColorClass() {
    if (this.selectedRole.length > 0) {
      return ColorClass.on;
    }
    else {
      return ColorClass.off;
    }
  }
  onChange(e) {
    this.toggleTwo = !this.toggleTwo;
    this.tinhtrang = this.toggleTwo == true ? 'Mở' : 'Khóa';
  }
  onChonVaitro(e) {
    if (e.length > 0) {
      this.selectedVaitro = e;
    } else
      this.selectedVaitro = [];
    this.chonVaitro = this.selectedVaitro.length > 0 ? true : false;
  }
  onChangeX(e) {
    this.modal = e;
  }
  _keyPress(event: any) {
    const pattern = /[0-9]/;
    let inputChar = String.fromCharCode(event.charCode);
    if (!pattern.test(inputChar)) {
      event.preventDefault();

    }
  }
  private replaceSpace(str) {
    return str.replace(/[" "]/g, "")
  }
}
