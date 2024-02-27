import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatQuyenComponent } from './capnhat-quyen/capnhat-quyen.component';

@Component({
  selector: 'app-quyen',
  templateUrl: './quyen.component.html',
  styleUrls: ['./quyen.component.css']
})
export class QuyenComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  title = "Thông tin đơn vị";
  thisIsTheResult = true;
  perName: any = [];
  userRole: any = [];
  selected: any = [];
  options = true;
  dialogResult: string;
  prCode: any = [];
  pCode: any = [];
  search: string = '';
  subscription: Subscription;
  loading: boolean = true;
  constructor(private auth: AuthService, private ser: ShareDataService,
    private api: ApiService, private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.refresh_Per();
    this.receiveChangeQuyen();
  }
  async refresh_Per() {
    const res = await this.api.getAllPermissions();
    this.perName = res.data;
    this.loading = false;
  }
  receiveChangeQuyen() {
    this.subscription = this.ser.subscribe('InsertQuyen', d => {
      if (d) {
        this.refresh_Per();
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
  async deletePer(perId: any) {
    try {
      const res = await this.api.deletePermission(perId);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công quyền: ' + perId);
        this.refresh_Per();
      } else {
        this.ser.showInfo('Xóa không thành công, ' + res.msg)
      }
    }
    catch (e) {
      this.ser.showError('Lỗi: ' + e);
    }

  }
  onDelete(e) {
    if (this.chkVaitroQuyen('permission_delete')) {
      this.openDialog(XacnhanComponent, 'quyền ' + e.permissionId, e.permissionId);
    } else
      this.ser.showInfo('Chưa có quyền xóa!');
  };
  onlyUnique(value, index, self) {
    if (value !== '')
      return self.indexOf(value) === index;
  }
  onMsgChange(item: any) {
    if (item) {
      this.refresh_Per();
    }
  }
  onEdit(e) {
    if (this.chkVaitroQuyen('permission_update')) {
      let tam = {
        title: 'Cập nhật quyền',
        data: e,
        //prCode: this.pCode,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      this.openDialog(CapnhatQuyenComponent, tam);
    } else
      this.ser.showInfo('Chưa có quyền cập nhật!');
  }
  onAdd() {
    if (this.chkVaitroQuyen('permission_create')) {
      let tam = {
        title: 'Thêm mới quyền',
        data: [],
        btn_title: 'Lưu',
        shape: 'check',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatQuyenComponent, tam);
    } else
      this.ser.showInfo('Chưa có quyền thêm mới!');
  }
  selectionChanged(e) {

  }
  openDialog(t: any, s: any, deletePermissionId?: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result.data;
      if (t == XacnhanComponent) {
        if (this.dialogResult) {
          if (deletePermissionId != undefined)
            this.deletePer(deletePermissionId)
          else this.deletePer(s);
        }
      }

      if (t == CapnhatQuyenComponent) {
        if (this.dialogResult)
          this.refresh_Per();
      }
    });
  }
  ngAfterViewInit() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    setTimeout(() => {
      const clrRow = clrVerticalNav.getElementsByTagName('clr-dg-row');
      if (clrRow.length > 0) {
        for (let i = 0; i < clrRow.length; i++) {
          const btn0 = clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[0];
          const dBtn0 = btn0.getElementsByTagName("cds-icon")[0];
          dBtn0.setAttribute('title', 'Chọn');
        }
      }
    }, 300);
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
