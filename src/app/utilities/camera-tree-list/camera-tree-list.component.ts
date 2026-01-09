import { Component, ElementRef, Input, OnDestroy, OnInit, QueryList, SimpleChanges, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { ShareDataService } from '../../services/share-data.service';
import { CamStatusManagerService } from '../../services/cam-status-manager.service';
import { AuthService } from '../../services/auth.service';
import { ITreeNodeModel } from '../../interfaces/treenodemodel';
// import { ICameraInfo } from 'src/app/interfaces/camera-info';
// import { ShareDataService } from 'src/app/pages/share-data.service';
// import { ApiService } from 'src/app/services/api.service';
// import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';
// import { AuthService } from 'src/app/services/auth.service';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Subscription } from 'rxjs';
// import { AppConfigService } from 'src/app/services/app-config.service';
// // import { ClrDialogService } from 'clr-dialog';
// import { LuongComponent } from '../modal/luong/luong.component';
// import { ListfilevideoComponent } from '../modal/listfilevideo/listfilevideo.component';
// import { ITreeNodeModel } from 'app/interfaces/treenodemodel';

enum ColorClass {
  on = 'on',
  off = 'off',
  retrying = 'retrying',
  down = 'down',
}

enum ServiceBlockColorClass {
  on = 'status-on',
  off = 'status-off',
}

enum HlsColorClass {
  on = 'on is-solid',
  off = '',
  retrying = 'retrying is-solid',
  down = 'down is-solid',
}
enum FileColorClass {
  on = 'is-solid is-warning',
  off = '',
  // retrying = 'retrying is-solid',
  // down = 'down is-solid',
}
// const linkHLS = 'http://10.70.123.100:87';
const RUNSTATUS = [
  {
    type: '0',
    name: "ADDED"
  },
  {
    type: '1',
    name: "STARTING"
  },
  {
    type: "2",
    name: "RUNNING"
  },
  {
    type: "3",
    name: "STOPPING"
  },
  {
    type: "4",
    name: "STOPPED"
  },
  {
    type: "5",
    name: "SCHEDULED"
  }
]

type ServiceName = 'hls' | 'ptz' | 'recording' | 'mjpeg' | 'rtsp' | 'ws';

@Component({
  selector: 'app-camera-tree-list',
  templateUrl: './camera-tree-list.component.html',
  styleUrls: ['./camera-tree-list.component.css']
})
export class CameraTreeListComponent implements OnDestroy, OnInit {
  @ViewChildren('clrBtnGroup', { read: ElementRef }) clrBtnGroup!: QueryList<ElementRef>;
  @Input() height: number = 0;
  @Input() live: any;
  @Input() cameraGroups: any[] = [];
  // cameraGroups: any = [];
  // cameraGroups: ITreeNodeModel[] = [];
  cameraModalVisible = false;
  // selectedCamera: ICameraInfo;
  dialogResult: any;
  mode: string = '';
  modal: boolean = false;
  modalHls: boolean = false;
  hlsDisable: boolean = false;
  fileDisable: boolean = false;
  mjpegDisable: boolean = false;
  webDisable: boolean = false;
  rtspdisable: boolean = false;
  cameraForm: FormGroup;
  titleActive: string = '';
  meta: any = [];
  restreamHLS: any = [];
  codecOutHLS: any = [];
  restreamFILE: any = [];
  codecOutFile: any = [];
  rateOutFile: any = [];
  sizeOutFile: any = [];
  sizeOutMjpeg: any = [];
  VideoOutputTypes: any = [];
  RecordingFPSs: any = [];
  RecordingResolutions: any = [];
  MjpegResolutions: any = [];
  RtspRestreamTypes: any = [];
  VideoCodecs: any = [];
  tamCodecOutPhu: any = [{ id: 0, value: 'None' }];
  ResOutRtsp: any = [];
  subscription: Subscription[] = [];
  cameraOnboard: any = [];
  isOn: boolean = false;
  cameraName: any = [];
  currentLive: boolean = false;
  changeDetected: boolean = false;
  dup: boolean = false;
  duplicated: boolean = false;
  cameraList: any = [];
  dynamicBoolean: boolean = true;
  spinnerVisible: boolean = false;
  eventDragg: boolean = true;
  eventDisable: boolean = false;
  iconDuplicate: string = 'shield';
  choncam: string = 'Không chọn'
  arrListCam: any = [];
  treeData: any = [];
  CameraList_: any = [];

  constructor(
    private toastr: ToastrService,
    private api: ApiService,
    private ser: ShareDataService,
    private cameraStatus: CamStatusManagerService,
    // private globalApp: AppConfigService,
    private auth: AuthService,
    private fb: FormBuilder,
  ) {
    this.cameraForm = this.fb.group({
      // restreamHLS: ['', []],
      // codecOutHLS: ['', []],
      // restreamFILE: ['', []],
      // codecOutFILE: ['', []],
      //   rateOutFile: ['', []],
      // sizeOutFile: ['', []],
      // sizeOutMjpeg: ['', []],
      // RestreamTypeRtsp: ['', []],
      //     resOutRtsp: ['', []],
      //   codecOutWeb: ['', []],
    });

  }

  async ngOnInit() {
    // this.getMeta();
    setTimeout(() => {
      this.getAllCamera(true);
    }, 200);
    this.getAllCameras();

  }

  async getAllCameras() {
    let res = await this.api.getAllCameras_aicams();
    console.log('++++++++++++', res);
    if (res.status === 'OK') {
      this.CameraList_ = res.data;
    }
  }

  async getAllCamera(sta: boolean) {
    this.cameraGroups = [];
    const res = await this.api.getAllCameras_aicam();
    console.log('res', res);
    if (res.status === 'OK') {
      this.cameraGroups = this.convertToTree(res.data);
      this.mapStatusToTree([...this.cameraGroups]);
      console.log('this.cameraGroups',this.cameraGroups)
    }
  }
  getChildren(item: any) {
    return item.children;
  }
  checkIsPlayer(item: any) {
    let arrTam: any = [];
    if (item.length > 0) {
      for (let i = 0; i < item.length; ++i) {
        let tam = item[i].profileList.filter((t: any) => t.Services == 'hls')
        let c = JSON.parse(tam.CameraConfig);

        if (c.codec == 'H264') {
          arrTam.push(item[i]);
        }
      }

    }
    return arrTam;
  }
  convertToTree(nodes: any[]): ITreeNodeModel[] {
    return nodes.map(n => ({
      id: n.id || n._id,
      label: n.label,
      nodeType: n.nodeType,
      camera: n.nodeType === 'camera' ? n : null,
      expanded: false,
      children: n.children ? this.convertToTree(n.children) : []
    }));
  }

  ngAfterViewInit() {
    // this.spinnerVisible = true;
    this.subscription.push(this.ser.subscribe('statusT', (d:any) => {
      this.isOn = d;
    }))
    this.subscription.push(this.ser.subscribe('playersStatus', d => {
      this.cameraOnboard = d;
    }));
    this.subscription.push(this.ser.subscribe('getLayoutCamera', (d:any) => {
      // console.log(d);
      this.arrListCam = [];
      d = d.filter((item: any) => item.text !== '---Tất cả---')
      this.arrListCam = [...d];

    }))
    this.cameraStatus.socketEventWithNoFilter.subscribe((x: any) => {
      console.log('socketSatus', x);
      setTimeout(() => {
        const tam = JSON.stringify(x.data);
        const streamT = JSON.parse(tam);
        if (tam) {
          this.cameraGroups.forEach(c => {
            c.cameras.forEach((d: any) => {
              if (d.cameraId == streamT.value.ccid) {
                d.running_status = streamT.value.running_status;
                this.updateCameraState(d);
              }
            })
          })
        }
      }, 200);
    });

  }

  onChange(tenCamera: any) {
    let tam: any[] = [];
    if (this.cameraOnboard.length === 0)
      return '#ffffff00';
    else {
      this.cameraOnboard.forEach((d: any) => {
        if (d.cameraId !== '')
          tam.push(d.cameraId);
      })
    }
    if (tam.includes(tenCamera))
      return '#ff9900';
    else
      return '#ffffff00';
  }
  ngOnDestroy(): void {
    this.subscription.forEach(subscription => { subscription.unsubscribe() });
  }
  onDragStart(event: any, camera: any) {
    // console.log(event, camera)
    event.dataTransfer?.setData('item', JSON.stringify(camera));
    event.dataTransfer.effectAllowed = 'copyMove';
    // event.dataTransfer!.effectAllowed = 'move';
  }
  onDragEnd(event: DragEvent) {
    console.log('Drag ended');
  }


  updateCameraState(camera: any) {
    // console.log('camera', camera)
    if (!camera) return;
    const sta = camera.running_status ?? '';
    switch (sta) {
      case 'START':
      case 'ON':
      case 'READY':
        camera.status = 'success';
        camera.isSolid = true;
        break;
      case 'RETRY':
        camera.status = 'info';
        camera.isSolid = false;
        break;

      case 'STOP':
      case 'OFFLINE':
        camera.status = 'danger';
        camera.isSolid = false;
        break;

      default:
        camera.status = 'neutral';
        camera.isSolid = false;
    }
    // console.log('camera.iconClass', camera.iconClass)
  }
  mapStatusToTree(nodes: any[]) {
    const statusMap = new Map(
      this.CameraList_.map((s: any) => [s._id, s.running_status])
    );
    const loop = (list: any[]) => {
      list.forEach(node => {
        if (node.nodeType === 'camera') {
          const cam = node.camera;
          const camId = node.camera.id || node.camera._id;
          const newStatus = statusMap.get(camId) || 'OFFLINE'
          if (cam.running_status !== newStatus) {
            cam.running_status = newStatus;
            this.updateCameraState(cam);
          }
        }
        if (node.children?.length) {
          loop(node.children);
        }
      });

    };
    loop(nodes);
  }
  getClassCamera(cam: any): string {
    let tam = '';
    cam.input.forEach((d: any) => {
      switch (this.live) {
        case undefined:
        case 'Live':
        case 'cutVideo':
          if (d.output.length == 1 && d.service[0].dichvu == 'file') {
            this.eventDragg = false;
            this.eventDisable = true;
            tam = "not-allowed;"
          }
          else {
            this.eventDragg = true;
            this.eventDisable = false;
            tam = 'pointer;'
          }
          break;
        case 'Playback':
          if (d.output.length == 1 && (d.service[0].dichvu == 'hls' || d.service[0].dichvu == 'ws' || d.service[0].dichvu == 'rtsp' || d.service[0].dichvu == 'rtmp')) {
            this.eventDragg = false;
            this.eventDisable = true;
            tam = "not-allowed;"
          }
          else {
            this.eventDragg = true;
            this.eventDisable = false;
            tam = 'pointer;'
          }
          break;
      }
    })

    return tam;
  }
  getServiceColorClass(camera: any, type: string) {
    let tam: any;
    tam = camera.input[0].service.filter((d: any) => {
      if (type === d.dichvu) {
        return true;
      }
      else
        return false;
    });

    let service: number = 0;
    if (tam.length > 0)
      service = (tam[0].dichvu == 'file' || tam[0].dichvu == 'hls' || tam[0].dichvu == 'rtmp') ? 1 : 0;

    if (service == 1)
      return ColorClass.on;
    else
      return ColorClass.off;

  }
  // getServiceBlockColorClass(service: ServiceName) {
  //   switch (service) {
  //     case 'hls':
  //       if (this.selectedCamera.output.hls?.enable == 1 && this.selectedCamera.output.hls?.status == 1) {
  //         return ServiceBlockColorClass.on;
  //       } else
  //         return ServiceBlockColorClass.off;

  //     case 'recording':
  //       if (this.selectedCamera.output.file?.enable == 1 && this.selectedCamera.output.file?.status == 1) {
  //         return ServiceBlockColorClass.on;
  //       } else
  //         return ServiceBlockColorClass.off;
  //     case 'mjpeg':
  //       if (this.selectedCamera.output.mjpeg?.enable == 1 && this.selectedCamera.output.mjpeg?.status == 1) {
  //         return ServiceBlockColorClass.on;
  //       } else
  //         return ServiceBlockColorClass.off;

  //     case 'ws':
  //       if (this.selectedCamera.output.ws?.enable && this.selectedCamera.output.ws?.status == 1) {
  //         return ServiceBlockColorClass.on;
  //       } else
  //         return ServiceBlockColorClass.off;
  //   }
  // }
  showCameraModal(camera: any) {
    let tam = {
      title: 'Chọn',
      data: camera,
      btn_title: 'Lưu',
      shape: 'check',
      shapeTitle: 'plus-circle'
    }
    // this.openDialog(LuongComponent, tam);
  }
  nodeExpandedChange(event: any, node: any) {
    // this.cameraGroups.find((g: any) => g.orgId === orgId).expanded = event;
    // node.expanded = event;

  }
  onNodeClick(event: MouseEvent, node: any) {
    event.stopPropagation();

    if (node.nodeType === 'camera') {
      console.log('Camera selected:', node.id);

    }

  }
  closeModal() {
    this.cameraModalVisible = false;
  }
  closeModalActive(e: any) {
    this.modalHls = false;
  }

  ondblClick(camera: any) {
    this.ser.transferData('sendCamDoubleClick', JSON.stringify(camera));
  }
  private isElementHasClass(element: any, className: string) {
    if (element) {
      return element.classList.contains(className);
    } else {
      return false;
    }
  }
  // private refreshCamera(cameraId: string) {
  //   return new Promise(async resolve => {
  //     try {
  //       const result = await this.api.getCameraById(cameraId);
  //       if (result.code === 1) {
  //         const newCamera = result.data;
  //         const group = this.cameraGroups.find((g: any) => g.orgId === newCamera.organizationIds[0]);

  //         if (group) {
  //           // const cameraIndex = group.cameras.findIndex((c: ICameraInfo) => c.cameraId === newCamera.cameraId);
  //           // group.cameras[cameraIndex] = newCamera;
  //           // this.selectedCamera = newCamera;
  //           // resolve(1);
  //         }
  //       }
  //       resolve(0);
  //     } catch (err) {
  //       resolve(0);
  //     }
  //   });
  // }
  onActive(e: any, mode: any) {
    this.modalHls = true;
    this.visibleActive(mode);
    switch (mode) {
      case 'hls':
        this.titleActive = 'Kích hoạt HLS';
        break;
      case 'file':
        this.titleActive = 'Kích hoạt File';
        break;
      case 'ws':
        //  this.webDisable = true;
        this.titleActive = 'Kích hoạt websocket';
        break;
      case 'mjpeg':
        // this.mjpegDisable = true;
        this.titleActive = 'Kích hoạt mjpeg';
        break;
      case 'rtsp':
        // this.rtspDisable = true;
        this.titleActive = 'Kích hoạt rtsp';
        break;
      default:
        // this.hlsDisable = true;
        this.titleActive = 'Kích hoạt HLS';
        break;
    }

  }
  onclickrestreamHLS(e: any) {
    this.codecOutHLS = e == 0 ? this.tamCodecOutPhu.filter((d: any) => d.id == '0') : this.tamCodecOutPhu.filter((d: any) => d.id == '1' || d.id == '2');
  }
  onclickrestreamFILE(e: any) {
    this.codecOutFile = e.target.value == 0 ? this.tamCodecOutPhu.filter((d: any) => d.id == '0') : this.tamCodecOutPhu.filter((d: any) => d.id == '1' || d.id == '2');
  }
  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find((x: any) => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  visibleActive(mode: any) {
    switch (mode) {
      case 'file':
        this.fileDisable = true;
        this.hlsDisable = false;
        this.mjpegDisable = false;
        this.webDisable = false
        this.rtspdisable = false;
        break;
      case 'ws':
        this.webDisable = true;
        // this.fileDisable = true;
        this.hlsDisable = false;
        this.fileDisable = false;
        this.mjpegDisable = false;
        this.rtspdisable = false;
        break;
      case 'mjpeg':
        this.mjpegDisable = true;
        // this.fileDisable = true;
        this.hlsDisable = false;
        this.fileDisable = false;
        this.webDisable = false;
        this.rtspdisable = false;
        break;
      case 'hls':
        this.hlsDisable = true;
        this.webDisable = false;
        this.mjpegDisable = false;
        this.fileDisable = false;
        this.rtspdisable = false;
        break;
      case 'rtsp':
        this.hlsDisable = false;
        this.webDisable = false;
        this.mjpegDisable = false;
        this.fileDisable = false;
        this.rtspdisable = true;
        break;
    }
  }


  getDuplicate(cam: any, s: string) {
    let tam = cam.duplicate == true ? 1 : 0;
    if (tam == 1)
      return ColorClass.on;
    else
      return ColorClass.off;
  }
  onGetDouble(c: any) {
    c.duplicate = !c.duplicate
    if (c.duplicate) {
      this.iconDuplicate = 'shield-check';
      // this.choncam = 'Chọn';
    }
    else {
      c.iconDuplicate = 'shield';
      // this.choncam = 'Không chọn';
    }
  }
  getFileColorClass(chk: any) {
    if (chk.duplicate)
      return FileColorClass.on;
    else
      return FileColorClass.off;
  }

  getListFileVideo(cam: any) {
    var arrTemp = [];
    arrTemp.push(cam);
    arrTemp.push(this.arrListCam);

  }
  async getCameraById(Id: string) {
    try {
      const res = await this.api.getCameraById_aicam(Id)
      if (res.status === 'OK') {
        return res.data;
      }
    }
    catch (err) {
      console.log(err);
    }
  }
}
