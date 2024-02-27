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
  @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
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
  tam: any = [];
  userTam: any = [];
  status: boolean;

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
      if (d) {
        this.refreshUsers();
      }
    })
  }
  chkVaitroQuyen(q: string) {
    let str = this.userRole.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  chkUserName(q: string) {
    let str = this.data.find(x => x.username === q);
    if (str)
      return true;
    else
      return false;
  }
  async refreshUsers() {
    if (this.chkVaitroQuyen('user_select_multiple')) {
      const res = await this.api.getAllUsers(false);
      if (res.code == 1) {
        let unq: any = [] = res.data;
        for (let i = 0; i < unq.length; i++) {
          if (unq[i].status === 'mở' || unq[i].status === true)
            unq[i].status = true;
          else
            unq[i].status = false;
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
        }
        this.data = unq;
        this.userTam = unq;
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
      if (res.code == 1) {
        this.userToName = res.data;
      }
    }
    catch (e) {
      this.ser.showError(e);
    }
  }
  loadData() {
    this.data = this.onCreateArr(this.userRole);
  }
  onCreateArr(myarr: any) {
    let arrTam: any = [];
    let r = myarr.map(p => p.username);
    let unq = [...new Set(r)];
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.username === d;
      });
      var groups = arr.reduce((obj, item, index) => {
        obj[item.username] = obj[item.username] || [];
        obj[item.username].push({ idx: index + 1, roleId: item.roleId, roleDescription: item.roleDescription });
        return obj;
      }, {});
      var myArray = Object.keys(groups).map(function (key) {
        return { username: key, roleId: groups[key] };
      });
      Object.assign(myArray[0], { name: arr[0].name }, { email: arr[0].email }, { phoneNumber: arr[0].phoneNumber },
        { birthday: arr[0].birthday }, { orgId: arr[0].orgId }, { status: arr[0].status === 'mở' ? true : false });
      arrTam = arrTam.concat(myArray);
    })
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
        shape: 'check',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(VaitroUserComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo người dùng!');
    // this.showWanrnInfo('Chưa được cấp quyền tạo người dùng!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('user_delete') && this.auth.userInfo.userId !== e.username) {
      this.openDialog(XacnhanComponent, 'người dùng' + e.username, e.username);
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
  openDialog(t: any, s: any, deleteID?:any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult.data;
      if (t == VaitroUserComponent) {
        if (this.dialogResult) {
          this.refresh_Role();
        }
      } else if (t == XacnhanComponent) {
        if (this.dialogResult)
        {
          if(deleteID!=null)
          this.deleteUser(deleteID);
          else
          this.deleteUser(s);
        }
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
    this.getElement();
  }
  getElement() {
    let clrRow: any;
    let clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    setTimeout(() => {
      clrRow = clrVerticalNav.getElementsByTagName('clr-dg-row');
      if (clrRow.length > 0) {
        for (let i = 0; i < clrRow.length; i++) {
          const btn0 = clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[0];
          const dBtn0 = btn0.getElementsByTagName("cds-icon")[0];
          dBtn0.setAttribute('title', 'Chọn');
          const btn1 = clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[1];
          const dBtn1 = btn1.getElementsByTagName("cds-icon")[0];
          const e = dBtn1.getAttribute('direction');
          if (e == 'right')
            dBtn1.setAttribute('title', 'Mở');
          btn1.addEventListener('click', this.onClickButton.bind(this));
        }
      }
    }, 2000);
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      clrFilter.addEventListener('click', this.on_click.bind(this))
    }
  }
  onClickButton(e) {
    const a = e.target.parentElement;
    const dBtn0 = a.getElementsByTagName("cds-icon")[0];
    const ie = dBtn0.getAttribute('direction');
    if (ie == 'left') {
      dBtn0.setAttribute('title', 'Đóng');
      const clrVerticalNav1 = this.verticalNavChildren1.first.nativeElement;
      const clrVerticalFilter1 = clrVerticalNav1.getElementsByTagName('clr-dg-filter');
      for (let i = 0; i < clrVerticalFilter1.length; i++) {
        const clrFilter1 = clrVerticalFilter1[i].getElementsByTagName('button')[0];
        clrFilter1.addEventListener('click', this.on_click.bind(this))
      }
    } else
      dBtn0.setAttribute('title', 'Mở');
  }
  on_click(e: any) {
    setTimeout(() => {
      const bodyElement = this.getBodyElement(this.elementRef.nativeElement);
      const tam = bodyElement.getElementsByClassName('datagrid-filter clr-popover-content ng-star-inserted');
      if (tam.length > 0) {
        const Vertical = tam[0].getElementsByTagName('input')[0];
        const clrFilter1 = tam[0].getElementsByTagName('button')[0];
        Vertical.setAttribute("placeholder", "Lọc");
        Vertical.setAttribute("aria-label", "Lọc");
        clrFilter1.setAttribute("style", "font-size: .0rem;");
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
  toggleSelection(e) {
    let t: boolean = e.target.value == 'true' ? true : false;
    if (e.target.checked) {
      if (this.tam.length < 2) {
        this.tam.push(t);
      }
    }
    else {
      const index: number = this.tam.indexOf(t);
      if (index !== -1) {
        this.tam.splice(index, 1);
      }
    }
    this.getElementFilter(e, this.tam.length);
    if (this.tam.length == 0) {
      this.data = this.userTam;
    }
    else
      this.data = this.userTam.filter(d => this.tam.includes(d.status));
  }
  getElementFilter(e: any, num: number) {
    const eFilter = e.target.parentElement.parentElement.id;
    let clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      const b = clrFilter.getAttribute('aria-controls');

      if (eFilter === b) {
        const dBtn1 = clrFilter.getElementsByTagName("cds-icon")[0];
        if (num !== 0)
          dBtn1.setAttribute('shape', 'filter-grid-circle');
        else
          dBtn1.setAttribute('shape', 'filter-grid');
      }
    }
  }
}
