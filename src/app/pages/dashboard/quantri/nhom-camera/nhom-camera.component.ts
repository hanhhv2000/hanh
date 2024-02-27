import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatNhomComponent } from './capnhat-nhom/capnhat-nhom.component';
import { ChoncameraComponent } from './choncamera/choncamera.component';

@Component({
  selector: 'app-nhom-camera',
  templateUrl: './nhom-camera.component.html',
  styleUrls: ['./nhom-camera.component.css']
})
export class NhomCameraComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  userRole: any = [];
  data: any = [];
  dialogResult: any;
  loading: boolean = false;

  constructor(private auth: AuthService, private ser: ShareDataService,
    private api: ApiService, private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    this.GetAllGroupCameras();
  }
  async GetAllGroupCameras() {
    this.data = [];
    if (this.chkVaitroQuyen('camgroup_getall')) {
      const res = await this.api.getAllCameraGroups();
      if (res.code == 1) {
        // this.data = res.data;
        let tam: any = res.data;
        for (let i = 0; i < tam.length; i++) {
          let s = tam[i].cameraList;
          if (s.length > 0) {

            for (let j = 0; j < s.length; j++) {
              Object.assign(s[j], { idx: j + 1 });
            }
          }
          let r = {
            cameraList: s,
            camGroupId: tam[i].camGroupId,
            camGroupName: tam[i].camGroupName,
            camGroupDescription: tam[i].camGroupDescription,
            createdOn: tam[i].createdOn
          }
          this.data.push(r);
        }
      }
    }
    else {
      this.ser.showWarn('Chưa được cấp quyền!');
      this.data = [];
    }
  }
  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find(x => x.permissionId === q);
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
  onEdit(e) {
    if (this.chkVaitroQuyen('camgroup_update')) {
      let tam = {
        title: 'Cập nhật nhóm camera',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench'
      }
      this.openDialog(CapnhatNhomComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật nhóm camera!');
  }
  onAdd() {
    if (this.chkVaitroQuyen('camgroup_tao')) {
      let tam = {
        title: 'Thêm mới nhóm camera',
        data: [],
        btn_title: 'Lưu',
        shape: 'check',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatNhomComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo nhóm camera!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('camgroup_del')) {
      this.openDialog(XacnhanComponent, 'nhóm camera ' + e.camGroupId, e.camGroupId);
    }
    else
      this.ser.showWarn('Không được xóa nhóm :' + e.camgroupName);
  };
  async deleteCamGroup(CamGroupId: any) {
    try {
      const res = await this.api.deleteCameraGroup(CamGroupId);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công nhóm : ' + CamGroupId);
        this.GetAllGroupCameras();
      }
    }
    catch (e) {
      this.ser.showError(e);
    }
  }
  openDialog(t: any, s: any, deleteID?:any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(Result => {
      this.dialogResult = Result.data;
      if (t == CapnhatNhomComponent) {
        this.GetAllGroupCameras();
      } else if (t == ChoncameraComponent) {
        if (this.dialogResult)
          this.AssignCamera(s.camGroupId, Result);
      } else if (t == XacnhanComponent) {
        if (this.dialogResult)
        {
          if(deleteID!=null)
          this.deleteCamGroup(deleteID);
          else
          this.deleteCamGroup(s);
        }

      }
    });
  }
  onGanCamera(e) {
    if (this.chkVaitroQuyen('assignCamerasToGroup')) {
      this.openDialog(ChoncameraComponent, e);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật nhóm camera!');
  }
  async AssignCamera(Id: string, cam) {
    if (this.chkVaitroQuyen('assignCamerasToGroup')) {
      try {
        const res = await this.api.assignCamerasToGroup(Id, cam);
        if (res.code == 1) {
          this.ser.showSuccess('Cập nhật thành công!');
          this.GetAllGroupCameras();
        }
        else
          this.ser.showWarn('Cập nhật không thành công :' + res.msg)
      } catch (e) {
        this.ser.showError(e);

      }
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
    }, 1000);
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
