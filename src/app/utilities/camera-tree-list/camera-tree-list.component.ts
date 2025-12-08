import { Component, ElementRef, Input, OnDestroy, OnInit, QueryList, SimpleChanges, ViewChildren } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { ICameraInfo } from 'src/app/interfaces/camera-info';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';
import { AuthService } from 'src/app/services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AppConfigService } from 'src/app/services/app-config.service';
import { ClrDialogService } from 'clr-dialog';
import { LuongComponent } from '../modal/luong/luong.component';
import { ListfilevideoComponent } from '../modal/listfilevideo/listfilevideo.component';
import { ITreeNodeModel } from 'app/interfaces/treenodemodel';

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
  @Input() height: number;
  @Input() live: any;
 @Input() cameraGroups: any[] = [];
  // cameraGroups: any = [];
  // cameraGroups: ITreeNodeModel[] = [];
  cameraModalVisible = false;
  selectedCamera: ICameraInfo;
  dialogResult: any;
  mode: string;
  modal: boolean = false;
  modalHls: boolean = false;
  hlsDisable: boolean = false;
  fileDisable: boolean = false;
  mjpegDisable: boolean = false;
  webDisable: boolean = false;
  rtspdisable: boolean = false;
  cameraForm: FormGroup;
  titleActive: string;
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
  currentLive: boolean;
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
  treeData: any=[];
  CameraList_:any=[];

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

  // getdoc() {
  //   setTimeout(() => {
  //     const btnGrp = document.getElementsByTagName('CLR-BUTTON-GROUP');
  //     if (btnGrp.length > 0) {
  //       for (let i = 0; i < btnGrp.length; i++) {
  //         const b = btnGrp[i].firstElementChild.getElementsByTagName("BUTTON")[0];
  //         const c = b.getElementsByTagName("cds-icon")[0];
  //         c.setAttribute('title', 'Chọn, kích hoạt luồng');
  //         b.addEventListener('click', this.onClickButton.bind(this));
  //       }
  //     }
  //   }, 500);
  // }
async getAllCameras(){
  const res = await this.api.getAllCameras_aicams();
 
  if (res.status === 'OK') {
    this.CameraList_ = res.data;
  }
   console.log('resCam', this.CameraList_);
}

  async getAllCamera(sta: boolean) {
    this.cameraGroups = [];
    const res = await this.api.getAllCameras_aicam();
    // console.log('res', res);
    if (res.status === 'OK') {
      this.cameraGroups = this.convertToTree(res.data);
     
      this.cameraGroups = this.mapStatusToTree([...this.cameraGroups])
      // getChildren = (item: any) => item.children;
      // this.getChildren(this.cameraGroups.)
      //   let cameras: any = this.convertCameras(result.data, status);
      //   const organizationIds = [...new Set(cameras.map((c: any) => c.organizationIds).flat(Infinity))];
      //   organizationIds.sort();
      //   organizationIds.forEach((orgId: string) => {
      //     const camerasInOrg = cameras.filter((c: any) => c.organizationIds.includes(orgId));
      //     this.cameraGroups.push({
      //       orgId,
      //       cameras: camerasInOrg,
      //       expanded: false,
      //     });
      //   });
       console.log('resdata',  this.cameraGroups);
    }
  }
  getChildren(item: any) {
    return item.children;
}
  checkIsPlayer(item: any) {
    let arrTam: any = [];
    if (item.length > 0) {
      for (let i = 0; i < item.length; ++i) {
        let tam = item[i].profileList.filter(t => t.Services == 'hls')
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
    this.subscription.push(this.ser.subscribe('statusT', d => {
      this.isOn = d;
    }))
    this.subscription.push(this.ser.subscribe('playersStatus', d => {
      this.cameraOnboard = d;
    }));
    this.subscription.push(this.ser.subscribe('getLayoutCamera', d => {
      // console.log(d);
      this.arrListCam = [];
      d = d.filter(item => item.text !== '---Tất cả---')
      this.arrListCam = [...d];

    }))
    this.cameraStatus.socketEventWithNoFilter.subscribe((x: any) => {
      console.log('socketSatus',x);
      setTimeout(() => {
        const tam = JSON.stringify(x.data);
        const streamT = JSON.parse(tam);
        if (tam) {
          this.cameraGroups.forEach(c => {
            c.cameras.forEach(d => {
              if (d.cameraId == streamT.value.ccid) {
                d.running_status = streamT.value.running_status;
              }
            })
          })
        }
      }, 200);
    });

  }
  // onClickButton(btn) {
  //   setTimeout(() => {
  //     let e = document.getElementsByClassName('dropdown-menu clr-button-group-menu clr-popover-content ng-star-inserted')[0];
  //     if (e !== undefined) {
  //       let f = e.getElementsByTagName('BUTTON');
  //       for (let j = 0; j < f.length; j++) {
  //         f[j].setAttribute('style', 'font-size: 12px;color:azure');
  //       }
  //     }
  //   }, 10);
  // }
  onChange(tenCamera: any) {
    let tam = [];
    if (this.cameraOnboard.length === 0)
      return '#ffffff00';
    else {
      this.cameraOnboard.forEach(d => {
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
  async getMeta() {
    try {
      const res = await this.api.getAllMeta();
      this.meta = res.data;
      let tam = []
      this.meta.forEach(d => {
        if (d.metaId === 'VideoCodecs')
          tam.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'VideoOutputTypes')
          this.VideoOutputTypes.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'RecordingFPSs')
          this.RecordingFPSs.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'RecordingResolutions')
          this.RecordingResolutions.push(JSON.parse(d.metaValue));
        else if (d.metaId === 'MjpegResolutions')
          this.MjpegResolutions.push(JSON.parse(d.metaValue));
        else if (d.metaId === 'RtspRestreamTypes')
          this.RtspRestreamTypes.push(JSON.parse(d.metaValue));
      })
      for (let i = 0; i < tam[0].length; i++) {
        this.VideoCodecs.push({ id: i, value: tam[0][i] });
        this.tamCodecOutPhu.push({ id: i + 1, value: tam[0][i] });
      }
      this.restreamHLS = this.VideoOutputTypes[0];
      this.restreamFILE = this.VideoOutputTypes[0];
      this.rateOutFile = this.RecordingFPSs[0];
      this.sizeOutFile = this.RecordingResolutions[0];
      this.sizeOutMjpeg = this.MjpegResolutions[0];
      this.RtspRestreamTypes = this.RtspRestreamTypes[0];

    }
    catch (err) {
      console.log(err);
    };

  }
  getHlsColorClass(data: any) {
   
    // const ids = this.CameraList_.map(item => item.id);
    // this.getCameraById(camera.id).then(data=>{
  //  console.log('camera', camera);
    // if (camera.status == 2) {
    let sta = data.status == undefined ? '' : data.status;
    switch (sta) {
      case 'START': 
      case 'ON': 
      case 'READY': return HlsColorClass.on;
      case 'RETRY': return HlsColorClass.retrying;
      case 'STOP': return HlsColorClass.off;
      case 'OFFLINE': return HlsColorClass.down;
      default: return HlsColorClass.off;
    }
      // })
  }
mapStatusToTree(nodes: any[]): any[] {
  const statusMap = new Map(
    this.CameraList_.map(s => [s._id, s.running_status])
  );
// console.log('CameraList_', statusMap)
  const loop = (list: any[]): any[] => {
    return list.map(node => {
      // console.log('node', node)
      if (node.nodeType === 'camera') {
        const camId = node.camera.id || node.camera._id;
        node.camera = {
          ...node.camera,
          status: statusMap.get(camId) || 'unknown'
        };
        // console.log('nodecamera', node.camera)
      }

      if (node.children?.length) {
        node.children = loop(node.children);
      }

      return node;
    });
  };

  // PHẢI return
  return loop(nodes);
}
  getClassCamera(cam: any): string {
    let tam = '';
    cam.input.forEach(d => {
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
    tam = camera.input[0].service.filter(d => {
      if (type === d.dichvu) {
        return true;
      }
      else
        return false;
    });

    let service: number;
    if (tam.length > 0)
      service = (tam[0].dichvu == 'file' || tam[0].dichvu == 'hls' || tam[0].dichvu == 'rtmp') ? 1 : 0;

    if (service == 1)
      return ColorClass.on;
    else
      return ColorClass.off;

  }
  getServiceBlockColorClass(service: ServiceName) {
    switch (service) {
      case 'hls':
        if (this.selectedCamera.output.hls?.enable == 1 && this.selectedCamera.output.hls?.status == 1) {
          return ServiceBlockColorClass.on;
        } else
          return ServiceBlockColorClass.off;

      case 'recording':
        if (this.selectedCamera.output.file?.enable == 1 && this.selectedCamera.output.file?.status == 1) {
          return ServiceBlockColorClass.on;
        } else
          return ServiceBlockColorClass.off;
      case 'mjpeg':
        if (this.selectedCamera.output.mjpeg?.enable == 1 && this.selectedCamera.output.mjpeg?.status == 1) {
          return ServiceBlockColorClass.on;
        } else
          return ServiceBlockColorClass.off;

      case 'ws':
        if (this.selectedCamera.output.ws?.enable && this.selectedCamera.output.ws?.status == 1) {
          return ServiceBlockColorClass.on;
        } else
          return ServiceBlockColorClass.off;
    }
  }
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
  nodeExpandedChange(event: any, node:any) {
    // this.cameraGroups.find((g: any) => g.orgId === orgId).expanded = event;
    // node.expanded = event;
    console.log(event,node);
  }
  onNodeClick(event: MouseEvent, node:any) {
    event.stopPropagation();
    // const clickedElement = event.target;
    // const clickedGroup = this.cameraGroups.find((g: any) => g.orgId === orgId);
    // if (this.isElementHasClass(clickedElement, 'clr-treenode-content')
    //   && this.isElementHasClass(clickedElement.previousElementSibling, 'clr-treenode-caret')) {
    //   clickedGroup.expanded = !clickedGroup.expanded;
    // } else if (this.isElementHasClass(clickedElement.parentElement, 'clr-treenode-content')
    //   && this.isElementHasClass(clickedElement.parentElement.previousElementSibling, 'clr-treenode-caret')) {
    //   clickedGroup.expanded = !clickedGroup.expanded;
    // }
 if (node.nodeType === 'camera') {
    console.log('Camera selected:', node.id);
    // logic chọn camera của bạn
  } else {
    // chọn vùng
  }

  }
  closeModal() {
    this.cameraModalVisible = false;
  }
  closeModalActive(e) {
    this.modalHls = false;
  }
  async activateService(serviceName: ServiceName) {
    switch (serviceName) {
      case 'hls':
        this.onActive(this.selectedCamera, 'hls');
        break;
      case 'recording':
        // this.mode = 'file';
        this.onActive(this.selectedCamera, 'file');

        break;
      case 'mjpeg':
        //   this.mode = 'mjpeg';
        this.onActive(this.selectedCamera, 'mjpeg');
        // try {
        //   await this.api.activateMjpeg(this.selectedCamera.cameraId, this.selectedCamera.output.mjpeg.config.size);
        //   await this.refreshCamera(this.selectedCamera.cameraId);
        //   this.toastr.success('Kích hoạt dịch vụ mjpeg thành công');
        // } catch {
        //   this.toastr.error('Không kích hoạt được dịch vụ mjpeg', 'Lỗi');
        // }
        break;
      case 'rtsp':
        //   this.mode = 'mjpeg';
        this.onActive(this.selectedCamera, 'rtsp');
        // try {
        //   await this.api.activateMjpeg(this.selectedCamera.cameraId, this.selectedCamera.output.mjpeg.config.size);
        //   await this.refreshCamera(this.selectedCamera.cameraId);
        //   this.toastr.success('Kích hoạt dịch vụ mjpeg thành công');
        // } catch {
        //   this.toastr.error('Không kích hoạt được dịch vụ mjpeg', 'Lỗi');
        // }
        break;
      case 'ws':
        this.onActive(this.selectedCamera, 'ws');
        // try {
        //   await this.api.activateWs(this.selectedCamera.cameraId);
        //   await this.refreshCamera(this.selectedCamera.cameraId);
        //   this.toastr.success('Kích hoạt dịch vụ WebSocket streaming thành công');
        // } catch {
        //   this.toastr.error('Không kích hoạt được dịch vụ WebSocket streaming', 'Lỗi');
        // }
        break;
    }
  }
  async onActiveFile(cam: any) {
    if (cam.code == '' || cam.recordType == '') {
      this.toastr.info('Chưa nhập thông số để kích hoạt!');
      this.modalHls = true;
    }
    else {
      try {
        let res = await this.api.activateRecording(this.selectedCamera.cameraId, cam.codec, cam.recordType, cam.rate, cam.size);
        if (res.code === 1) {
          await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Kích hoạt dịch vụ recording thành công');
        } else
          this.toastr.warning('Kích hoạt recording không thành công');
      } catch {
        this.toastr.error('Không kích hoạt được dịch vụ recording', 'Lỗi');
      }
      this.modalHls = false;
    }
  }
  async onActiveHls(cam: any) {
    if (cam.doc === '' || cam.restreamType == '') {
      this.toastr.info('Chưa nhập thông số để kích hoạt!');
      this.modalHls = true;
    }
    else {
      try {
        let res = await this.api.activateHls(this.selectedCamera.cameraId, cam.codec, cam.restreamType);
        if (res.code === 1) {
          await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Kích hoạt dịch vụ HLS streaming thành công!');

        }
        else
          this.toastr.warning('Kích hoạt HLS streaming không thành công!');
      } catch {
        this.toastr.error('Không kích hoạt được dịch vụ HLS streaming', 'Lỗi');
      }
      this.modalHls = false;
    }

  }
  async onActiveMjpeg(cam: any) {
    if (cam.size === '') {
      this.toastr.info('Chưa nhập thông số để kích hoạt!');
      this.modalHls = true;
    }
    else {
      try {
        let res = await this.api.activateMjpeg(this.selectedCamera.cameraId, cam.size);
        if (res.code == 1) {
          await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Kích hoạt dịch vụ mjpeg thành công');
        }
        else
          this.toastr.warning('Kích hoạt mjpeg không thành công');
      } catch {
        this.toastr.error('Không kích hoạt được dịch vụ mjpeg', 'Lỗi');
      }
      this.modalHls = false;
    }
  }
  async onActiveWs(cam: any) {

    try {
      let res = await this.api.activateWs(this.selectedCamera.cameraId);
      if (res.code == 1) {
        await this.refreshCamera(this.selectedCamera.cameraId);
        this.toastr.success('Kích hoạt dịch vụ WebSocket streaming thành công!');
      } else
        this.toastr.warning('Kích hoạt WebSocket không thành công');
    } catch {
      this.toastr.error('Không kích hoạt được dịch vụ WebSocket streaming', 'Lỗi');
    }
    this.modalHls = false;
  }
  async onActiveRtsp(cam: any) {
    if (cam.restreamType === '') {
      this.toastr.info('Chưa nhập thông số để kích hoạt!');
      this.modalHls = true;
    }
    else {
      try {
        let res = await this.api.activateRtsp(this.selectedCamera.cameraId, cam.restreamType);
        if (res.code == 1) {
          await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Kích hoạt dịch vụ rtsp thành công');
        }
        else
          this.toastr.warning('Kích hoạt rtsp không thành công');
      } catch {
        this.toastr.error('Không kích hoạt được dịch vụ rtsp', 'Lỗi');
      }
      this.modalHls = false;
    }
  }
  async deactivateService(serviceName: ServiceName) {
    switch (serviceName) {
      case 'hls':
        try {
          let result = await this.api.deactivateHls(this.selectedCamera.cameraId);
          let res = await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Hủy kích hoạt dịch vụ HLS streaming thành công');
        } catch {
          this.toastr.error('Không hủy kích hoạt được dịch vụ HLS streaming', 'Lỗi');
        }
        break;
      case 'recording':
        try {
          await this.api.deactivateRecording(this.selectedCamera.cameraId);
          await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Hủy kích hoạt dịch vụ recording thành công');
        } catch {
          this.toastr.error('Không hủy kích hoạt được dịch vụ recording', 'Lỗi');
        }
        break;
      case 'mjpeg':
        try {
          await this.api.deactivateMjpeg(this.selectedCamera.cameraId);
          await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Hủy kích hoạt dịch vụ mjpeg thành công');
        } catch {
          this.toastr.error('Không hủy kích hoạt được dịch vụ mjpeg', 'Lỗi');
        }
        break;

      case 'ws':
        try {
          await this.api.deactivateWs(this.selectedCamera.cameraId);
          await this.refreshCamera(this.selectedCamera.cameraId);
          this.toastr.success('Hủy kích hoạt dịch vụ WebSocket streaming thành công');
        } catch {
          this.toastr.error('Không hủy kích hoạt được dịch vụ WebSocket streaming', 'Lỗi');
        }

        break;
    }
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
  private refreshCamera(cameraId: string) {
    return new Promise(async resolve => {
      try {
        const result = await this.api.getCameraById(cameraId);
        if (result.code === 1) {
          const newCamera = result.data;
          const group = this.cameraGroups.find((g: any) => g.orgId === newCamera.organizationIds[0]);

          if (group) {
            // const cameraIndex = group.cameras.findIndex((c: ICameraInfo) => c.cameraId === newCamera.cameraId);
            // group.cameras[cameraIndex] = newCamera;
            // this.selectedCamera = newCamera;
            // resolve(1);
          }
        }
        resolve(0);
      } catch (err) {
        resolve(0);
      }
    });
  }
  onActive(e, mode) {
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
  onclickrestreamHLS(e) {
    this.codecOutHLS = e == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  onclickrestreamFILE(e) {
    this.codecOutFile = e.target.value == 0 ? this.tamCodecOutPhu.filter(d => d.id == '0') : this.tamCodecOutPhu.filter(d => d.id == '1' || d.id == '2');
  }
  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  visibleActive(mode) {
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
  // setData() {
  //   let tam: any = {};
  //   if (this.hlsDisable) {

  //     tam = {
  //       restreamType: this.cameraForm.controls.restreamHLS.value,
  //       codec: this.cameraForm.controls.codecOutHLS.value == 1 ? 'H264' : 2 ? 'H265' : '',
  //       // codec: this.cameraForm.controls.rateOutFile.value, size: this.cameraForm.controls.sizeOutFile.value
  //     }
  //     this.onActiveHls(tam);
  //   }
  //   else if (this.fileDisable) {
  //     tam = {
  //       recordType: this.cameraForm.controls.restreamFILE.value, codec: this.cameraForm.controls.codecOutFILE.value == 1 ? 'H264' : 2 ? 'H265' : '',
  //       rate: this.cameraForm.controls.rateOutFile.value, size: this.cameraForm.controls.sizeOutFile.value
  //     }
  //     this.onActiveFile(tam);
  //   }
  //   else if (this.mjpegDisable) {
  //     tam = {
  //       // size: this.cameraForm.controls.restreamFILE.value, codec: this.cameraForm.controls.codecOutFILE.value == 1 ? 'H264' : 2 ? 'H265' : '',
  //       size: this.cameraForm.controls.sizeOutMjpeg.value
  //     }
  //     this.onActiveMjpeg(tam);
  //   }
  //   else if (this.webDisable) {
  //     this.onActiveWs(tam);
  //   }
  //   else if (this.rtspdisable) {
  //     tam = { restreamType: this.cameraForm.controls.RestreamTypeRtsp.value }
  //     this.onActiveRtsp(tam);
  //   }
  // }
  convertCameras(camera: any, status: boolean): any {
    this.cameraName = [];
    let hlsRoot;
    try {
      camera.forEach(d => {
        let input: any = [];
        hlsRoot = d.serverInfo.Domain + ':' + d.serverInfo.HLSPort;
        d.profileList.forEach(iput => {
          iput.output.forEach(out => {
            if (out['hls'] != null) {
              out['hls'].link = hlsRoot + out['hls'].link
            }
          });
          input.push({
            cameraId: d.cameraId,
            rtsp: iput.RTSP,
            codec: iput.SourceCodec,
            note: JSON.parse(iput.Note),
            profileID: iput.ProfileID,
            output: iput.output
          });
        })
        input = this.addService(input, status);

        let tam = {
          cameraId: d.cameraId,
          brand: d.brand,
          long: d.long,
          lat: d.lat,
          address: d.address,
          cameraDescription: d.cameraDescription,
          camGroupId: d.camGroupId,
          createdOn: this.ser.format_Date(d.createdOn),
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
    } catch (e) {
      console.log('Lỗi :' + e);
    }
    return this.cameraName;
  }
  // openDialog(t: any, s: any) {
  //   const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result.data) {
  //       this.cameraGroups[0].cameras.forEach(l => {
  //         l.input.forEach(m => {
  //           if (m.profileID === result.data[0].profileID) {
  //             m.service = result.data[0].service;
  //           }
  //         })
  //       })
  //     }
  //   })
  // }
  addService(luongCam: any, status: boolean) {
    luongCam.forEach((d, index) => {
      const service = [];
      d.note.num = index + 1;
      d['service'] = service;
      d.output.forEach((o, idx) => {
        if (o.hls?.enable == 1) {
          d.service.push({ outputID: o.hls.outputID, dichvu: 'hls', codec: o.hls.config.codec, size: '', link: o.hls.link, locked: false, selected: false });
          this.getStatusStream(d.service, status);
        }
        if (o.file?.enable == 1) {
          d.service.push({ outputID: o.file.outputID, dichvu: 'file', codec: o.file.config.codec, size: o.file.config.size, link: '', locked: false, selected: false });
          this.getStatusStream(d.service, status);
        }
        if (o.rtsp?.enable == 1) {
          d.service.push({ outputID: o.rtsp.outputID, dichvu: 'rtsp', codec: o.rtsp.config.codec, size: o.rtsp.config.size, link: o.rtsp.link, locked: false, selected: false });
          this.getStatusStream(d.service, status);
        }
        if (o.ws?.enable == 1) {
          d.service.push({ outputID: o.ws.outputID, dichvu: 'ws', codec: o.ws.config.codec, size: o.ws.config.size, link: o.ws.link, locked: false, selected: false });
          this.getStatusStream(d.service, status);
        }
        if (o.rtmp?.enable == 1) {
          d.service.push({ outputID: o.rtmp.outputID, dichvu: 'rtmp', codec: o.rtmp.config.codec, size: o.rtmp.config.size, link: o.rtmp.link, locked: false, selected: false });
          this.getStatusStream(d.service, status);
        }
      })

    })
    return luongCam;
  }
  getCameraShow(item: any) {
    let profileIDToKeep = null;
    item.input.forEach(t => {
      t.service = t.service.filter(d => {
        if (d.selected === true) {
          return true
        }
        else
          return false
      });
      if (t.service.length > 0) {
        let check = false;
        t.output = t.output.filter(d => {
          const key = Object.keys(d);
          try {
            if (d[`${key[0]}`].enable === 1) {
              if (!check && d[`${key[0]}`].outputID == t.service[0].outputID) {
                profileIDToKeep = t.profileID
                check = true;
                return true;
              }
              else
                return false;
            }

          } catch (error) {
            console.log('filter ', error)
            return false;
          }

        });
      }
      else
        t.service[0].selected = true;
    })
    item.input = item.input.filter(m => m.profileID === profileIDToKeep)
    return item;
  }
  getStatusStream(service: any, state: boolean) {
    let count: number = 0;
    let co: boolean = false;
    service.forEach(f => {
      if (state) {
        switch (f.dichvu) {
          case 'hls':
            if (!co && count == 0) {
              f.locked = false;
              f.selected = true;
              co = true;
              count++;
            }
            else {
              f.locked = false;
              f.selected = false;
            }
            break;
          case 'file':
            f.locked = true;
            f.selected = false;
            break;
          case 'rtsp':
            if (!co && count == 0) {
              f.locked = false;
              f.selected = true;
              co = true;
              count++;
            }
            else {
              f.locked = false;
              f.selected = false;
            }
            break;
          case 'ws':
            if (!co && count == 0) {
              f.locked = false;
              f.selected = true;
              co = true;
              count++;
            }
            else {
              f.locked = false;
              f.selected = false;
            }
            break;
          case 'rtmp':
            if (!co && count == 0) {
              f.locked = false;
              f.selected = true;
              co = true;
              count++;
            }
            else {
              f.locked = false;
              f.selected = false;
            }
            break;
        }
      } else {
        switch (f.dichvu) {
          case 'file':
            if (!co && count == 0) {
              f.locked = false;
              f.selected = true;
              co = true;
              count++;
            } else {
              f.locked = false;
              f.selected = false;
            }
            break;
          case 'hls':
          case 'rtsp':
          case 'ws':
          case 'rtmp':
            f.locked = true;
            f.selected = false;
            break;
        }
      }

    })
  }
  getCamToState(luong: any, state: boolean) {
    luong.forEach(c => {
      c.cameras.forEach(item => {
        let count: number = 0;
        let co: boolean = false;
        item.input.forEach(t => {
          t.service.forEach((f, idx) => {
            if (state) {
              switch (f.dichvu) {
                case 'hls':
                  if (!co && count == 0) {
                    f.locked = false;
                    f.selected = true;
                    co = true;
                    count++;
                  }
                  else {
                    f.locked = false;
                    f.selected = false;
                  }
                  break;
                case 'file':
                  f.locked = true;
                  f.selected = false;
                  break;
                case 'rtsp':
                  if (!co && count == 0) {
                    f.locked = false;
                    f.selected = true;
                    co = true;
                    count++;
                  }
                  else {
                    f.locked = false;
                    f.selected = false;
                  }
                  break;
                case 'ws':
                  if (!co && count == 0) {
                    f.locked = false;
                    f.selected = true;
                    co = true;
                    count++;
                  }
                  else {
                    f.locked = false;
                    f.selected = false;
                  }
                  break;
                case 'rtmp':
                  if (!co && count == 0) {
                    f.locked = false;
                    f.selected = true;
                    co = true;
                    count++;
                  }
                  else {
                    f.locked = false;
                    f.selected = false;
                  }
                  break;
              }
            } else {
              switch (f.dichvu) {
                case 'file':
                  if (!co && count == 0) {
                    f.locked = false;
                    f.selected = true;
                    co = true;
                    count++;
                  } else {
                    f.locked = false;
                    f.selected = false;
                  }
                  break;
                case 'hls':
                case 'rtsp':
                case 'ws':
                case 'rtmp':
                  f.locked = true;
                  f.selected = false;
                  break;
              }
            }

          })
        })
      })
    })
    return luong;
  }

  filterCamera(cam: any) {
    cam.forEach(d => {
      d.profileList.forEach(e => {
        const newOutput = [];
        e.output.forEach(f => {
          if (f.hls?.config.codec == 'H264')
            newOutput.push({ 'hls': f.hls });
          if (f.file?.config.codec == 'H264')
            newOutput.push({ 'file': f.file });
        })
        e.output = newOutput;
      })
    })
    return cam;
  }
  async onResetStream(el: any) {
    if (el.status !== '2') {
      try {
        const res = await this.api.restartStream(el.cameraId);
        if (res.code == 1)
          this.ser.showSuccess('Kích hoạt luồng ' + el.cameraId + ' thành công!');
        else
          this.ser.showInfo('Kích hoạt luồng ' + el.cameraId + ' không thành công!' + res.code);
      } catch (err) {
        this.ser.showError('Lỗi kích hoạt Stream ' + err);
      }
    }
    else {
      this.ser.showInfo('Luồng ' + el.cameraId + ' đã được kích hoạt rồi!');
    }
  }
  async onStopStream(el: any) {
    if (el.status === '2') {
      try {
        const res = await this.api.stopStream(el.cameraId);
        if (res.code == 1)
          this.ser.showSuccess('Ngừng kích hoạt luồng ' + el.cameraId + ' thành công!');
        else
          this.ser.showInfo(' Ngừng kích hoạt luồng ' + el.cameraId + ' không thành công!' + res.code);
      } catch (err) {
        this.ser.showError('Lỗi Ngừng kích hoạt Stream ' + err);
      }
    }
    else {
      this.ser.showInfo('Luồng ' + el.cameraId + ' đã ngừng kích hoạt rồi!');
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
  // ngOnChanges(changes: SimpleChanges) {
  //   for (const propName in changes) {
  //     // console.log('p',propName);
  //     if (changes.hasOwnProperty(propName)) {
  //       if (propName === 'live') {
  //         switch (changes[propName].currentValue) {
  //           case 'Live':
  //             if (changes[propName].previousValue == undefined) {
  //               this.getAllCamera(true)
  //             }
  //             else
  //               setTimeout(() => {
  //                 this.getCamToState(this.cameraGroups, true);
  //               }, 300);
  //             this.duplicated = false;
  //             break;
  //           case 'Playback':
  //             if (changes[propName].previousValue == undefined) {
  //               this.getAllCamera(false);
  //             } else
  //               setTimeout(() => {
  //                 this.getCamToState(this.cameraGroups, false);
  //               }, 300);
  //             this.duplicated = true;
  //             break;
  //           case 'cutVideo':
  //             if (changes[propName].previousValue == undefined) {
  //               this.getAllCamera(true);
  //             } else
  //               setTimeout(() => {
  //                 this.getCamToState(this.cameraGroups, true);
  //               }, 300);
  //             this.duplicated = false;
  //             break;

  //         }
  //       }
  //     }
  //   }

  // }
  getListFileVideo(cam: any) {
    var arrTemp = [];
    arrTemp.push(cam);
    arrTemp.push(this.arrListCam);
    // this.openDialog(ListfilevideoComponent, arrTemp);
    console.log(arrTemp);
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
