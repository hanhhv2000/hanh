import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-capnhat-quyen',
  templateUrl: './capnhat-quyen.component.html',
  styleUrls: ['./capnhat-quyen.component.css']
})
export class CapnhatQuyenComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  toggleTwo: boolean;
  err: string = '';
  modal: boolean = true;
  parentCode: any = [];
  selectedCode: any;
  selected: any;
  quyen: string;
  TheResult: string = 'true';
  selectedOption: string;
  closeX: boolean = false;
  quyenForm: FormGroup;
  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data,
    private ser: ShareDataService, private api: ApiService,
    private _clrDialogService: ClrDialogRef<CapnhatQuyenComponent>) {
    this.content = data.content;
    this.quyenForm = this.fb.group({
      maQuyen: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20)
      ]],
      tenQuyen: ['', [
        Validators.required,
        Validators.maxLength(200),
      ]],
      api: ['', [
        Validators.required,
        Validators.maxLength(100),
      ]],

      modelControl: ['', [
        Validators.required,

      ]],

    })
  }
  ngOnInit(): void {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyenForm.controls.maQuyen.setValue('');
      this.quyenForm.controls.tenQuyen.setValue('');
      this.quyenForm.controls.api.setValue('');
      this.quyenForm.controls.modelControl.setValue('');

    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyenForm.get('maQuyen').disable();
      this.quyenForm.controls.maQuyen.setValue(this.content.data.permissionId);
      this.quyenForm.controls.tenQuyen.setValue(this.content.data.permissionDescription);
      this.quyenForm.controls.api.setValue(this.content.data.api);
      this.quyenForm.controls.modelControl.setValue(this.content.data.assetType);

    }

  }
  async setData() {
    let res: any;
    let maQuyen = this.quyenForm.controls.maQuyen.value.toString().replaceAll(' ','');
    let tenQuyen = this.quyenForm.controls.tenQuyen.value.toString().trimEnd().trimStart();
    let api = this.quyenForm.controls.api.value.toString().replaceAll(' ','');
    let kieu = this.quyenForm.controls.modelControl.value;
    if (!this.ser.checkIfAllControlsAreValid(this.quyenForm)) {
      this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
      this.modal = true;
    } else {
      try {
        if (this.title == 'Thêm mới quyền') {
          res = await this.api.createPermission(maQuyen, tenQuyen, api, kieu);
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            this._clrDialogService.close({ data: true });
          }
          else {
            if(res.msg){
              this.ser.showWarn(res.msg);
            }else{
              this.ser.showWarn('Thêm mới không thành công; ');
            }
            this.modal = true;
          }
        } else {
          res = await this.api.updatePermission(maQuyen, tenQuyen, api, kieu);
          if (res.code === 1) {
            this.ser.showSuccess('Cập nhật thành công!');
            this._clrDialogService.close({ data: true })
          }
          else {
            this.ser.showWarn('Cập nhật không thành công; ');
            this.modal = true;
          }
        }
      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.modal = true;
      }
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.maQuyen == '')
      s = 'Chưa nhập mã quyền ';
    return s;
  }
  onChange(e) {
    this.modal = e;
  }
  decimalFilter(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    let input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 8) {
      num.preventDefault();
    }
  }
  onchkNum(num: any) {
    let input = num.target.value;
    if (input > 108) {
      this.err = 'Số lớn hơn 108'
    }
    else if (input < 105 && input > 0) {
      this.err = 'Số nhỏ hơn 105'
    }
    else
      this.err = '';
  }
  decimalFilterVido(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    let input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 7) {
      num.preventDefault();
    }
  }
  selectOption(e) {
    this.selectedCode = e;
  }

}
