import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { LogchitietComponent } from './logchitiet/logchitiet.component';

@Component({
  selector: 'app-log',
  templateUrl: './log.component.html',
  styleUrls: ['./log.component.css']
})
export class LogComponent implements OnInit {
  dataLog: any = [];
  result: any;
  selected: any;
  userRole: any = [];
  dialogResult: any;
  constructor(private api: ApiService, private ser: ShareDataService,
    private auth: AuthService,
    private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    if (this.chkVaitroQuyen('log')) {
      this.loadData();
    } else
      this.ser.showWarn('Chưa được cấp quyền !');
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
          createdOn: d.createdOn,//this.ser.formatDate(d.createdOn),
          endedOn: d.endedOn, // this.ser.formatDate(d.endedOn),
        }))
        // this.refreshCam();
      }
    } catch (e) {
      this.ser.showError(e);
    }
  }

  setLog() {

  }

  selectionChanged(e) {


  }
  onDelete(e) {
    this.ser.showInfo('Chưa năng này chưa có!');
  }
  onSearch() {

  };
  onEdit(e) {
    //  console.log(e);
    // this.loadChiTiet(e.sessionId);
    // }
    if (this.chkVaitroQuyen('log')) {
      let tam = {
        title: 'Chi tiết nhật ký theo session',
        data: e.sessionId,
        // prCode: this.pCode,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      this.openDialog(LogchitietComponent, tam);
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
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      console.log('kq: ' + result);
      // if (t == XacnhanComponent) {
      //   this.deleteOrg(s);
      // }
      // if (this.dialogResult) {
      //   this.refresh_Org();
      // }
    });
  }

}
