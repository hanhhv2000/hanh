import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatServerComponent } from './capnhat-server/capnhat-server.component';

@Component({
  selector: 'app-server',
  templateUrl: './server.component.html',
  styleUrls: ['./server.component.css']
})
export class ServerComponent implements OnInit {
  data: any = [];
  dataFilter: any = [];
  loading: boolean = false;
  dialogResult: any
  userRole: any = [];
  orgList: any = [];
  currentOrg: any = [];
  subscription: Subscription;
  constructor(private auth: AuthService, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.GetAllServers();
    this.GetOrg();
    this.receiveChangeServer();
  }
  async GetOrg() {
    const res = await this.api.getAllOrganizations();
    //console.log(res);
    //  this.orgList = res.data;
    if (res.data.length > 0) {
      for (let i = 0; i < res.data.length; i++) {
        this.orgList.push({
          orgId: res.data[i].orgId,
          orgDescription: res.data[i].orgDescription,
          parentCode: res.data[i].parentCode,
        })
      }
    }

  }
  receiveChangeServer() {
    this.subscription = this.ser.subscribe('InsertServer', d => {
      console.log(d)
      if (d) {
        this.GetAllServers();
      }
    })
  }
  getOrgCurrent(id: any) {
    if (this.data.length > 0) {
      for (let i = 0; i < this.data.length; i++) {
        if (this.data[i].serverId === id) {
          return this.data[i].organizationList
        }
      }
    }
  }
  async GetAllServers() {
    this.data = [];
    // if (this.chkVaitroQuyen('camgroup_getall')) {
    const res = await this.api.getAllServers();
    if (res.code == 1) {
      this.data = res.data;
      //let tam: any = res.data;
      console.log(this.data);
    }

  }
  rowChange(e: any, id) {
    console.log(e, id)
    this.dataFilter = [];
    if (e)
      this.data.forEach(d => {
        if (d.serverId == id)
          this.dataFilter.push(d);
      });
    // this.dataFilter = this.data.filter(function (d) {
    //   return ;
    // });

    console.log(this.dataFilter)
  }
  chkVaitroQuyen(q: string) {
    let str = this.userRole.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  chkUserName(q: string) {
    //  let q = 'get_all_roles_pers';
    let str = this.data.find(x => x.username === q);
    console.log(str)
    if (str)
      return true;
    else
      return false;
  }
  onEdit(e) {
    if (this.chkVaitroQuyen('server_update')) {
      //   console.log(e);
      let tam = {
        title: 'Cập nhật máy chủ',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench',
        orgList: this.orgList,
        currentOrg: this.getOrgCurrent(e.serverId),
      }
      this.openDialog(CapnhatServerComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật máy chủ!');
    // });
  }
  onAdd() {
    if (this.chkVaitroQuyen('server_create')) {
      let tam = {
        title: 'Thêm mới server',
        data: [],
        //  prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle',
        orgList: this.orgList,
        currentOrg: [],
      }
      this.openDialog(CapnhatServerComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo mới!');
  }
  onDelete(e) {
    //  console.log(this.checkExistCameraInServer(e.serverId));
    if (!this.checkExistCameraInServer(e.serverId)) {
      if (this.chkVaitroQuyen('server_delete')) {
        this.openDialog(XacnhanComponent, e.serverId);
      }
      else
        this.ser.showWarn('Không cấp quyền xóa!  :' + e.serverId);
    } else
      this.ser.showInfo('Máy chủ : ' + e.serverId + ' đang có camera, không xóa được!');

  };
  checkExistCameraInServer(serverId: string) {
    let server = this.data.filter(d => d.serverId == serverId);
    //  console.log(server);
    if (server[0].cameraList.length > 0)
      return true;
    else
      return false;
  }
  async deleteServer(serverId: any) {
    if (this.chkVaitroQuyen('server_delete')) {
      try {
        const res = await this.api.deleteServers(serverId);
        if (res.code === 1) {
          this.ser.showSuccess('Xóa thành công máy chủ: ' + serverId);
          this.GetAllServers();
        }
      }
      catch (e) {
        this.ser.showError(e);
      }
    }
    else
      this.ser.showWarn('Chưa được cấp quyền xóa!');


  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult;
      console.log(TheResult);
      if (t == CapnhatServerComponent) {
        if (this.dialogResult == 'true') {
          this.GetAllServers();
        }
      } else if (t == XacnhanComponent) {
        if (TheResult)
          this.deleteServer(s);
      }
    });
  }
  // showSuccess(s: string) {
  //   this.toast.success(s, 'Thông báo', {
  //     tapToDismiss: true
  //   });
  // }
  // showError(s: string) {
  //   this.toast.error(s, 'Lỗi', {
  //     tapToDismiss: true
  //   });
  // }
  // showWarn(s: string) {
  //   this.toast.warning(s, 'Thông báo', {
  //     tapToDismiss: true
  //   });
  // }
  // showInfo(s: string) {
  //   this.toast.info(s, 'Thông báo', {
  //     tapToDismiss: true
  //   });
  // }
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
