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
    //  console.log(this.auth.userRoles)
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
              // console.log(s)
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
        shape: 'inbox',
        shapeTitle: 'plus-circle'
      }
      this.openDialog(CapnhatNhomComponent, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền tạo nhóm camera!');
  }
  onDelete(e) {

    if (this.chkVaitroQuyen('camgroup_del')) {
      this.openDialog(XacnhanComponent, e.camGroupId);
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
  openDialog(t: any, s: any) {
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
          this.deleteCamGroup(s);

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
