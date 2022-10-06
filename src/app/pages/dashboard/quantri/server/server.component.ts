import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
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
  constructor(private auth: AuthService, private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.GetAllServers();
  }

  async GetAllServers() {
    this.data = [];
    // if (this.chkVaitroQuyen('camgroup_getall')) {
    const res = await this.api.getAllServers();
    if (res.code == 1) {
      this.data = res.data;
      let tam: any = res.data;
      // for (let i = 0; i < tam.length; i++) {
      //   let s = tam[i].cameraList;
      //   if (s.length > 0) {

      //     for (let j = 0; j < s.length; j++) {
      //       Object.assign(s[j], { idx: j + 1 });
      //       // console.log(s)
      //     }
      //   }
      //   // let r = {
      //   //   cameraList: s,
      //   //   camGroupId: tam[i].camGroupId,
      //   //   camGroupName: tam[i].camGroupName,
      //   //   camGroupDescription: tam[i].camGroupDescription,
      //   //   createdOn: tam[i].createdOn
      //   // }
      //   //  Object.assign(unq[i], { roleId: t[0], roleDescription: ar[0] });
      //   //})
      //   this.data.push(r);
      // }
      //     this.data = this.onCreateArr(unq);
      console.log(tam)
    }
    //  console.log(this.data)
    // }
    // else {
    //   this.ser.showWarn('Chưa được cấp quyền!');
    //   this.data = [];
    // }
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

    if (this.chkVaitroQuyen('user_info_update') && this.chkVaitroQuyen('user_org_update')) {
      //   console.log(e);
      let tam = {
        title: 'Cập nhật người dùng',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      // this.openDialog(VaitroUserComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật người dùng!');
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
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatServerComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo mới!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('user_delete') && this.auth.userInfo.userId !== e.username) {
      //let tam  = this.auth.userRoles;
      // this.openDialog(XacnhanComponent, e.username);
    }
    else
      this.ser.showWarn('Không được xóa người dùng :' + e.username);
  };
  async deleteUser(user: any) {
    try {
      const res = await this.api.deleteUser(user);
      if (res.code === 1) {

        this.ser.showSuccess('Xóa thành công đơn vị: ' + user);
      }
    }
    catch (e) {

      this.ser.showError(e);
    }


  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult;
      console.log(TheResult)
      // if (t == VaitroUserComponent) {
      //   //  if (this.dialogResult) {
      //   this.refresh_Role();
      //   //   }
      // } else if (t == XacnhanComponent) {
      //   if (TheResult)
      //     this.deleteUser(s);
      // }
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

}
