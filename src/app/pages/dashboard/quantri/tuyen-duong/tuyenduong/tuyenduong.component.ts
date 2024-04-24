import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core'; import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ClrDialogService } from 'clr-dialog';
import { ChitietTuyenduongComponent } from './chitiet-tuyenduong/chitiet-tuyenduong/chitiet-tuyenduong.component';
import { formatDate } from '@angular/common';
import { ImportTuyenduongComponent } from './import-tuyenduong/import-tuyenduong/import-tuyenduong.component';
import { ConfirmComponent } from 'src/app/utilities/confirm/confirm.component';
import { DialogXoaTuyenduongComponent } from '../dialog/dialog-xoa-tuyenduong/dialog-xoa-tuyenduong.component';

@Component({
  selector: 'app-tuyenduong',
  templateUrl: './tuyenduong.component.html',
  styleUrls: ['./tuyenduong.component.css']
})
export class TuyenduongComponent implements OnInit {
  dataLog: any = [];
  result: any;
  selected: any;
  userRole: any = [];
  dialogResult: any;
  loading: boolean = true;
  orgName: any = [];
  status: boolean;

  constructor(private api: ApiService, private auth: AuthService, private ser: ShareDataService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.refresh_Org();
    if (this.chkVaitroQuyen('log')) {
      this.loadData();
    } else
      this.ser.showWarn('Chưa được cấp quyền !');
  }

  async refresh_Org() {
    const res = await this.api.getListTuyenDuong();
    this.orgName = res.data;
    this.loading = false;
  }

  chkVaitroQuyen(q: string) {
    let str = this.userRole.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }

  async loadData() {
    try {
      const res = await this.api.getAllLogged();
      if (res.code == 1) {
        //this.ser.showSuccess('Cập nhật thành công!');
        let tam = res.data;
        // console.log(tam);
        this.dataLog = tam.map(d => ({
          sessionId: d.sessionId,
          userId: d.userId,
          token: d.token,
          status: d.status,
          ip: d.comment ? JSON.parse(d.comment)[0] : '',
          description: d.comment ? JSON.parse(d.comment)[1] : '',
          createdOn: this.ser.formatDate(d.createdOn),
          endedOn: this.ser.formatDate(d.endedOn),
        }))
        // this.refreshCam();
      }
    } catch (e) {
      this.ser.showError(e);
    }
    this.loading = false;
  }

  onImport() {
    if (this.chkVaitroQuyen('permission_create')) {
      let tam = {
        title: 'Thêm mới tuyến đường',
        data: [],
        btn_title: 'Lưu',
        shape: 'check',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(ImportTuyenduongComponent, tam);
    } else
      this.ser.showInfo('Chưa có quyền thêm mới!');
  }

  onAdd() {
    if (this.chkVaitroQuyen('permission_create')) {
      let tam = {
        title: 'Thêm mới tuyến đường',
        data: [],
        btn_title: 'Lưu',
        shape: 'check',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(ChitietTuyenduongComponent, tam);
    } else
      this.ser.showInfo('Chưa có quyền thêm mới!');
  }


  onEdit(e) {
    if (this.chkVaitroQuyen('permission_create')) {
      let tam = {
        title: 'Cập nhật tuyến đường',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      this.openDialog(ChitietTuyenduongComponent, tam);
    } else
      this.ser.showWarn('Chưa có quyền cập nhật!');
  }

  async onDelete(e) {



    var temp = {
      onOk: async () => {
        try {
          const res = await this.api.deleteTuyenDuong(e);
          if (res.code === 1) {
            this.ser.showSuccess('Xóa thành công!');
            this.refresh_Org();
          }
          else {
            this.ser.showWarn('Xóa không thành công!');
          }

        }
        catch (er) {
          this.ser.showError('Lỗi: ' + er);
        }
      }
    }


    this.openDialog(DialogXoaTuyenduongComponent, temp);

  }

  openDialog(t: any, s: any, deletePermissionId?: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result.data;
      if (t == ChitietTuyenduongComponent) {
        if (this.dialogResult) {
          this.refresh_Org();
        }
      }

      else if (t == ImportTuyenduongComponent) {
        if (this.dialogResult) {
          this.refresh_Org();
        }
      }
      else if (t == DialogXoaTuyenduongComponent) {
        if (this.dialogResult) {
          this.refresh_Org();
        }
      }
    });
  }

  exportData() {
    // var default_file_name = 'TUYENDUONG' + "_" + Date.now();
    // const req = new XMLHttpRequest();
    // req.open('GET', 'http://10.70.123.4:6868/import/api/road/getAll/export');

    // req.responseType = "blob";
    // req.setRequestHeader("Authorization", `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImNhbWVyYV9pZF9hcnIiOltdLCJpc1N1cGVyQWRtaW4iOnRydWUsImlzQWRtaW4iOmZhbHNlLCJpc19hY2NlcHQiOnRydWUsInRpbWVfYWNjZXB0IjoxNzAzMTUxNjI4MDg0LCJhY2NvdW50X2lzX25ldyI6MCwiYWNjb3VudF9wYXNzd29yZF9leHBpcmVkX2FmdGVyX2RheXMiOjI1OTIwMDAwMDAsIl9pZCI6IjVlZGUxNmI1ZDIxMTFmMmZlMWM1NDliYyIsImZ1bGxfbmFtZSI6IkFkbWluIiwiYWNjb3VudF9kZXBhcnRtZW50IjoiSVQyIiwiYWNjb3VudF9wb3NpdGlvbiI6IiIsImFjY291bnRfcGhvbmUiOiIiLCJhY2NvdW50X2VtYWlsIjoiYWRtaW5AYWljYW0udm5wdCIsImFjY291bnRfbmFtZSI6ImFkbWluIiwiYWNjb3VudF9ub3RlIjoiIiwiYWNjb3VudF9pbWFnZSI6IiIsImN1c3RvbWVyX2lkIjoiNWVlMDdmNzRjN2JjN2JkNmIzMzE1YjNiIiwiY3VzdG9tZXJfbmFtZSI6IkjDoCBO4buZaSIsImxhc3RfbG9naW4iOjE3MTExNjA4Mjk5MzUsImFjY291bnRfbGFzdF9wYXNzd29yZF9jaGFuZ2VfZGF0ZSI6MTcwMzE1MTYxMTgyOSwiYWRtaW5fdW5pdF9pZCI6InVuZGVmaW5lZCwifSwiaWF0IjoxNzExMzQ4NzYzLCJleHAiOjE3MTEzNzc1NjN9.dce_NOJyUMIto_ysY9BZTxkL2pow0446IcOtbZuV7Cg`);
    // req.onload = function (event) {
    //     var blob = req.response;
    //     var fileName = default_file_name; //if you have the fileName header available
    //     var link = document.createElement('a');
    //     link.href = window.URL.createObjectURL(blob);
    //     link.download = fileName;
    //     link.click();
    // };
    // req.send();


    let title = 'Danh sách tuyến đường';
    let columns = ['Tên đường', 'Số lượng camera', 'Đơn vị hành chính', 'Ghi chú'];
    let nameFile = "DANH_SACH_TUYEN_DUONG";

    let dataExport = [];

    this.orgName.forEach(e => {
      dataExport.push({
        'name': e.name,
        'soluongCamera': 0,
        'provinceName': e.provinceName,
        'description': e.description
      })
    })

    this.api.exportAsExcelFilerReportDossier(title, columns, dataExport, nameFile, 'Sheet1');



  }

}
