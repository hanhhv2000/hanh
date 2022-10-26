import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrDialogService, CLR_DIALOG_DATA } from 'clr-dialog';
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
  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) {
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
      isDefault: ['', [
        // Validators.required,
        // Validators.minLength(4),
        // Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
    })

  }

  ngOnInit(): void {
    console.log(this.content);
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
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.quyen = 'disabled';
      this.vaitroForm.get('maVaitro').disable();
      // this.permission = this.content.data.permissionId;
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
    let str = this.onchkData();

    if (str == '') {
      if (this.selectedpermission.length > 0) {
        this.selectedpermission.forEach(d => {
          selected_Per.push(d.permissionId);
        });
      } else {
        this.selectedPer.forEach(d => {
          selected_Per.push(d.permissionId);
        });
        // selected_Per = this.selectedPer;
      }
      //  console.log(ma, ten, selected_Per);
      try {
        res = await this.api.createRole(ma, ten, true, selected_Per);
        // console.log(res)
        if (res.code === 1) {
          if (this.title == 'Thêm mới vai trò') {
            this.TheResult.push('true');
            this.ser.showSuccess('Thêm mới thành công!');
          } else {
            this.TheResult.push('true');
            this.ser.showSuccess('Cập nhật thành công!');
          }
        } else
          this.ser.showWarn('Không cập nhật được tới database!')
      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
      }
    }
    else
      this.ser.showWarn(str);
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
      console.log(result);
      if (t == ChonquyenComponent) {
        if (this.dialogResult.length > 0)
          this.selectedpermission = this.dialogResult;
      }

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
  onChange(e) {
    // console.log(e);
    if (e.length > 0) {
      this.selectedpermission = e;
    }
    //  console.log(this.selectedpermission);
  }

  // }

}
