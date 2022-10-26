import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatQuyenComponent } from './capnhat-quyen/capnhat-quyen.component';

@Component({
  selector: 'app-quyen',
  templateUrl: './quyen.component.html',
  styleUrls: ['./quyen.component.css']
})
export class QuyenComponent implements OnInit {
  title = "Thông tin đơn vị";
  thisIsTheResult = true;
  perName: any = [];
  //Preset: Preset;
  selected: any = [];
  options = true;
  dialogResult: string;
  prCode: any = [];
  pCode: any = [];
  search: string = '';
  constructor(private ser: ShareDataService, private api: ApiService, private toast: ToastrService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.refresh_Per();
  }
  async refresh_Per() {
    const res = await this.api.getAllPermissions();
    //  console.log(res);
    this.perName = res.data;
    //CoreAPI
    this.perName = res.data.filter(i => !i.permissionId.includes('CoreAPI_'));
  }
  async deletePer(perId: any) {
    try {
      const res = await this.api.deletePermission(perId);
      if (res.code === 1) {
        this.toast.success('Xóa thành công quyền: ' + perId, 'Thông báo', {
          tapToDismiss: true
        });
        this.refresh_Per();
      } else {
        this.ser.showWarn('Xóa không thành công, ' + res.msg)
      }
    }
    catch (e) {
      this.toast.error('Lỗi: ' + e, 'Lỗi', {
        tapToDismiss: true
      });
    }

  }
  onDelete(e) {
    //console.log(e);
    this.openDialog(XacnhanComponent, e.permissionId);
  };
  onlyUnique(value, index, self) {
    if (value !== '')
      return self.indexOf(value) === index;
  }
  onMsgChange(item: any) {
    if (item) {
      this.refresh_Per();
    }
  }
  onEdit(e) {
    // console.log(e);
    let tam = {
      title: 'Cập nhật quyền',
      data: e,
      //prCode: this.pCode,
      btn_title: 'Đồng ý',
      shape: 'storage',
      shapeTitle: 'wrench'
    }
    this.openDialog(CapnhatQuyenComponent, tam);

  }
  onAdd() {
    let tam = {
      title: 'Thêm mới quyền',
      data: [],
      //  prCode: this.pCode,
      btn_title: 'Lưu',
      shape: 'inbox',
      shapeTitle: 'plus-circle'
    }

    this.openDialog(CapnhatQuyenComponent, tam);
  }
  selectionChanged(e) {

  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      console.log(result);
      if (t == XacnhanComponent) {
        if (result)
          this.deletePer(s);
      }
      if (this.dialogResult) {
        this.refresh_Per();
      }
    });
  }

}
