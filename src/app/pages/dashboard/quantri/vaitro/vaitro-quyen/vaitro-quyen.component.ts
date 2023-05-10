import { Component, OnInit } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatVaitroComponent } from '../capnhat-vaitro/capnhat-vaitro.component';

@Component({
  selector: 'app-vaitro-quyen',
  templateUrl: './vaitro-quyen.component.html',
  styleUrls: ['./vaitro-quyen.component.css']
})
export class VaitroQuyenComponent implements OnInit {
  state: any = null;
  name = 'Angular';
  default = true;
  rowsSelected = [];
  data = [];
  dataRoles: any = [];
  test = true;
  dialogResult: any;
  userRole: any;
  allUserRole: any = [];
  roles: any = [];
  roleToId: any;
  subscription: Subscription;

  constructor(private auth: AuthService, private ser: ShareDataService, private api: ApiService, private toast: ToastrService, private _clrDialogService: ClrDialogService) { }
  loading = false;

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.refresh_Role();
    this.receiverVaitro();
  }
  chkVaitroQuyen(q: string) {
    //  let q = 'get_all_roles_pers';
    let str = this.userRole.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  receiverVaitro() {
    this.subscription = this.ser.subscribe('InsertVaitro', d => {
      //   console.log(d)
      if (d) {
        this.refresh_Role();
      }
    })
  }
  async refreshRoles() {
    const res = await this.api.getAllRolesPermissions();
    if (res.code == 1) {
      this.allUserRole = res.data;
      this.data = this.onCreateArr(this.allUserRole);
    }
    // console.log(this.data)
  }
  async refreshGetRoleId(RoleId: string) {
    try {
      const res = await this.api.getRolesToId(RoleId);
      //   console.log(res)
      if (res.code == 1) {
        this.roleToId = res.data;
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
    let r = myarr.map(p => p.roleId);
    let unq = [...new Set(r)];
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.roleId === d;
      });
      //console.log(arr)
      var groups = arr.reduce(function (obj, item, index) {
        //  console.log(item.permissionId)
        obj[item.roleId] = obj[item.roleId] || [];
        // obj[item.roleId].push({ idx: index + 1, permissionId: item.permissionId, permissionDescription: item.permissionDescription });
        obj[item.roleId].push({ permissionId: item.permissionId, permissionDescription: item.permissionDescription });
        //obj[item.roleDescription]
        return obj;
      }, {});
      var myArray = Object.keys(groups).map(function (key) {
        return { roleId: key, permissionId: groups[key] };
      });
      //  console.log(myArray);
      Object.assign(myArray[0], { roleDescription: arr[0].roleDescription });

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
    // setTimeout(() => {
    this.refreshGetRoleId(e.roleId).then(re => {
      let isDefault = this.roleToId.isDefault;
      Object.assign(e, { isDefault: isDefault });
      if (this.chkVaitroQuyen('role_update')) {
        //   console.log(e);
        let tam = {
          title: 'Cập nhật vai trò',
          data: e,
          btn_title: 'Đồng ý',
          shape: 'storage',
          shapeTitle: 'wrench'
        }
        this.openDialog(CapnhatVaitroComponent, tam);
      }
      else
        this.ser.showInfo('Chưa được cấp quyền cập nhật vai trò!')
    });
  }
  onAdd() {
    if (this.chkVaitroQuyen('role_create')) {
      let tam = {
        title: 'Thêm mới vai trò',
        data: [],
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatVaitroComponent, tam);
    } else
      this.ser.showInfo('Chưa được cấp quyền tạo vai trò!');
  }
  onDelete(e) {
    //console.log(e);
    if (this.chkVaitroQuyen('role_delete')) {
      this.openDialog(XacnhanComponent, e.roleId);
    } else {
      this.ser.showInfo('Chưa được cấp quyền xóa!')
    }
  };
  async deleteRole(roleId: any) {
    try {
      const res = await this.api.deleteRole(roleId);
      //  console.log(res)
      if (res.code === 1) {
        this.toast.success('Xóa thành công đơn vị: ' + roleId, 'Thông báo', {
          tapToDismiss: true
        });
        this.refresh_Role();
      }
      else {
        this.toast.warning(res.msg, 'Thông báo', {
          tapToDismiss: true
        });
      }
    }
    catch (e) {
      this.toast.error('Lỗi: ' + e, 'Lỗi', {
        tapToDismiss: true
      });
    }
  }
  openDialog(t: any, s: any) {
    // console.log(t, s);
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult.data;
      console.log(TheResult)
      if (t == CapnhatVaitroComponent) {
        if (this.dialogResult) {
          this.refresh_Role();
        }
      } else if (t == XacnhanComponent) {
        if (this.dialogResult)
          this.deleteRole(s);
      }
    });
  }
  refresh_Role() {
    this.loading = true;
    if (this.chkVaitroQuyen('get_all_roles_pers')) {
      this.refreshRoles();
    } else
      this.loadData();

    this.loading = false;
  }
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
