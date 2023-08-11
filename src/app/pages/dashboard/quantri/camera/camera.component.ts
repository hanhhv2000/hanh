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
//import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-camera',
  templateUrl: './camera.component.html',
  styleUrls: ['./camera.component.css']
})
export class CameraComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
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
  constructor(private auth: AuthService, private globalApp: AppConfigService,
    private ser: ShareDataService, private api: ApiService,
    private _clrDialogService: ClrDialogService,
    private elementRef: ElementRef,
    private renderer: Renderer2) { }

  ngOnInit(): void {
    this.core = this.globalApp.coreVer;
    this.GetAll_Cameras();
    this.getOrg();
    this.getServer();
  }
  async GetAllCameras() {
    this.cameraName = [];
    // if()
    try {
      const res = await this.api.getAllCameras(false);
      console.log(res.data);
      if (res.code == 1) {
        this.cameraList = res.data
        res.data.forEach(d => {
          let grpName: any
          this.GetGroupCameraName().then(x => {
            grpName = this.groupCamera.find(a => a.camGroupId = d.groupId).camGroupName;

            let tam = {
              cameraId: d.cameraId,
              name: d.name,
              brand: d.brand,
              long: d.long,
              lat: d.lat,
              address: d.address,
              cameraDescription: d.cameraDescription,
              camGroupId: d.camGroupId,
              createdOn: d.createdOn,
              organizationIds: d.organizationIds[0],
              serverId: d.serverId,
              serviceIds: d.serviceIds,
              groupId: d.groupId,
              groupCamName: grpName,
              tag: d.tag,
              output: d.output,
              input: d.input,
              enabledPtz: d.enabledPtz,
              ptz: d.ptz,
              subChannel: d.subChannel
            }
            this.cameraName.push(tam);
          });
        });
        // console.log(this.cameraName);
      }
    } catch (e) {
      this.ser.showError(e);

    }
  }
  async GetAll_Cameras() {
    this.cameraName = [];

    // if()
    try {
      const res = await this.api.getAll_Cameras();
      console.log(res);
      if (res.code == 1) {
        let tam = res.data.filter(cam => cam.serverId == 'Corev2')
        console.log(tam);
        //  this.cameraList = tam
        tam.forEach(d => {
          // console.log('tam', d);
          let input: any = [];
          d.profileList.forEach(iput => {
            let output: any = [];
            let note = JSON.parse(iput.Note);
            let key = Object.keys(iput);
            //  console.log('key: ', key)
            const found = key.some(el => el === 'output');
            //  console.log('found: ', found)
            if (found) {
              //  if(iput.Services !==null){
              // iput.output.forEach((o, index) => {
              //   // let keyNames = Object.keys(o);
              //   switch (o.ServiceID) {
              //     case 'hls':
              //       // if (o.hls.enable === 1) {
              //       // o.hls.config['outputNum'] = index + 1;
              //       output.push({
              //         service: 'hls',
              //         config: JSON.parse(o.CameraConfig),
              //         // outputNum: o.hls.outputNum,
              //         outputId: o.OutputID
              //       });
              //       // output.config.push({ outputNum: index })
              //       // }
              //       break;
              //     case 'file':
              //       // if (o.file.enable === 1) {
              //       // o.file.config['outputNum'] = index + 1; // add item into Object
              //       output.push({
              //         service: 'file',
              //         config: JSON.parse(o.CameraConfig),
              //         // outputNum: o.file.outputNum,
              //         outputId: o.OutputID
              //       });
              //       //output.config.push({ outputNum: index })
              //       // console.log('file: ', output);
              //       // }
              //       break;
              //     case 'rtsp':
              //       //  if (o.rtsp.enable === 1) {
              //       // o.rtsp.config['outputNum'] = index + 1;
              //       output.push({
              //         service: 'rtsp',
              //         config: JSON.parse(o.CameraConfig),
              //         // outputNum: o.rtsp.outputNum,
              //         outputId: o.OutputID
              //       });

              //       //  }
              //       break;
              //     case 'ws':
              //       // if (o.ws.enable === 1) {
              //       // o.ws.config['outputNum'] = index + 1;
              //       output.push({
              //         service: 'ws',
              //         config: JSON.parse(o.CameraConfig),
              //         //  outputNum: o.ws.outputNum,
              //         outputId: o.OutputID
              //       });
              //       // output.config.push({ outputNum: index })
              //       //   }
              //       break;
              //   }
              // })
              // }
            } else {
              output = undefined;
            }
            input.push({
              cameraId: d.cameraId,
              rtsp: iput.RTSP,
              codec: iput.SourceCodec,
              note: JSON.parse(iput.Note),
              profileID: iput.ProfileID,
              output: output
            });
            // output.push({ num: note.num, output: iput.output });

          })
          let tam = {
            cameraId: d.cameraId,
            // name: d.cameraDescription,
            brand: d.brand,
            long: d.long,
            lat: d.lat,
            address: d.address,
            cameraDescription: d.cameraDescription,
            camGroupId: d.camGroupId,
            createdOn: this.ser.format_Date(d.createdOn),
            organizationIds: d.organizationIds[0],
            serverId: d.organizationIds,
            serviceIds: d.services,
            groupId: d.camGroupId,
            groupCamName: d.camGroupId,
            tag: d.Tag,
            // output: output,
            input: input,
            run_status: d.run_status,
            status: d.status
            // enabledPtz: d.enabledPtz,
            //ptz: d.ptz,
            //subChannel: d.subChannel
          }
          this.cameraName.push(tam);
        });
        //  });
        console.log('cameraName', this.cameraName);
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
      console.log(this.groupCamera)
    }
  }

  onCreateArr(myarr: any) {
    // console.log(myarr)
    let arrTam: any = [];
    let r = myarr.map(p => p.camGroupId);
    let unq = [...new Set(r)];
    //  console.log(unq)
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.camGroupId === d;
      });
      // console.log(arr)
      var groups = arr.reduce((obj, item, index) => {
        //  console.log(item.roleId, item.name);
        obj[item.camGroupId] = obj[item.camGroupId] || [];
        obj[item.camGroupId].push({ idx: index + 1, cameraId: item.cameraId, cameraDescription: item.cameraDescription });
        //obj[item.roleDescription]
        //   console.log(obj);
        return obj;
      }, {});
      //console.log(groups);
      var myArray = Object.keys(groups).map(function (key) {
        return { camGroupId: key, cameraId: groups[key] };
      });


      Object.assign(myArray[0], { cameraDescription: arr[0].cameraDescription });
      //   console.log(myArray);
      //this.dataRoles = [...arrTam, ...myArray];
      arrTam = arrTam.concat(myArray);
    })

    // console.log(arrTam);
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
        //     this.data = this.onCreateArr(unq);

      }
      //  console.log(this.groupCamera)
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
    // if (this.chkVaitroQuyen('camgroup_getall')) {
    const res = await this.api.getAllServers();
    if (res.code == 1) {
      this.server = res.data;
      //let tam: any = res.data;
      // console.log(this.data);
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
    //let core = this.globalApp.coreVer;
    if (this.chkVaitroQuyen('cam_update')) {
      // console.log(e);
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
        shape: 'inbox',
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
      this.openDialog(XacnhanComponent, e.cameraId);
    }
    else
      this.ser.showWarn('Không cấp quyền xóa camera: ' + e.cameraId);
  };
  async deleteCam(cameraId: any) {
    try {
      const res = await this.api.deleteCamera(cameraId, true);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công camera : ' + cameraId);
        this.GetAllCameras();
      }
      else {
        this.ser.showWarn('Xóa không thành công camera : ' + cameraId);
        //   console.log(res)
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
      console.log(Result)
      if (t === Camera2Component) {
        // if (this.dialogResult.data) {
        // this.GetAllCameras();
        console.log(this.dialogResult)
        // }
      } else if (t == XacnhanComponent) {
        if (Result)
          this.deleteCam(s);
        //   this.GetAllGroupCameras();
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
      //   console.log(Id, cam);
      try {
        const res = await this.api.assignCamerasToGroup(Id, cam);
        if (res.code == 1) {
          this.ser.showSuccess('Cập nhật thành công!');
          //  setTimeout(() => {
          this.GetAllGroupCameras();
          //   }, 500);
          // this.ser.transferData('UpdateSuccessCamera', 'true');
        }
        else
          this.ser.showWarn('Cập nhật không thành công :' + res.msg)
      } catch (e) {
        this.ser.showError(e);

      }
    }
  }

  ngAfterViewInit() {
    // let tam: any;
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
}
