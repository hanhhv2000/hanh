import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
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
  allUserRole: any = [];
  roles: any = [];
  roleToId: any;
  subscription: Subscription;
  loading: boolean = false;

  constructor(private auth: AuthService, private ser: ShareDataService,
    private api: ApiService,
    private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }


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
      if (d) {
        this.refresh_Role();
      }
    })
  }
  async refreshRoles() {
    this.loading = true;
    const res = await this.api.getAllRolesPermissions();
    if (res.code == 1) {
      this.allUserRole = res.data;
      this.data = this.onCreateArr(this.allUserRole);
    }
    this.loading = false;
  }
  async refreshGetRoleId(RoleId: string) {
    try {
      const res = await this.api.getRolesToId(RoleId);
      if (res.code == 1) {
        this.roleToId = res.data;
      }
    }
    catch (e) {
      this.ser.showError('Lỗi: ' + e);
    }
  }
  loadData() {

    this.data = this.onCreateArr(this.userRole);
  }
  onCreateArr(myarr: any) {

    let arrTam: any = [];
    let r = myarr.map(p => p.roleId);
    let unq = [...new Set(r)];
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.roleId === d;
      });
      var groups = arr.reduce(function (obj, item, index) {
        obj[item.roleId] = obj[item.roleId] || [];
        obj[item.roleId].push({ permissionId: item.permissionId, permissionDescription: item.permissionDescription });
        return obj;
      }, {});
      var myArray = Object.keys(groups).map(function (key) {
        return { roleId: key, permissionId: groups[key] };
      });
      Object.assign(myArray[0], { roleDescription: arr[0].roleDescription });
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
    console.log('here');
    return {
      test: 'test'
    };
  }
  onDetailOpen(event: any) {
    console.log(event)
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
        shape: 'check',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatVaitroComponent, tam);
    } else
      this.ser.showInfo('Chưa được cấp quyền tạo vai trò!');
  }
  onDelete(e) {
    if (this.chkVaitroQuyen('role_delete')) {
      this.openDialog(XacnhanComponent, 'vai trò ' + e.roleId, e.roleId);
    } else {
      this.ser.showInfo('Chưa được cấp quyền xóa!')
    }
  };
  async deleteRole(roleId: any) {
    try {
      const res = await this.api.deleteRole(roleId);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công vai trò: ' + roleId);
        this.refresh_Role();
      }
      else {
        this.ser.showWarn('Xóa không thành công : ' + res.msg);
      }
    }
    catch (e) {
      this.ser.showError('Lỗi: ' + e);
    }
  }
  openDialog(t: any, s: any, deleteID?: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult.data;
      if (t == CapnhatVaitroComponent) {
        if (this.dialogResult) {
          this.refresh_Role();
        }
      } else if (t == XacnhanComponent) {
        if (this.dialogResult) {
          if (typeof deleteID !== 'undefined')
            this.deleteRole(deleteID);
          else
            this.deleteRole(s);
        }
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
  ngAfterViewInit() {
    this.getElement();
  }
  getElement() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    setTimeout(() => {
      const clrRow = clrVerticalNav.getElementsByTagName('clr-dg-row');
      if (clrRow.length > 0) {
        for (let i = 0; i < clrRow.length; i++) {
          const btn0 = clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[0];
          const dBtn0 = btn0.getElementsByTagName("cds-icon")[0];
          dBtn0.setAttribute('title', 'Chọn');
          const btn1 = clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[1];
          const cBtn1 = btn1.getAttribute('aria-expanded');
          const dBtn1 = btn1.getElementsByTagName("cds-icon")[0];
          const e = dBtn1.getAttribute('direction');
          if (e == 'right')
            dBtn1.setAttribute('title', 'Mở');
          btn1.addEventListener('click', this.onClickButton.bind(this));
        }
      }
    }, 500);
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
