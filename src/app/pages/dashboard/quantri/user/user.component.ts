import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { VaitroUserComponent } from './vaitro-user/vaitro-user.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  state: any = null;
  name = 'Angular';
  default = true;
  rowsSelected = [];
  data = [];
  dataRoles: any = [];
  test = true;
  dialogResult: any;
  userRole: any;
  allUsers: any = [];
  roles: any = [];
  userToName: any;

  constructor(private auth: AuthService, private ser: ShareDataService, private api: ApiService, private toast: ToastrService, private _clrDialogService: ClrDialogService) { }
  loading = false;

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.refreshUsers();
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
  async refreshUsers() {
    if (this.chkVaitroQuyen('user_select_multiple')) {
      const res = await this.api.getAllUsers(false);
      if (res.code == 1) {
        // this.data = res.data;
        let unq: any = [] = res.data;
        for (let i = 0; i < unq.length; i++) {
          await this.refreshGetUserName(unq[i].username);
          let r = this.userToName.rolePermissions.map(p => p.roleId);
          let t = [...new Set(r)];
          let arr = this.userToName.rolePermissions.map(obj => obj.roleDescription);
          let ar = [...new Set(arr)];
          Object.assign(unq[i], { roleId: t[0], roleDescription: ar[0] });
          //})
        }
        this.data = this.onCreateArr(unq);

      }
    }
    else {
      this.showWanrnInfo('Chưa được cấp quyền!');
      this.data = [];
    }
  }
  async refreshGetUserName(username: string) {
    try {
      const res = await this.api.getUserByUsername(username);
      //   console.log(res)
      if (res.code == 1) {
        this.userToName = res.data;

        //this.data = this.onCreateArr(this.allUserRole);
      }
      //  console.log(this.roleToId);
    }
    catch (e) {
      this.toast.error('Lỗi: ' + e, 'Lỗi', {
        tapToDismiss: true
      })
    }
  }
  loadData() {
    this.data = this.onCreateArr(this.userRole);

  }
  onCreateArr(myarr: any) {
    // console.log(myarr)
    let arrTam: any = [];
    let r = myarr.map(p => p.username);
    let unq = [...new Set(r)];
    //  console.log(unq)
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.username === d;
      });
      // console.log(arr)
      var groups = arr.reduce((obj, item, index) => {
        //  console.log(item.roleId, item.name);
        obj[item.username] = obj[item.username] || [];
        obj[item.username].push({ idx: index + 1, roleId: item.roleId, roleDescription: item.roleDescription });
        //obj[item.roleDescription]
        //   console.log(obj);
        return obj;
      }, {});
      //console.log(groups);
      var myArray = Object.keys(groups).map(function (key) {
        return { username: key, roleId: groups[key] };
      });


      Object.assign(myArray[0], { name: arr[0].name }, { email: arr[0].email }, { phoneNumber: arr[0].phoneNumber },
        { birthday: arr[0].birthday }, { orgId: arr[0].orgId }, { status: arr[0].status === 'mở' ? true : false });
      //   console.log(myArray);
      //this.dataRoles = [...arrTam, ...myArray];
      arrTam = arrTam.concat(myArray);
    })

    // console.log(arrTam);
    return arrTam;

  }

  clearData() {
    this.data = [];
  }

  loadNewData() {
    this.loadData();
  }

  trackItem(index: number, item: any) {
    return item.id;
  }

  getItem() {
    console.log('here');
    return {
      test: 'test'
    };
  }
  onDetailOpen(event: any) {
  }

  allowDelete() {
    return this.rowsSelected.length;
  }
  deleteSelected() {
    this.data = this.data.filter((d) => {
      return !(this.rowsSelected.find(id => id === d.id));
    });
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
      this.openDialog(VaitroUserComponent, tam);
    }
    else
      this.showWanrnInfo('Chưa được cấp quyền cập nhật người dùng!');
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
      this.openDialog(VaitroUserComponent, tam);
    } else
      this.showWanrnInfo('Chưa được cấp quyền tạo người dùng!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('user_delete') && this.auth.userInfo.userId !== e.username) {
      //let tam  = this.auth.userRoles;
      this.openDialog(XacnhanComponent, e.username);
    }
    else
      this.showWanrnInfo('Không được xóa người dùng :' + e.username)
  };
  async deleteUser(user: any) {
    try {
      const res = await this.api.deleteUser(user);
      if (res.code === 1) {
        this.toast.success('Xóa thành công đơn vị: ' + user, 'Thông báo', {
          tapToDismiss: true
        });
        this.refreshUsers();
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
      if (t == VaitroUserComponent) {
        //  if (this.dialogResult) {
        this.refresh_Role();
        //   }
      } else if (t == XacnhanComponent) {
        if (TheResult)
          this.deleteUser(s);
      }
    });
  }
  refresh_Role() {
    this.loading = true;
    if (this.chkVaitroQuyen('get_all_roles_pers')) {
      this.refreshUsers();
    } else
      this.loadData();

    this.loading = false;
  }
  showWanrnInfo(s: string) {
    this.toast.warning(s, 'Thông báo', {
      tapToDismiss: true
    })
  }

}
