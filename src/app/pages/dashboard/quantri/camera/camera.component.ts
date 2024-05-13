import { Component, ElementRef, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { CapnhatCameraComponent } from './capnhat-camera/capnhat-camera.component';
//import { ChonComponent } from './chon/chon.component';
import { AppConfigService } from 'src/app/services/app-config.service';
import { Camera2Component } from '../camera2/camera2.component';
import { ClrDatagridColumn } from '@clr/angular';
//import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-camera',
  templateUrl: './camera.component.html',
  styleUrls: ['./camera.component.css']
})
export class CameraComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren(ClrDatagridColumn) columns: QueryList<ClrDatagridColumn>;
  userRole: any = [];
  data: any = [];
  dialogResult: any;
  loading: boolean = true;
  cameraName: any = [];
  selected: any = [];
  selectedCam: any = [];
  len: any;
  content: any;
  result: any = [];
  allCameras: any = [];
  groupCamera: any = [];
  cameraList: any = [];
  server: any = [];
  orgList: any = [];
  core: number;
  titleAction: string;
  constructor(private auth: AuthService, private globalApp: AppConfigService,
    private ser: ShareDataService, private api: ApiService,
    private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    console.log('Here')
    this.core = this.globalApp.coreVer;
    this.GetAll_Cameras();
    this.getOrg();
    this.getServer();
    this.titleAction = 'Thao tác';
  }
  // async GetAllCameras() {
  //   this.cameraName = [];
  //   try {
  //     console.log('get all cam')
  //     const res = await this.api.getAllCameras(false);
  //     if (res.code == 1) {
  //       this.cameraList = res.data
  //       // console.log(this.cameraList)
  //       res.data.forEach(d => {
  //         let grpName: any
  //         this.GetGroupCameraName().then(x => {
  //           grpName = this.groupCamera.find(a => a.camGroupId = d.groupId).camGroupName;
  //           console.log('grpName', grpName)
  //           let tam = {
  //             cameraId: d.cameraId,
  //             name: d.name,
  //             brand: d.brand,
  //             long: d.long,
  //             lat: d.lat,
  //             address: d.address,
  //             cameraDescription: d.cameraDescription,
  //             camGroupId: d.camGroupId,
  //             createdOn: d.createdOn,
  //             organizationIds: d.organizationIds[0],
  //             serverId: d.serverId,
  //             serviceIds: d.serviceIds,
  //             groupId: d.groupId,
  //             groupCamName: grpName,
  //             tag: d.tag,
  //             output: d.output,
  //             input: d.input,
  //             enabledPtz: d.enabledPtz,
  //             ptz: d.ptz,
  //             subChannel: d.subChannel
  //           }
  //           this.cameraName.push(tam);
  //         });
  //       });
  //     }
  //   } catch (e) {
  //     this.ser.showError(e);

  //   }
  // }
  async GetAll_Cameras() {
    this.cameraName = [];
    try {
      const res = await this.api.getAll_Cameras();
      if (res.code == 1) {
        // console.log('res----', res);
        let tam = []
        if (this.globalApp.coreVer == 2)
          // let tam = res.data.filter(cam => cam.serverId == 'Corev2')
          tam = res.data;
        tam.forEach(d => {
          let input: any = [];
          d.profileList.forEach(iput => {

            input.push({
              cameraId: d.cameraId,
              rtsp: iput.RTSP,
              codec: iput.SourceCodec,
              note: JSON.parse(iput.Note),
              profileID: iput.ProfileID,
              output: iput.output
            });

          })

          let tam = {
            cameraId: d.cameraId,
            brand: d.brand,
            long: d.long,
            lat: d.lat,
            address: d.address,
            cameraDescription: d.cameraDescription,
            camGroupId: d.camGroupId,
            createdOn: d.createdOn,
            organizationIds: d.organizationIds,
            serverId: d.serverId,
            services: d.services,
            groupId: d.camGroupId,
            groupCamName: d.groupCamName,
            tag: d.Tag,
            input: input,
            run_status: d.run_status,
            status: d.status,
            enabled_ptz: d.enabled_ptz,
            config_ptz: d.config_ptz
          }
          this.cameraName.push(tam);

        });
        console.log('res----', this.cameraName);
      }
    } catch (e) {
      this.ser.showError(e);
      this.loading = false;
    }
    this.loading = false;
  }
  async GetGroupCameraName() {
    if (this.chkVaitroQuyen('camgroup_getall')) {
      const res = await this.api.getAllCameraGroups();
      if (res.code == 1) {
        this.groupCamera = res.data
      }
    }
  }

  onCreateArr(myarr: any) {
    let arrTam: any = [];
    let r = myarr.map(p => p.camGroupId);
    let unq = [...new Set(r)];
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.camGroupId === d;
      });
      var groups = arr.reduce((obj, item, index) => {
        obj[item.camGroupId] = obj[item.camGroupId] || [];
        obj[item.camGroupId].push({ idx: index + 1, cameraId: item.cameraId, cameraDescription: item.cameraDescription });
        return obj;
      }, {});
      var myArray = Object.keys(groups).map(function (key) {
        return { camGroupId: key, cameraId: groups[key] };
      });
      Object.assign(myArray[0], { cameraDescription: arr[0].cameraDescription });
      arrTam = arrTam.concat(myArray);
    })
    return arrTam;

  }
  async GetAllGroupCameras() {
    this.groupCamera = [];
    if (this.chkVaitroQuyen('camgroup_getall')) {
      const res = await this.api.getAllCameraGroups();
      if (res.code == 1) {
        // this.data = res.data;
        let tam: any = res.data;
        for (let i = 0; i < tam.length; i++) {
          let r = {
            camGroupId: tam[i].camGroupId,
            camGroupName: tam[i].camGroupName,
          }
          this.groupCamera.push(r);
        }
      }
    }
    else {
      this.ser.showWarn('Chưa được cấp quyền!');
      this.groupCamera = [];
    }
  }
  async getOrg() {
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
  async getServer() {
    this.server = [];
    const res = await this.api.getAllServers();
    if (res.code == 1) {
      this.server = res.data;
    }
  }
  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }

  onEdit(e) {
    if (this.chkVaitroQuyen('cam_update')) {
      let tam = {
        title: 'Cập nhật camera',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench',
        groupCamera: this.groupCamera,
        server: this.server,
        org: this.orgList,
        core: this.core
      }

      this.openDialog(Camera2Component, tam);
      // this.openDialog(CapnhatCameraComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật nhóm camera!');
    // });
  }
  onAdd() {
    // let core = this.globalApp.coreVer;
    if (this.chkVaitroQuyen('cam_create')) {
      let tam = {
        title: 'Thêm mới camera',
        data: [],
        //  prCode: this.pCode,
        btn_title: 'Lưu',
        shape: 'check',
        shapeTitle: 'plus-circle',
        groupCamera: this.groupCamera,
        server: this.server,
        org: this.orgList,
        core: this.core
      }

      this.openDialog(Camera2Component, tam);
    } else
      this.ser.showWarn('Chưa được cấp quyền cập nhật camera!');
  }
  onDelete(e) {
    if (this.chkVaitroQuyen('cam_delete')) {
      //let tam  = this.auth.userRoles;
      this.openDialog(XacnhanComponent, 'camera ' + e.cameraId);
    }
    else
      this.ser.showWarn('Không cấp quyền xóa camera: ' + e.cameraId);
  };
  async deleteCam(cameraId: any) {
    try {
      //Xóa thừa ký tự trong camid
      const res = await this.api.deleteCameras(cameraId.replace('camera ', ''), true);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công camera : ' + cameraId);
        this.GetAll_Cameras();
      }
      else {
        this.ser.showWarn('Xóa không thành công camera : ' + cameraId);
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
      if (t === Camera2Component) {
        if (this.dialogResult) {
          this.GetAll_Cameras();
        }
      } else if (t == XacnhanComponent) {
        if (Result)
          this.deleteCam(s);
      }
    });
  }
  onGanCamera(e) {
    if (this.chkVaitroQuyen('assignCamerasToGroup')) {
      //  this.openDialog(ChoncameraComponent, e);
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
        }
      }
    }, 1000);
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
    //make sure you inject Render2 inside constructor.
    return this.renderer.parentNode(node);
  }
  getBodyElement(element) {
    let currentElement = element;
    // below can be optimised to have single `getParentNode` method call.
    while (this.getParentNode(currentElement) && this.getParentNode(currentElement).nodeName != 'HTML') {
      currentElement = this.getParentNode(currentElement)
    }
    return currentElement
  }
  async onRestart(el) {
    if (el.status !== '2') {
      try {
        const res = await this.api.restartStream(el.cameraId);
        if (res.code == 1)
          this.ser.showSuccess('Kích hoạt luồng ' + el.cameraId + ' thành công!');
      } catch (err) {
        this.ser.showError('Lỗi kích hoạt Stream ' + err);
      }
    }
    else {
      this.ser.showInfo('Luồng ' + el.cameraId + ' đã được kích hoạt rồi!');
    }

  }
}
