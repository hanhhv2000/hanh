import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { CapnhatQuyenComponent } from '../vaitro/quyen/capnhat-quyen/capnhat-quyen.component';
import { ClrDialogService } from 'clr-dialog';
import { ChitietMediaApplicationComponent } from './chitiet-media-application/chitiet-media-application/chitiet-media-application.component';


@Component({
  selector: 'app-media-application',
  templateUrl: './media-application.component.html',
  styleUrls: ['./media-application.component.css']
})
export class MediaApplicationComponent implements OnInit {
  
  dataLog: any = [];
  result: any;
  selected: any;
  userRole: any = [];
  dialogResult: any;
  loading: boolean = true;
  orgName: any = [];
  status: boolean;

  constructor(private api: ApiService, private auth: AuthService, private ser: ShareDataService, private _clrDialogService: ClrDialogService
  ) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    if (this.chkVaitroQuyen('log')) {
      this.loadData();
    } else
      this.ser.showWarn('Chưa được cấp quyền !');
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

  onAdd() {
    if (this.chkVaitroQuyen('permission_create')) {
      let tam = {
        title: 'Thêm mới media application',
        data: [],
        btn_title: 'Lưu',
        shape: 'check',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(ChitietMediaApplicationComponent, tam);
    } else
      this.ser.showInfo('Chưa có quyền thêm mới!');
  }

  openDialog(t: any, s: any, deletePermissionId?: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result.data;
      // if (t == XacnhanComponent) {
      //   if (this.dialogResult) {
      //     if (deletePermissionId != undefined)
      //       this.deletePer(deletePermissionId)
      //     else this.deletePer(s);
      //   }
      // }

      // if (t == CapnhatQuyenComponent) {
      //   if (this.dialogResult)
      //     this.refresh_Per();
      // }
    });
  }

}
