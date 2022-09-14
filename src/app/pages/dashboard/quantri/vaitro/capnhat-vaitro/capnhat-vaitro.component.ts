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

    if (this.selectedpermission.length == 0 && this.selected.permission.length > 0)
      this.selected.permission.forEach(d => {
        this.selectedpermission.push(d.permissionId)
      });
    //  console.log(this.selected.permission, this.selected.maVaitro, this.selected.tenVaitro, is, this.selectedpermission);
    try {
      if (this.onchkData() === '') {
        res = await this.api.createRole(this.selected.maVaitro, this.selected.tenVaitro, is, this.selectedpermission);
        console.log(res)
        if (res.code === 1) {
          if (this.title == 'Thêm mới vai trò') {
            if (this.chkPermission() == true) {
              this.TheResult.push('true');
              this.showSuccess('Thêm mới thành công!');
              // }
            }
            else {
              this.TheResult.push('false');
              this.showWarn('Chưa chọn quyền!');

            }
            // else if (this.onchkData() !== '') {
            //   this.TheResult.push('false');
            //   this.showWarn('Thông báo : ' + this.onchkData());
            //   //   this.TheResult.push('false');
            // }
          } else {
            if (this.chkPermission() == true) {
              this.TheResult.push('true');
              this.showSuccess('Cập nhật thành công!');
            }
            else
              this.showWarn('Chưa chọn quyền!')
          }
        } else
          this.showWarn('Không cập nhật được tới database!')
      }
      else {
        this.TheResult.push('false');
        this.showWarn('Thông báo : ' + this.onchkData());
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
      return true;
    else
      return false;
  }

  selectOption(e) {
    // console.log(e)
    this.options = e;

  }
  onCapquyen() {
    let tam: any;
    this.refresh_per().then(ax => {
      if (this.selected.permission === '') {
        tam = {
          current: this.selected.permission,
          allPermission: this.allPermission
        }
      }
      else {
        tam = {
          current: this.selected.permission,
          allPermission: this.allPermission
        }
        //  this.openDialog(ChonquyenComponent, tam);
      }
      this.openDialog(ChonquyenComponent, tam);
    });
  }
  openDialog(t: any, s: any) {
    // console.log(this.selected.permission);
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      //console.log(result);
      if (t == ChonquyenComponent) {
        if (this.dialogResult.length > 0)
          this.selectedpermission = this.dialogResult;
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

  async refresh_per() {
    const res = await this.api.getAllPermissions();
    // console.log(res)
    if (res.code === 1) {
      this.allPermission = res.data;

    }
    //  console.log(this.allPermission)
  }

  // }

}
