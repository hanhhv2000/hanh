import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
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
  toggleTwo: boolean;
  err: string = '';
  errVido: string = '';
  parentCode: any = [];
  selectedCode: any;
  selected: any;
  quyen: string;
  TheResult: any = [];
  selectedOption: string;
  dialogResult: string;
  options: number;
  permission: any = [];
  selectedpermission: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private toast: ToastrService, private api: ApiService, private _clrDialogService: ClrDialogService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.status = 'không hoạt động';
      this.quyen = 'false';
      this.options = 1;
      this.selected = {
        maVaitro: '',
        tenVaitro: '',
        isDefault: '',
        permission: ''
      }
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = 'disabled'
      // this.permission = this.content.data.permissionId;

      this.selected = {
        maVaitro: this.content.data.roleId,
        tenVaitro: this.content.data.roleDescription,
        isDefault: this.content.data.isDefault,
        permission: this.content.data.permissionId
        // kieu: this.content.data.assetType == null ? null : this.content.data.assetType,
        // vido: this.content.data.lat == null ? null : this.content.data.lat,
      }
      this.options = this.selected.isDefault;
      //  console.log(this.options);
    }
  }
  async setData() {

    let res: any;
    let is = this.options === 1 ? true : false;
    console.log(this.selectedpermission, this.selected.permission);
    try {
      if (this.title == 'Thêm mới vai trò') {
        if (this.onchkData() === '' && this.chkPermission() == true) {
          res = await this.api.createRole(this.selected.maVaitro, this.selected.tenVaitro, is, this.selectedpermission);
          //   console.log(res);
          if (res.code === 1) {
            this.TheResult.push('true');
            this.showSuccess('Thêm mới thành công!');
          }
        }
        else if (this.chkPermission() === false) {
          this.showWarn('Chưa chọn quyền!');
          this.TheResult.push('false');
        }
        else if (this.onchkData() !== '') {
          this.showWarn('Thông báo : ' + this.onchkData());
          this.TheResult.push('false');
        }
      } else {
        if (this.chkPermission() == true) {
          res = await this.api.createRole(this.selected.maVaitro, this.selected.tenVaitro, is, this.selectedpermission);
          //str = 'Cập nhật thành công!';
          if (res.code === 1) {
            this.TheResult.push('true');
            this.showSuccess('Cập nhật thành công!');

          }
        }
      }
    }
    catch (er) {
      this.showError('Lỗi: ' + er);
    }
  }
  private onchkData() {
    let s: string = '';
    if (this.selected.maVaitro == '')
      s = 'Chưa nhập mã vai trò ';

    return s;
  }
  private chkPermission() {
    if (this.selectedpermission.length > 0)
      return true
    else
      return false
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
    //  console.log(input)
  }

  selectOption(e) {
    // console.log(e)
    this.options = e;

  }
  onCapquyen() {
    this.openDialog(ChonquyenComponent, this.selected.permission);
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      //console.log(result);
      if (t == ChonquyenComponent) {
        this.selectedpermission = result;
      }
      // if (this.dialogResult) {
      //   this.refresh_Role();
      // }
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

}
