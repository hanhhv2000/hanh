import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { Preset } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { ShareDataService } from '../../../share-data.service';
import { CapnhatDonviComponent } from './capnhat-donvi/capnhat-donvi.component';

@Component({
  selector: 'app-donvi',
  templateUrl: './donvi.component.html',
  styleUrls: ['./donvi.component.css']
})
export class DonviComponent implements OnInit {
  @ViewChild(CapnhatDonviComponent) modalCapnhatDonvi: CapnhatDonviComponent;
  @ViewChild(XacnhanComponent) modalXacnhan: XacnhanComponent;
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  title = "Thông tin đơn vị";
  thisIsTheResult = true;
  orgName: any = [];
  Preset: Preset;
  selected: any = [];
  options = true;
  dialogResult: string;
  prCode: any = [];
  pCode: any = [];
  search: string = '';
  subscription: Subscription;
  userRole: any = [];
  loading: boolean = true;


  constructor(private ser: ShareDataService, private api: ApiService,
    private auth: AuthService,
    private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    this.ser.transferData("Admin", true);
    this.userRole = this.auth.userRoles;
    this.refresh_Org();
    // this.ser.transferData('')
    // this.ser.transferData('Live', true);
    // this.receiveChangeDonvi();
  }
  onMessageChange(e: any) {

  }
  receiveChangeDonvi() {
    this.subscription = this.ser.subscribe('InsertDonvi', d => {
      // console.log(d)
      if (d) {
        this.refresh_Org();
      }
    })
  }
  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    // console.log(res.data);
    this.orgName = res.data;// res['data'];
    this.orgName.forEach(el => {
      if (el.status == 'hoạt động') {
        el.status = true;
      }
      else {
        el.status = false;
      }
      this.prCode.push(el.parentCode);
    });

    this.pCode = this.prCode.filter(this.onlyUnique);
    this.pCode.sort();
    this.pCode.reverse();
    // console.log(this.pCode);
    this.loading = false;
  }
  async deleteOrg(orgId: any) {

    try {
      const res = await this.api.deleteOrganization(orgId);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công đơn vị: ' + orgId);
        this.refresh_Org();
      } else
        this.ser.showWarn('Lỗi: ' + res.msg);
    }
    catch (e) {
      this.ser.showError('Lỗi: ' + e);
    }
  }
  onDelete(e) {
    //console.log(e);
    if (this.chkVaitroQuyen('org_delete')) {
      this.openDialog(XacnhanComponent, e.orgId);
    }
    else
      this.ser.showWarn('Chưa có quyền xóa!');
  };
  onlyUnique(value, index, self) {
    if (value !== '')
      return self.indexOf(value) === index;
  }
  onMsgChange(item: any) {
    if (item) {
      this.refresh_Org();
    }
  }
  onEdit(e) {
    // console.log(e);
    if (this.chkVaitroQuyen('org_create')) {
      let tam = {
        title: 'Cập nhật đơn vị',
        data: e,
        prCode: this.pCode,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      this.openDialog(CapnhatDonviComponent, tam);
    } else
      this.ser.showWarn('Chưa có quyền cập nhật!');
  }
  onAdd() {
    if (this.chkVaitroQuyen('org_create')) {
      let tam = {
        title: 'Thêm mới đơn vị',
        data: [],
        prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatDonviComponent, tam);
    }
    else
      this.ser.showWarn('Chưa có quyền tạo mới!');
  }
  chkVaitroQuyen(q: string) {
    let str = this.userRole.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  selectionChanged(e) {

  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result.data;
      //console.log(result);
      if (t == XacnhanComponent) {
        if (this.dialogResult)
          this.deleteOrg(s);
      }
      if (t == CapnhatDonviComponent) {
        if (this.dialogResult)
          this.refresh_Org();
      }
    });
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
