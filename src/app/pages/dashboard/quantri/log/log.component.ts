import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { LogchitietComponent } from './logchitiet/logchitiet.component';

@Component({
  selector: 'app-log',
  templateUrl: './log.component.html',
  styleUrls: ['./log.component.css']
})
export class LogComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  dataLog: any = [];
  result: any;
  selected: any;
  userRole: any = [];
  dialogResult: any;
  loading: boolean = true;
  constructor(private api: ApiService, private ser: ShareDataService,
    private auth: AuthService,
    private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    this.userRole = this.auth.userRoles;
    if (this.chkVaitroQuyen('log')) {
      this.loadData();
    } else
      this.ser.showWarn('Chưa được cấp quyền !');
  }
  async loadData() {
    try {
      const res = await this.api.getAllLogged();
      if (res.code == 1) {
        //this.ser.showSuccess('Cập nhật thành công!');
        let tam = res.data;
        // console.log(tam);
        this.dataLog = tam.map(d => ({
          sessionId: d.sessionId,
          userId: d.userId,
          token: d.token,
          status: d.status,
          ip: d.comment ? JSON.parse(d.comment)[0] : '',
          description: d.comment ? JSON.parse(d.comment)[1] : '',
          createdOn: this.ser.formatDate(d.createdOn),
          endedOn: this.ser.formatDate(d.endedOn),
        }))
        // this.refreshCam();
      }
    } catch (e) {
      this.ser.showError(e);
    }
    this.loading = false;
  }

  setLog() {

  }

  selectionChanged(e) {


  }
  onDelete(e) {
    this.ser.showInfo('Chưa năng này chưa có!');
  }
  onSearch() {

  };
  onEdit(e) {
    if (this.chkVaitroQuyen('log')) {
      let tam = {
        title: 'Chi tiết nhật ký theo session',
        data: e.sessionId,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      this.openDialog(LogchitietComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền !');
  }
  chkVaitroQuyen(q: string) {
    let str = this.userRole.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      console.log('kq: ' + result);
    });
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
