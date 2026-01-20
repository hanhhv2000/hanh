import { ChangeDetectorRef, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, SimpleChanges, ViewChildren, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { ShareDataService } from '../../services/share-data.service';
import { CamStatusManagerService } from '../../services/cam-status-manager.service';
import { AuthService } from '../../services/auth.service';
import { ITreeNodeModel } from '../../interfaces/treenodemodel';
import { TreeCheckboxNode } from '../../interfaces/treebox';
import { ClrSelectedState } from '@clr/angular';
import { File, TreeSelected } from '../../interfaces/treecameracheckbox';

interface CameraTreeNode {
  id?: string;
  name: string;
  level: number;
  checked: boolean;
  disabled?: boolean;
  expanded?: boolean,
  items?: CameraTreeNode[];
  parent?: CameraTreeNode;
  running_status?: string;
  status?: 'success' | 'info' | 'danger' | 'neutral';
  isSolid?: boolean;
}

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
  styleUrls: ['./camera-tree-list.component.css'],
})
export class CameraTreeListComponent implements OnDestroy, OnInit {
  @ViewChildren('clrBtnGroup', { read: ElementRef }) clrBtnGroup!: QueryList<ElementRef>;
  @Input() height: number = 0;
  @Input() live: any;
  @Input() cameraGroups: any[] = [];
  mode: string = '';
  modal: boolean = false;
  cameraForm: FormGroup;
  subscription: Subscription[] = [];
  cameraOnboard: any = [];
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
  dashboardLength!: number;
  private updatingSelection: boolean = false;
  selectedCameras: any[] = [];
  selectedCameraIds = new Set<string>();
  cameraSelection: boolean = true;
  checkboxTree: CameraTreeNode[] = [];
  constructor(
    private api: ApiService,
    private ser: ShareDataService,
    private cameraStatus: CamStatusManagerService,
    private fb: FormBuilder,
  ) {
    this.cameraForm = this.fb.group({

    });
  }

  async ngOnInit() {
    this.getAllCamera(true);
    this.getAllCameras();

  }
  getChildren(folder: File) {
    return folder.files;
  }
  async getAllCameras() {
    let res = await this.api.getAllCameras_aicams();
    if (res.status === 'OK') {
      this.CameraList_ = res.data;
    }
  }

  async getAllCamera(sta: boolean) {
    this.updatingSelection = false;
    this.cameraGroups = [];
    this.checkboxTree = [];
    const res = await this.api.getAllCameras_aicam();
    if (res.status === 'OK') {

      this.checkboxTree = res.data.map((node: any) =>
        this.convertCameraToNode(node)
      )
      this.addRunningStatusToTree(this.checkboxTree);

    }
    else {
      this.ser.showError('Không kết nối API được !');
      return
    }
    setTimeout(() => {
      this.updatingSelection = true;
    });
  }
  convertNodeToFile(node: any, level: 1 | 2 | 3 = 1): File {
    const isArea = node.nodeType === 'area';
    return {
      name: node.label,
      isFolder: isArea,
      level,
      expanded: level === 1,
      selected: ClrSelectedState.UNSELECTED as any,
      files: isArea && node.children ? node.children.map((child: any) =>
        this.convertNodeToFile(child, (level + 1) as 1 | 2 | 3)) : undefined,
      data: node.nodeType === 'camera' ? node : undefined
    };

  }

  convertCameraToNode(node: any, parent?: CameraTreeNode): CameraTreeNode {
    let level: 1 | 2 | 3;
    if (node.nodeType === 'camera') {
      level = 3;
    } else if (!parent) {
      level = 1;
    } else {
      level = 2;
    }

    const current: CameraTreeNode = {
      id: node.nodeType === 'camera' ? node.id : undefined,
      name: node.label,
      level,
      checked: false,
      disabled: false,
      expanded: level === 1,
      parent
    };

    current.items = node.children?.length
      ? node.children.map((child: any) =>
        this.convertCameraToNode(child, current)
      )
      : undefined;

    return current;
  }

  addRunningStatusToTree(nodes: CameraTreeNode[]) {
    const statusMap = new Map(
      this.CameraList_.map((s: any) => [
        s._id || s.id,
        s.running_status
      ])
    );

    const walk = (list: CameraTreeNode[]) => {
      list.forEach(node => {
        if (node.level === 3 && node.id) {
          (node as any).running_status = statusMap.get(node.id) ?? 'OFFLINE';
          this.updateCameraState(node);
        }
        if (node.items?.length) {
          walk(node.items);
        }
      });
    };
    walk(nodes);
  }
  //*==============================================================//

  syncParentChecked(parent: CameraTreeNode) {
    const cams = this.collectCameras(parent);
    parent.checked = cams.length > 0 && cams.every(c => c.checked);
  }
  // ---------------------------------------------------------------//
  onToggle(node: CameraTreeNode, event: Event) {
    const input = event.target as HTMLInputElement;
    const checked = input.checked;
    if (node.level === 3) {
      this.toggleCamera(node, event);
      this.syncUp(node.parent);
    } else {
      this.toggleParent(node, checked);
      const firstChild = node.items?.[0];
      if (firstChild) {
        this.syncUp(firstChild);
      }
    }
    this.updateDisableState();
  }

  toggleCamera(cam: CameraTreeNode, event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.checked) {
      if (this.selectedCameraIds.size >= this.dashboardLength) {
        input.checked = false;
        return;
      }
      cam.checked = true;
      this.selectedCameraIds.add(cam.id!);
      this.ser.transferData('getCameraSelected', cam);
    } else {
      cam.checked = false;
      this.selectedCameraIds.delete(cam.id!);
      this.ser.transferData('removeCameraSelected', cam);
    }
  }
  toggleParent(node: CameraTreeNode, checked: boolean) {
    if (!checked) {
      this.walkTree([node], n => {
        n.checked = false;
        n.indeterminate = false;
        if (n.level === 3) {
          this.selectedCameraIds.delete(n.id!);
          this.ser.transferData('removeCameraSelected', n);
          n.disabled = false;
        }
      });
      return;
    }
    const cams = this.collectCameras(node);
    let available =
      this.dashboardLength - this.selectedCameraIds.size;

    for (const cam of cams) {
      if (available <= 0) break;
      if (cam.checked) continue;

      cam.checked = true;
      this.selectedCameraIds.add(cam.id!);
      this.ser.transferData('getCameraSelected', cam);
      available--;
    }
  }
  collectCameras(node: CameraTreeNode): CameraTreeNode[] {
    if (node.level === 3) return [node];
    return (node.items ?? []).flatMap(c =>
      this.collectCameras(c)
    );
  }

  syncUp(node?: CameraTreeNode) {
    while (node) {
      if (node.items?.length) {
        node.checked = node.items.some(c => c.checked);
      }
      node = node.parent;
    }
  }

  updateDisableState() {
    const full = this.selectedCameraIds.size >= this.dashboardLength;
    this.walkTree(this.checkboxTree, node => {
      if (node.level !== 3) return;
      node.disabled = full && !node.checked;
    });
  }
  isCameraDisabled(cameraId: string | null): boolean {
    if (!cameraId) return false;
    return (
      this.selectedCameraIds.size >= this.dashboardLength && !this.selectedCameraIds.has(cameraId)
    );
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

  trackById(_: number, node: TreeCheckboxNode) {
    return node.id;
  }

  getSelectedCameras(): TreeCheckboxNode[] {
    const result: TreeCheckboxNode[] = [];
    this.checkboxTree.forEach((group: any) => {
      group.items?.forEach((area: any) => {
        area.items?.forEach((cam: any) => {
          if (cam.selected === ClrSelectedState.SELECTED) {
            result.push(cam);
          }
        });
      });
    });
    return result;
  }

  updateCameraDisableState(isChecking: boolean) {
    const full = this.selectedCameraIds.size >= this.dashboardLength;
    this.walkTree(this.checkboxTree, node => {
      if (node.level === 3) {
        const id = node.data?.id;
        const isSelected = this.selectedCameraIds.has(id);
        if (isChecking) {
          if (full && !isSelected) {
            node.selected = 0;
            node.disabled = true;
          } else {
            node.disabled = false;
          }
        } else {
          node.disabled = false;
        }
      }
    });
  }

  resetSubtree(root: any) {
    this.updatingSelection = false;
    this.walkTree([root], node => {
      node.selected = 0;
      node.disabled = false;
      if (node.level === 3) {
        const id = node.data?._id;
        if (id) {
          this.selectedCameraIds.delete(id);
        }
      }
    });
    setTimeout(() => {
      this.updatingSelection = true;
    }, 0);
  }

  forceResetSubtree(root: any) {
    this.updatingSelection = false;
    this.walkTree([root], node => {
      node.selected = 0;
      node.disabled = false;
      if (node.level === 3) {
        const id = node.data?._id;
        if (id) {
          this.selectedCameraIds.delete(id);
        }
      }
    });
    setTimeout(() => {
      this.updatingSelection = true;
    }, 0);
  }

  walkTree(nodes: any[], cb: (node: any) => void) {
    if (!nodes) return;
    nodes.forEach(n => {
      cb(n);
      if (n.items?.length) {
        this.walkTree(n.items, cb);
      }
    });
  }
  // ===========================================================//


  normalizeCamera(area: TreeCheckboxNode) {
    area.items?.forEach(cam => {
      if (cam.selected === ClrSelectedState.INDETERMINATE) {
        cam.selected = ClrSelectedState.SELECTED;
      }
    });
  }
  getCameraIdFromVideoID(videoID: string): string | null {
    const parts = videoID.split('_');
    return parts.length >= 3 ? parts[1] : null;
  }
  uncheckCameraById(cameraId: string) {
    let targetCam: CameraTreeNode | null = null;

    this.walkTree(this.checkboxTree, node => {
      if (node.level === 3 && node.id === cameraId) {
        targetCam = node;
      }
    });

    if (!targetCam) return;

    // ❌ uncheck camera
    (targetCam as CameraTreeNode).checked = false;
    (targetCam as CameraTreeNode).disabled = false;

    // 🔼 sync lại cha (area, group)
    this.syncUp((targetCam as CameraTreeNode).parent);

    // 🔒 cập nhật disable nếu đủ slot
    this.updateDisableState();
  }

  ngAfterViewInit() {
    this.subscription.push(this.ser.subscribe('statusDashboard', (d: any) => {
      if (d) {
        this.dashboardLength = d.length;
      }
    }))

    this.subscription.push(this.ser.subscribe('playersStatus', (d: any) => {
      this.cameraOnboard = d;
      if (d.videoID) {
        const cameraId = this.getCameraIdFromVideoID(d.videoID) || '';
        const isSelected = this.selectedCameraIds.has(d.videoID.split('_')[1]);
        if (isSelected) {
          this.selectedCameraIds.delete(cameraId);
          this.uncheckCameraById(cameraId);
        }
      }

    }));
    this.subscription.push(this.ser.subscribe('getLayoutCamera', (d: any) => {
      this.arrListCam = [];
      d = d.filter((item: any) => item.text !== '---Tất cả---')
      this.arrListCam = [...d];

    }));
    this.subscription.push(this.ser.subscribe('fullDashboard', (d: any) => {
    }))
    this.subscription.push(this.ser.subscribe('NotHLS', (d: any) => {

    }))
    this.cameraStatus.socketEventWithNoFilter.subscribe((x: any) => {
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
    event.dataTransfer?.setData('item', JSON.stringify(camera));
    event.dataTransfer.effectAllowed = 'copyMove';
  }
  onDragEnd(event: DragEvent) {
    console.log('Drag ended');
  }

  updateCameraState(camera: CameraTreeNode) {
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
        camera.isSolid = true;
        break;

      case 'STOP':
      case 'OFFLINE':
        camera.status = 'danger';
        camera.isSolid = true;
        break;

      default:
        camera.status = 'neutral';
        camera.isSolid = true;
    }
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
        if (node.items?.length) {
          loop(node.items);
        }
      });

    };
    loop(nodes);
  }


  showCameraModal(camera: any) {
    let tam = {
      title: 'Chọn',
      data: camera,
      btn_title: 'Lưu',
      shape: 'check',
      shapeTitle: 'plus-circle'
    }
  }
  onNodeClick(event: MouseEvent, node: any) {
    event.stopPropagation();

    if (node.nodeType === 'camera') {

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
