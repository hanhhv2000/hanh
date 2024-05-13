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
  status: boolean;
  orgTam: any = [];
  tam: any = [];


  constructor(private ser: ShareDataService, private api: ApiService,
    private auth: AuthService,
    private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    this.ser.transferData("Admin", true);
    this.userRole = this.auth.userRoles;
    this.refresh_Org();
  }
  onMessageChange(e: any) {

  }
  receiveChangeDonvi() {
    this.subscription = this.ser.subscribe('InsertDonvi', d => {
      if (d) {
        this.refresh_Org();
      }
    })
  }
  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    this.orgName = res.data;// res['data'];
    this.orgTam = res.data;
    this.orgName.forEach(el => {
      if (el.status == 'hoạt động') {
        el.status = true;
        this.prCode.push(el.orgId);
        this.prCode.push(el.parentCode);
      }
      else {
        el.status = false;
      }

    });
    this.pCode = this.prCode.filter(this.onlyUnique);
    this.pCode.sort();
    this.pCode.reverse();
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

    if (this.chkVaitroQuyen('org_create')) {
      //let nd = this.auth.userInfo.orgId;
      let tam = {
        title: 'Cập nhật đơn vị',
        data: e,
        prCode: this.pCode.filter((c: any) => !c.includes(e.orgId)),
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench',
        org: this.orgTam
      }
      this.openDialog(CapnhatDonviComponent, tam);
    } else
      this.ser.showWarn('Chưa có quyền cập nhật!');
  }
  onAdd() {
    let pOrg;
    let temp = this.orgTam.filter(el => el.orgId == this.auth.userInfo.orgId);
    if (temp[0].parentCode !== '')
      pOrg = this.pCode.filter(i => i !== temp[0].parentCode);
    else
      pOrg = this.pCode;
    if (this.chkVaitroQuyen('org_create')) {
      let tam = {
        title: 'Thêm mới đơn vị',
        data: [],
        prCode: pOrg,
        btn_title: 'Lưu',
        shape: 'check',
        shapeTitle: 'plus-circle',
        org: this.orgTam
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
        const clrFilter1 = tam[0].getElementsByTagName('button')[0];
        clrFilter1.setAttribute("style", "font-size: .0rem;");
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
  toggleSelection(e) {
    let t: boolean = e.target.value == 'true' ? true : false;
    if (e.target.checked) {
      if (this.tam.length < 2)
        this.tam.push(t);
    }
    else {
      const index: number = this.tam.indexOf(t);
      if (index !== -1) {
        this.tam.splice(index, 1);
      }
    }
    this.getElementFilter(e, this.tam.length);
    if (this.tam.length == 0 || this.tam.length == 2)
      this.orgName = this.orgTam;
    else
      this.orgName = this.orgTam.filter(d => this.tam.includes(d.status));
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
