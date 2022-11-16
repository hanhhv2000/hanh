import { Component, Input, OnDestroy, OnInit } from '@angular/core';
// import { ClrDialogService } from 'clr-dialog/lib/clr-dialog.service';
import { ToastrService } from 'ngx-toastr';
import { ICameraInfo } from 'src/app/interfaces/camera-info';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';
import { CameraActiveComponent } from '../modal/camera-active/camera-active.component';
import { AuthService } from 'src/app/services/auth.service';
import { ClrDialogService } from 'clr-dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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

type ServiceName = 'hls' | 'ptz' | 'recording' | 'mjpeg' | 'rtsp' | 'ws';

@Component({
  selector: 'app-camera-tree-list',
  templateUrl: './camera-tree-list.component.html',
  styleUrls: ['./camera-tree-list.component.css']
})
export class CameraTreeListComponent implements OnDestroy, OnInit {
  @Input() height: number;

  cameraGroups: any = [];
  cameraModalVisible = false;
  selectedCamera: ICameraInfo;
  dialogResult: any;
  mode: string;
  modal: boolean = false;
  // codecOutHLS: any = [];
  // restreamHLS: any = [];
  // linkHls: string = '';
  // linkWs: string = '';
  // kich_hoat: boolean = false;
  // huy_kichhoat: boolean = false;
  // camForm: FormGroup;

  constructor(
    private toastr: ToastrService,
    private api: ApiService,
    private ser: ShareDataService,
    private cameraStatus: CamStatusManagerService,
    private _clrDialogService: ClrDialogService,
    private auth: AuthService,
    private fb: FormBuilder
  ) {

  }

  async ngOnInit() {

    const result = await this.api.getAllCameras(false);

    if (result.code === 1) {
      const cameras = result.data;
      const organizationIds = [...new Set(cameras.map((c: any) => c.organizationIds).flat())];

      organizationIds.forEach((orgId: string) => {
        const camerasInOrg = cameras.filter((c: any) => c.organizationIds.includes(orgId));
        this.cameraGroups.push({
          orgId,
          cameras: camerasInOrg,
          expanded: false,
        });
      });
      // console.log(this.cameraGroups)
    }

    this.cameraStatus.socketEventWithNoFilter.subscribe({
      next: (data: any) => {
        // console.log('Socket received in camera tree', JSON.stringify(data, null, 2));
      },
    });
  }
  // selectedCam() {
  //   this.camForm.controls.camId.setValue(this.selectedCamera.cameraId);
  //   this.camForm.controls.temCam.setValue(this.selectedCamera.cameraDescription);
  //   // this.kichhoatControls()

  // }
  // kichhoat(name: string) {
  //   switch (name) {
  //     case 'hls':
  //       return this.kich_hoat = this.selectedCamera.output.hls?.enable == 0 || this.selectedCamera.output.hls?.status == 2 ? true : false;
  //     // this.huykichhoat = this.selectedCamera.output.hls.enable == 1 && this.selectedCamera.output.hls.status !== 2 ? true : false;
  //   }

  // }
  // huykichhoat(name: string) {
  //   switch (name) {
  //     case 'hls':
  //       return this.huy_kichhoat = this.selectedCamera.output.hls?.enable == 1 && this.selectedCamera.output.hls?.status !== 2 ? true : false;
  //     // this.huykichhoat = this.selectedCamera.output.hls.enable == 1 && this.selectedCamera.output.hls.status !== 2 ? true : false;


  //   }
  // }
  ngOnDestroy(): void {
    this.cameraStatus.socketEventWithNoFilter.unsubscribe();
  }

  onDrag(event: any, camera: any) {
    event.dataTransfer.setData('item', JSON.stringify(camera));
    event.dataTransfer.effectAllowed = 'copyMove';
  }

  getHlsColorClass(camera: any) {
    switch (camera.output.hls?.status) {
      case 1: return HlsColorClass.on;
      case 2: return HlsColorClass.off;
      case 3: return HlsColorClass.retrying;
      case 4: return HlsColorClass.down;
      default: return HlsColorClass.off;
    }
  }

  getServiceColorClass(camera: any, type: string) {
    const service = type === 'recording' ? camera.output.file : camera.output.ws;

    switch (service?.status) {
      case 1: return ColorClass.on;
      case 2: return ColorClass.off;
      case 3: return ColorClass.retrying;
      case 4: return ColorClass.down;
      default: return ColorClass.off;
    }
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


      // case 'hls':
      //   if (this.selectedCamera.output.hls?.enable == 1 && this.selectedCamera.output.hls?.status == 1) {
      //     return ServiceBlockColorClass.on;
      //   } else
      //     return ServiceBlockColorClass.off;

      // case 'recording':
      //   if (this.selectedCamera.output.file?.enable == 1 && this.selectedCamera.output.file?.status == 1) {
      //     return ServiceBlockColorClass.on;
      //   } else
      //     return ServiceBlockColorClass.off;
      // case 'mjpeg':
      //   if (this.selectedCamera.output.mjpeg?.enable == 1 && this.selectedCamera.output.mjpeg?.status == 1) {
      //     return ServiceBlockColorClass.on;
      //   } else
      //     return ServiceBlockColorClass.off;

      // case 'ws':
      //   if (this.selectedCamera.output.ws?.enable && this.selectedCamera.output.ws?.status == 1) {
      //     return ServiceBlockColorClass.on;
      //   } else
      //     return ServiceBlockColorClass.off;
    }
  }

  showCameraModal(camera: any) {
    console.log(camera);
    this.selectedCamera = camera;
    this.cameraModalVisible = true;
    this.modal = true;
    // this.selectedCam();
  }


  nodeExpandedChange(event: any, orgId: string) {
    this.cameraGroups.find((g: any) => g.orgId === orgId).expanded = event;
  }

  onNodeClick(event: any, orgId: string) {
    const clickedElement = event.target;
    const clickedGroup = this.cameraGroups.find((g: any) => g.orgId === orgId);

    if (this.isElementHasClass(clickedElement, 'clr-treenode-content')
      && this.isElementHasClass(clickedElement.previousElementSibling, 'clr-treenode-caret')) {
      clickedGroup.expanded = !clickedGroup.expanded;
    } else if (this.isElementHasClass(clickedElement.parentElement, 'clr-treenode-content')
      && this.isElementHasClass(clickedElement.parentElement.previousElementSibling, 'clr-treenode-caret')) {
      clickedGroup.expanded = !clickedGroup.expanded;
    }
  }
  closeModal() {
    this.cameraModalVisible = false;
  }

  async activateService(serviceName: ServiceName) {
    switch (serviceName) {
      case 'hls':
        this.onActive(this.selectedCamera, 'hls');
        // try {
        //   await this.api.activateHls(this.selectedCamera.cameraId, this.selectedCamera.output.hls.config.codec, this.selectedCamera.output.hls.config.restreamType);
        //   await this.refreshCamera(this.selectedCamera.cameraId);
        //   this.toastr.success('Kích hoạt dịch vụ HLS streaming thành công');
        // } catch {
        //   this.toastr.error('Không kích hoạt được dịch vụ HLS streaming', 'Lỗi');
        // }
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
    try {
      await this.api.activateRecording(this.selectedCamera.cameraId, cam.codec, cam.recordType, cam.rate, cam.size);
      await this.refreshCamera(this.selectedCamera.cameraId);
      this.toastr.success('Kích hoạt dịch vụ recording thành công');
    } catch {
      this.toastr.error('Không kích hoạt được dịch vụ recording', 'Lỗi');
    }
  }
  async onActiveHls(cam: any) {
    try {
      await this.api.activateHls(this.selectedCamera.cameraId, cam.codec, cam.restreamType);
      await this.refreshCamera(this.selectedCamera.cameraId);
      this.toastr.success('Kích hoạt dịch vụ HLS streaming thành công');
    } catch {
      this.toastr.error('Không kích hoạt được dịch vụ HLS streaming', 'Lỗi');
    }
  }
  async onActiveMjpeg(cam: any) {
    try {
      await this.api.activateMjpeg(this.selectedCamera.cameraId, cam.size);
      await this.refreshCamera(this.selectedCamera.cameraId);
      this.toastr.success('Kích hoạt dịch vụ mjpeg thành công');
    } catch {
      this.toastr.error('Không kích hoạt được dịch vụ mjpeg', 'Lỗi');
    }
  }
  async onActiveWs(cam: any) {
    try {
      await this.api.activateWs(this.selectedCamera.cameraId);
      await this.refreshCamera(this.selectedCamera.cameraId);
      this.toastr.success('Kích hoạt dịch vụ WebSocket streaming thành công');
    } catch {
      this.toastr.error('Không kích hoạt được dịch vụ WebSocket streaming', 'Lỗi');
    }
  }
  async deactivateService(serviceName: ServiceName) {
    switch (serviceName) {
      case 'hls':
        try {
          let result = await this.api.deactivateHls(this.selectedCamera.cameraId);
          console.log('deactive: ' + result);
          let res = await this.refreshCamera(this.selectedCamera.cameraId);
          console.log('refresh: ' + res);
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
    //console.log(event)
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
    //console.log(cameraId);
    return new Promise(async resolve => {
      try {
        const result = await this.api.getCameraById(cameraId);
        console.log(result);
        if (result.code === 1) {
          const newCamera = result.data;
          const group = this.cameraGroups.find((g: any) => g.orgId === newCamera.organizationIds[0]);

          if (group) {
            const cameraIndex = group.cameras.findIndex((c: ICameraInfo) => c.cameraId === newCamera.cameraId);
            group.cameras[cameraIndex] = newCamera;
            this.selectedCamera = newCamera;
            resolve(1);
          }
        }
        resolve(0);
      } catch (err) {
        resolve(0);
      }
    });
  }
  onActive(e, mode) {
    if (this.chkVaitroQuyen('cam_update')) {
      let tam = {
        title: 'Kích hoạt camera(' + mode + ')',
        data: e,
        btn_title: 'Đồng ý',
        shape: 'storage',
        shapeTitle: 'wrench',
        mode: mode
      }
      this.openDialog(CameraActiveComponent, tam);
    }
    else
      this.ser.showWarn('Chưa được cấp quyền cập nhật camera!');
    // });
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(TheResult => {
      this.dialogResult = TheResult;
      console.log(TheResult)
      if (t == CameraActiveComponent) {
        if (this.dialogResult.length > 0) {
          switch (s.mode) {
            case 'file':
              this.onActiveFile(this.dialogResult[0]);
              break;
            case 'hls':
              this.onActiveHls(this.dialogResult[0]);
              break;
            case 'mjpeg':
              this.onActiveMjpeg(this.dialogResult[0]);
              break;
            case 'ws':
              this.onActiveWs(this.dialogResult[0]);
              break;
          }
        }
      }
      // else if (t == XacnhanComponent) {
      //   if (TheResult)
      //     this.deleteServer(s);
      // }
    });
  }
  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
}
