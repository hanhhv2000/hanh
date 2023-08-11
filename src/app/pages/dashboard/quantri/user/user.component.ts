import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { Subscription } from 'rxjs';
// import { ToastrService } from 'ngx-toastr';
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
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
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
  subscription: Subscription;
  loading: boolean = true;

  constructor(private auth: AuthService, private ser: ShareDataService,
    private api: ApiService, private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }


  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.refreshUsers();
    this.receiveChangeUser();
  }
  receiveChangeUser() {
    this.subscription = this.ser.subscribe('InsertUser', d => {
      // console.log(d)
      if (d) {
        this.refreshUsers();
      }
    })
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
    // console.log(str)
    if (str)
      return true;
    else
      return false;
  }
  async refreshUsers() {
    if (this.chkVaitroQuyen('user_select_multiple')) {
      const res = await this.api.getAllUsers(false);
      console.log(res.data)
      if (res.code == 1) {
        // this.data = res.data;
        let unq: any = [] = res.data;
        for (let i = 0; i < unq.length; i++) {
          if (unq[i].status === 'mở' || unq[i].status === true)
            unq[i].status = true;
          else
            unq[i].status = false;
          //   console.log(unq[i])
          await this.refreshGetUserName(unq[i].username);
          let r = this.userToName.rolePermissions.map(p => p.roleId);
          let t = [...new Set(r)];
          let arr = this.userToName.rolePermissions.map(obj => obj.roleDescription);
          let ar = [...new Set(arr)];
          let mang: any = [];
          for (let j = 0; j < t.length; j++) {
            mang.push({ roleId: t[j], roleDescription: ar[j] });
          }
          Object.assign(unq[i], { roleId: mang });
          //})
          //      console.log(unq[i]);
        }

        this.data = unq;
        // console.log(unq);
      }
    }
    else {
      this.ser.showWarn('Chưa được cấp quyền!');
      this.data = [];
    }
    this.loading = false;
  }
  async refreshGetUserName(username: string) {
    try {
      const res = await this.api.getUserByUsername(username);
      console.log(res)
      if (res.code == 1) {
        this.userToName = res.data;
      }
      //  console.log(this.userToName);
    }
    catch (e) {
      this.ser.showError(e);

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
      //   console.log(arr)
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
      this.ser.showWarn('Chưa được cấp quyền cập nhật người dùng!');
  }
  onAdd() {
    if (this.chkVaitroQuyen('user_create')) {
      let tam = {
        title: 'Thêm mới người dùng',
        data: [],
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(VaitroUserComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo người dùng!');
    // this.showWanrnInfo('Chưa được cấp quyền tạo người dùng!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('user_delete') && this.auth.userInfo.userId !== e.username) {
      this.openDialog(XacnhanComponent, e.username);
    }
    else
      this.ser.showWarn('Không được xóa người dùng :' + e.username)
  };
  async deleteUser(user: any) {
    try {
      const res = await this.api.deleteUser(user);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công : ' + user)
        this.refreshUsers();
      }
    }
    catch (e) {
      this.ser.showError(e);
    }


  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult.data;
      //  console.log(TheResult)
      if (t == VaitroUserComponent) {
        if (this.dialogResult) {
          this.refresh_Role();
        }
      } else if (t == XacnhanComponent) {
        if (this.dialogResult)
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
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  ngAfterViewInit() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      clrFilter.addEventListener('click', this.on_click.bind(this))
    }
  }
  on_click(e: any) {
    setTimeout(() => {
      const bodyElement = this.getBodyElement(this.elementRef.nativeElement);
      const tam = bodyElement.getElementsByClassName('datagrid-filter clr-popover-content ng-star-inserted');
      if (tam.length > 0) {
        const Vertical = tam[0].getElementsByTagName('input')[0];
        Vertical.setAttribute("placeholder", "Lọc");
        Vertical.setAttribute("aria-label", "Lọc");
      }
    }, 30);
  }
  getParentNode(node) {
    return this.renderer.parentNode(node);
  }
  getBodyElement(element) {
    let currentElement = element;
    while (this.getParentNode(currentElement) && this.getParentNode(currentElement).nodeName != 'HTML') {
      currentElement = this.getParentNode(currentElement)
    }
    return currentElement
  }

}
