import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrDialogService, CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { ChonquyenComponent } from '../chonquyen/chonquyen.component';

@Component({
  selector: 'app-capnhat-vaitro',
  templateUrl: './capnhat-vaitro.component.html',
  styleUrls: ['./capnhat-vaitro.component.css']
})
export class CapnhatVaitroComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  allPermission: any = [];
  selectedCode: any;
  selected: any;
  quyen: string;
  TheResult: any = [];
  selectedOption: string;
  dialogResult: string;
  options: number;
  permission: any = [];
  selectedpermission: any = [];
  selectedPer: any = [];
  vaitroForm: FormGroup;
  quyenSelected: boolean = false;
  modal: boolean = true;

  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data,
    private ser: ShareDataService, private api: ApiService,
    private _clrDialogService: ClrDialogRef<CapnhatVaitroComponent>) {
    this.content = data.content;
    this.vaitroForm = this.fb.group({
      maVaitro: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(24)
      ]],
      tenVaitro: ['', [
        Validators.required,
        // Validators.minLength(3),
        Validators.maxLength(45)
      ]],

    })

  }

  ngOnInit(): void {
    // console.log(this.content);
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.status = 'không hoạt động';
      // this.quyen = 'false';
      this.vaitroForm.controls.maVaitro.setValue('');
      this.vaitroForm.controls.tenVaitro.setValue('');
      this.selectedPer = [];
    } else {
      this.quyenSelected = false;
      this.quyenSelected = this.content.data.permissionId.length > 0 ? true : false;
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.quyen = 'disabled';
      this.vaitroForm.get('maVaitro').disable();
      this.vaitroForm.controls.maVaitro.setValue(this.content.data.roleId);
      this.vaitroForm.controls.tenVaitro.setValue(this.content.data.roleDescription);
      if (this.content.data.permissionId.length > 0) {
        this.selectedPer = this.content.data.permissionId;
      }
    }
  }
  async setData() {
    let res: any;
    let ma = this.vaitroForm.controls.maVaitro.value;
    let ten = this.vaitroForm.controls.tenVaitro.value;
    let selected_Per: any = [];
    // let str = this.onchkData();

    if (!this.ser.checkIfAllControlsAreValid(this.vaitroForm)) {
      this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
      this.modal = true;
    }
    else {
      if (this.selectedpermission.length > 0) {
        this.selectedpermission.forEach(d => {
          selected_Per.push(d.permissionId);
        });
      } else {
        this.selectedPer.forEach(d => {
          selected_Per.push(d.permissionId);
        });
      }
      //  console.log(ma, ten, selected_Per);
      try {
        res = await this.api.createRole(ma, ten, true, selected_Per);
        // console.log(res)
        if (res.code === 1) {
          if (this.title == 'Thêm mới vai trò') {
            // this.TheResult.push('true');
            this.ser.showSuccess('Thêm mới thành công!');
            // this.modal = false;
            //  this.ser.transferData('InsertVaitro', true);
            this._clrDialogService.close({ data: true });
          } else {
            // this.TheResult.push('true');
            this.ser.showSuccess('Cập nhật thành công!');
            //this.modal = false;
            // this.ser.transferData('InsertVaitro', true);
            this._clrDialogService.close({ data: true });
          }
        } else {
          this.ser.showWarn('Không cập nhật được tới database!');
          this.modal = true;
        }
      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.modal = true;
      }
    }
    // else
    //   this.ser.showWarn(str);
  }
  private onchkData() {
    let s: string = '';
    if (this.vaitroForm.controls.maVaitro.value == '' || this.vaitroForm.controls.tenVaitro.value == '')
      s = 'Chưa nhập mã vai trò hoặc tên vai trò! , ';
    if (!this.chkPermission())
      s = s + ' Chưa chọn quyền!';
    return s;
  }
  private chkPermission() {
    if (this.selectedpermission.length > 0 || this.selectedPer.length > 0)
      return true;
    else
      return false;
  }

  selectOption(e) {
    // console.log(e)
    this.options = e;
  }

  async refresh_per() {
    const res = await this.api.getAllPermissions();
    // console.log(res)
    if (res.code === 1) {
      this.allPermission = res.data;
    }
  }
  onChangeX(e) {
    this.modal = e;
  }
  onChange(e) {
    // console.log(e);
    this.selectedpermission = [];
    this.quyenSelected = false;
    if (e.length > 0) {
      this.selectedpermission = e;
    } else
      this.selectedpermission = [];
    this.quyenSelected = this.selectedpermission.length > 0 ? true : false;
    // console.log(e, this.selectedpermission);
  }

  // }

}
