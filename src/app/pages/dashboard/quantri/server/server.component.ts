import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-server',
  templateUrl: './server.component.html',
  styleUrls: ['./server.component.css']
})
export class ServerComponent implements OnInit {
  data: any = [];
  loading: boolean = false;
  dialogResult: any
  userRole: any = [];
  constructor(private auth: AuthService, private ser: ShareDataService, private api: ApiService, private toast: ToastrService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {

  }
  chkVaitroQuyen(q: string) {
    //  let q = 'get_all_roles_pers';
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
      this.showWarn('Chưa được cấp quyền cập nhật người dùng!');
    // });
  }
  onAdd() {
    if (this.chkVaitroQuyen('user_create')) {
      let tam = {
        title: 'Thêm mới người dùng',
        data: [],
        //  prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      //   this.openDialog(VaitroUserComponent, tam);
    } else
      this.showWarn('Chưa được cấp quyền tạo người dùng!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('user_delete') && this.auth.userInfo.userId !== e.username) {
      //let tam  = this.auth.userRoles;
      // this.openDialog(XacnhanComponent, e.username);
    }
    else
      this.showWarn('Không được xóa người dùng :' + e.username)
  };
  async deleteUser(user: any) {
    try {
      const res = await this.api.deleteUser(user);
      if (res.code === 1) {
        this.toast.success('Xóa thành công đơn vị: ' + user, 'Thông báo', {
          tapToDismiss: true
        });
        // this.refreshUsers();
      }
    }
    catch (e) {
      this.toast.error('Lỗi: ' + e, 'Lỗi', {
        tapToDismiss: true
      });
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
  showInfo(s: string) {
    this.toast.info(s, 'Thông báo', {
      tapToDismiss: true
    });
  }

}
