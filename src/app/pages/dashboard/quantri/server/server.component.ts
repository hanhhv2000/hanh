import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatServerComponent } from './capnhat-server/capnhat-server.component';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';

@Component({
  selector: 'app-server',
  templateUrl: './server.component.html',
  styleUrls: ['./server.component.css']
})
export class ServerComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav2', { read: ElementRef }) verticalNavChildren2!: QueryList<ElementRef>;
  data: any = [];
  dataFilter: any = [];
  loading: boolean = true;
  dialogResult: any
  userRole: any = [];
  orgList: any = [];
  currentOrg: any = [];
  subscription: Subscription;
  value: number = 0;
  value1: string = '0';
  value2: number = 0;
  cssprop = 'circular-chart nill';
  strokes = '0 ,100';
  cssprop1 = 'circular-chart nill';
  strokes1 = '0 ,100';
  cssprop2 = 'circular-chart nill';
  strokes2 = '0 ,100';
  diskTotal: string = '0';
  diskUsed: string = '0';
  ramTotal: string = '0';
  ramUsed: string = '0';
  cpuNumber: number = 0;
  cpuPercentage: number = 0;
  showInfo: boolean = false;
  onShowRes: string;


  constructor(private auth: AuthService, private ser: ShareDataService,
    private api: ApiService, private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    this.GetAllServers();
    this.GetOrg();

    // this.receiveChangeServer();
  }
  async GetOrg() {
    const res = await this.api.getAllOrganizations();
    if (res.data.length > 0) {
      for (let i = 0; i < res.data.length; i++) {
        this.orgList.push({
          orgId: res.data[i].orgId,
          orgDescription: res.data[i].orgDescription,
          parentCode: res.data[i].parentCode,
        })
      }
    }

  }
  getOrgCurrent(id: any) {
    if (this.data.length > 0) {
      for (let i = 0; i < this.data.length; i++) {
        if (this.data[i].serverId === id) {
          return this.data[i].organizationList
        }
      }
    }
  }
  async GetAllServers() {
    this.data = [];
    // if (this.chkVaitroQuyen('camgroup_getall')) {
    const res = await this.api.getAllServers();
    if (res.code == 1) {
      this.data = res.data;
    } else
      this.ser.showInfo('Chưa có thông tin server trong database');
    this.loading = false;
  }
  rowChange(e: any, id) {
    console.log(e, id)
    if (e) {
      this.filterClrNav();
    }
    this.dataFilter = [];
    if (e)
      this.data.forEach(d => {
        if (d.serverId == id)
          this.dataFilter.push(d);
      });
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
    // console.log(str)
    if (str)
      return true;
    else
      return false;
  }
  onEdit(e) {
    if (this.chkVaitroQuyen('server_update')) {
      //   console.log(e);
      let tam = {
        title: 'Cập nhật máy chủ',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench',
        orgList: this.orgList,
        currentOrg: this.getOrgCurrent(e.serverId),
        serverList: this.data
      }
      this.openDialog(CapnhatServerComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật máy chủ!');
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
        shapeTitle: 'plus-circle',
        orgList: this.orgList,
        currentOrg: [],
        serverList: this.data
      }
      this.openDialog(CapnhatServerComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo mới!');
  }
  onDelete(e) {
    //  console.log(this.checkExistCameraInServer(e.serverId));
    if (!this.checkExistCameraInServer(e.serverId)) {
      if (this.chkVaitroQuyen('server_delete')) {
        this.openDialog(XacnhanComponent, e.serverId);
      }
      else
        this.ser.showWarn('Không cấp quyền xóa!  :' + e.serverId);
    } else
      this.ser.showInfo('Máy chủ : ' + e.serverId + ' đang có camera, không xóa được!');

  };
  checkExistCameraInServer(serverId: string) {
    let server = this.data.filter(d => d.serverId == serverId);
    //  console.log(server);
    if (server[0].cameraList.length > 0)
      return true;
    else
      return false;
  }
  async deleteServer(serverId: any) {
    if (this.chkVaitroQuyen('server_delete')) {
      try {
        const res = await this.api.deleteServers(serverId);
        if (res.code === 1) {
          this.ser.showSuccess('Xóa thành công máy chủ: ' + serverId);
          this.GetAllServers();
        }
      }
      catch (e) {
        this.ser.showError(e);
      }
    }
    else
      this.ser.showWarn('Chưa được cấp quyền xóa!');


  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult.data;
      //  console.log(TheResult);
      if (t == CapnhatServerComponent) {
        if (this.dialogResult) {
          this.GetAllServers();
        }
      } else if (t == XacnhanComponent) {
        if (this.dialogResult)
          this.deleteServer(s);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  filterClrNav() {
    const clrVerticalNav1 = this.verticalNavChildren1.first.nativeElement;
    //  console.log(clrVerticalNav1)
    const clrVerticalFilter1 = clrVerticalNav1.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter1.length; i++) {
      const clrFilter1 = clrVerticalFilter1[i].getElementsByTagName('button')[0];
      clrFilter1.addEventListener('click', this.on_click.bind(this))
    }

  }
  ngAfterViewInit() {
    // const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    // const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    // for (let i = 0; i < clrVerticalFilter.length; i++) {
    //   const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
    //   clrFilter.addEventListener('click', this.on_click.bind(this))
    // }
    this.getElement()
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
    }, 1000);
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      clrFilter.addEventListener('click', this.on_click.bind(this))
    }
  }
  onClickButton(e) {
    const a = e.target.parentElement;
    // console.log(a)
    const dBtn0 = a.getElementsByTagName("cds-icon")[0];
    //console.log('dBtn0', dBtn0)
    const ie = dBtn0.getAttribute('direction');

    if (ie == 'down') {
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

  onClick(e) {
    console.log('e', e);
  }
  on_click(e: any) {
    setTimeout(() => {
      const bodyElement = this.getBodyElement(this.elementRef.nativeElement);
      // console.log(bodyElement);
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
  async onGetResource(el: any) {
    this.showInfo = true;
    try {
      const res = await this.api.GetResourceServers(el.serverId);
      if (res.code === 1) {
        const tam = { id: el, data: res.data }
        //   console.log(tam);
        this.onShowRes = JSON.stringify(tam);
      }
      else
        this.ser.showInfo('không lấy được tài nguyên máy chủ!');
    }
    catch (err) {
      this.ser.showError('Lỗi lấy tài nguyên! ' + err);

    }
  }
}
