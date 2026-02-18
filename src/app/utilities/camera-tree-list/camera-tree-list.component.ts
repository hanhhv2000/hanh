import { ChangeDetectorRef, Component, ElementRef, Input, OnDestroy, OnInit, QueryList, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { ShareDataService } from '../../services/share-data.service';
import { CamStatusManagerService } from '../../services/cam-status-manager.service';
import { ITreeNodeModel } from '../../interfaces/treenodemodel';
import { TreeCheckboxNode } from '../../interfaces/treebox';
import { ClrSelectedState } from '@clr/angular';
import { CameraRejectMessage, CameraSelectMessage, CameraTreeNode, File, MSG } from '../../interfaces/treecameracheckbox';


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
  cameraList: any = [];
  spinnerVisible: boolean = false;
  eventDragg: boolean = true;
  arrListCam: any = [];
  CameraList_: any = [];
  dashboardLength: number = 4;
  updatingSelection: boolean = false;
  selectedCameraIds = new Set<string>();

  cameraSelection: boolean = true;
  checkboxTree: CameraTreeNode[] = [];
  searchText = '';
  filteredTree: any[] = [];
  nextIds = new Set<string>();
  private refillTimer: any = null;
  private activeRoot: CameraTreeNode | null = null;

  constructor(
    private api: ApiService,
    private ser: ShareDataService,
    private cameraStatus: CamStatusManagerService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.cameraForm = this.fb.group({
    });
  }

  async ngOnInit() {
    this.getAllCamera(true);
    this.getAllCameras();
    this.selectedCameraIds = new Set();
  }
  getChildren(folder: File) {
    return folder.files;
  }
  async getAllCameras() {
    try {
      let res = await this.api.getAllCameras_aicams();
      if (res.status === 'OK') {
        this.CameraList_ = res.data;
      }
    }
    catch (er) {
      this.ser.showError('Lỗi:' + er);
    }
  }

  async getAllCamera(sta: boolean) {
    this.updatingSelection = false;
    this.checkboxTree = [];
    try {
      const res = await this.api.getAllCameras_aicam();
      if (res) {
        if (res.status === 'OK') {
          this.checkboxTree = res.data.map((node: any) =>
            this.convertCameraToNode(node)
          )
          this.addRunningStatusToTree(this.checkboxTree);
          this.filteredTree = this.checkboxTree;
          this.ser.transferData('endLoadCamera', true);
        }
        setTimeout(() => {
          this.updatingSelection = true;
        });
      }
    }
    catch (er) {
      throw er;
    }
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

    const arrList = (list: CameraTreeNode[]) => {
      list.forEach(node => {
        if (node.level === 3 && node.id) {
          (node as any).running_status = statusMap.get(node.id) ?? 'OFFLINE';
          this.updateCameraState(node);
        }
        if (node.items?.length) {
          arrList(node.items);
        }
      });
    };
    arrList(nodes);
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
      this.syncUp(node);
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
      this.ser.transferData(MSG.SELECT_CAM, { cam, source: 'CAM' });
    } else {
      cam.checked = false;
      this.selectedCameraIds.delete(cam.id!);
      this.ser.transferData('removeCameraSelected', cam);
    }
  }
  toggleParent(node: CameraTreeNode, checked: boolean) {
    if (!checked) {
      this.camTree([node], (n: any) => {
        n.checked = false;
        n.disabled = false;
        n.rejected = false;
        if (n.level === 3) {
          this.selectedCameraIds.delete(n.id!);

          this.ser.transferData('removeCameraSelected', n);
        }
      });
      this.updateParentState(node);
      return;
    }
    this.activeRoot = node;
    const cams = this.collectCameras(node);
    let available = this.dashboardLength - this.selectedCameraIds.size;
    if (available <= 0) return;
    for (const cam of cams) {
      if (available <= 0) break;
      if (cam.checked) continue;
      if (cam.rejected) continue;
      cam.checked = true;
      this.selectedCameraIds.add(cam.id!);
      this.ser.transferData(MSG.SELECT_CAM, {
        cam,
        source: 'PARENT'
      });

      available--;
    }
    this.updateParentState(node);

  }

  updateParentState(node?: CameraTreeNode) {
    if (!node) return;
    const children = node.items ?? [];
    const hasChecked = children.some(c =>
      c.level === 3
        ? c.checked
        : this.collectCameras(c).some(cam => cam.checked)
    );

    node.checked = hasChecked;
    this.updateParentState(node.parent);

  }
  collectCameras(node: CameraTreeNode): CameraTreeNode[] {
    const result: CameraTreeNode[] = [];
    const walk = (n: CameraTreeNode) => {
      if (n.level === 3) {
        result.push(n);
        return;
      }
      n.items?.forEach(child => walk(child));
    };

    walk(node);
    return result;
  }

  toggleByLabel(event: MouseEvent, cam: any) {
    event.stopPropagation();
    if (cam.disabled) return;
    cam.checked = !cam.checked;
    this.onToggle(cam, { target: { checked: cam.checked } } as any);
  }
  onParentLabelClick(e: MouseEvent, parent: CameraTreeNode) {
    e.stopPropagation();
    const next = !parent.checked;
    this.onToggle(parent, e);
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
    const available = this.dashboardLength - this.selectedCameraIds.size;

    this.camTree(this.filteredTree, node => {
      if (node.level !== 3) return;
      const isSelected = this.selectedCameraIds.has(node.id!);
      node.checked = isSelected;
      node.disabled = !isSelected && available <= 0;
    });

    this.camTree(this.filteredTree, node => {
      if (node.level !== 2) return;
      const children = node.items || [];
      node.checked = children.some((c: any) => c.checked);
      const available = this.dashboardLength - this.selectedCameraIds.size;
      node.disabled = available <= 0 && !node.checked;
    });


    this.camTree(this.filteredTree, node => {
      if (node.level !== 1) return;
      const children = node.items || [];
      node.checked = children.some((c: any) => c.checked);
      const available = this.dashboardLength - this.selectedCameraIds.size;
      node.disabled = available <= 0 && !node.checked;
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
    this.filteredTree.forEach((group: any) => {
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
    this.camTree(this.filteredTree, node => {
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
    this.camTree([root], node => {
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

  camTree(nodes: any[], nut: (node: any) => void) {
    if (!nodes) return;
    nodes.forEach(n => {
      nut(n);
      if (n.items?.length) {
        this.camTree(n.items, nut);
      }
    });
  }
  // ===========================================================//
  onSearchTree() {
    const keyword = this.searchText.trim().toLowerCase();
    if (!keyword) {
      this.filteredTree = this.checkboxTree;
      this.collapseAll(this.filteredTree);
      return;
    }
    this.filteredTree = this.filterTree(this.checkboxTree, keyword);
  }
  filterTree(tree: any[], keyword: string): any[] {
    return tree.map(group => {
      const areas = group.items?.map((area: any) => {
        const cams = area.items?.filter((cam: any) => cam.name.toLowerCase().includes(keyword));
        if (cams?.length) {
          return {
            ...area,
            items: cams,
            expanded: true
          };
        }
        if (area.name.toLowerCase().includes(keyword)) {
          return {
            ...area,
            expanded: true
          };
        }
        return null;
      }).filter(Boolean);

      if (areas?.length || group.name.toLowerCase().includes(keyword)) {
        return {
          ...group,
          items: areas,
          expanded: true
        };
      }
      return null;
    }).filter(Boolean);
  }
  collapseAll(tree: any[]) {
    tree.forEach(g => {
      g.expanded = false;
      g.items?.forEach((a: any) => a.expanded = false);
    });
  }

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
  uncheckCameraById(cameraId: string, src: string) {
    let targetCam: CameraTreeNode | null = null;
    this.camTree(this.filteredTree, node => {
      if (node.level === 3 && node.id === cameraId) {
        targetCam = node;
      }
    });

    if (!targetCam) return;
    (targetCam as CameraTreeNode).checked = false;
    (targetCam as CameraTreeNode).disabled = false;
    setTimeout(() => {
      this.syncUp((targetCam as CameraTreeNode).parent);
      this.updateDisableState();
    }, 200);

    this.cdr.detectChanges();

  }
  refillAfterReject() {
       if (!this.activeRoot) return;
    let available = this.dashboardLength - this.selectedCameraIds.size;
    if (available <= 0) return;
    const allCams: CameraTreeNode[] = [];
    for (const root of this.filteredTree) {
      allCams.push(...this.collectCameras(this.activeRoot));
    }

    for (const cam of allCams) {
      if (available <= 0) break;
      if (cam.checked) continue;
      if (cam.rejected) continue;
      if (cam.disabled) continue;

      cam.checked = true;
      this.selectedCameraIds.add(cam.id!);
      this.syncUp(cam.parent);
      this.ser.transferData(MSG.SELECT_CAM, {
        cam,
        source: 'REFILL'
      });

      available--;
    }
    this.updateDisableState();
  }
  
  handleRejectedCamera(payload: CameraRejectMessage) {
    const cam = payload.cam;
    cam.checked = false;
    cam.rejected = true;
    this.selectedCameraIds.delete(cam.id!);
    this.syncUp(cam.parent);
    this.updateDisableState();
    if (payload.source === 'CAM') {
      this.updateDisableState();
      return;
    }
    if (this.refillTimer) {
      clearTimeout(this.refillTimer);
    }

    this.refillTimer = setTimeout(() => {
      this.refillAfterReject();
    }, 0);
  }

  checkCameraById(cameraId: string) {
    let targetCam: CameraTreeNode | null = null;
    this.camTree(this.filteredTree, node => {
      if (node.level === 3 && node.id === cameraId) {
        targetCam = node as CameraTreeNode;
      }
    });
    if (!targetCam) return;
    (targetCam as CameraTreeNode).checked = true;
    (targetCam as CameraTreeNode).disabled = true;
    setTimeout(() => {
      this.expandParents(targetCam!.parent);
      this.syncUp(targetCam!.parent);
      this.updateDisableState();
    });
    this.cdr.detectChanges();

  }
  expandParents(node?: CameraTreeNode | null) {
    let current = node;
    while (current) {
      current.expanded = true;
      current = current.parent;
    }
  }
  ngAfterViewInit() {
    this.subscription.push(this.ser.subscribe('statusDashboard', (d: any) => {
      if (d) {
        this.dashboardLength = d.length;
        this.updateDisableState();
      }
    }))
    this.subscription.push(this.ser.subscribe("stopTimer", (msg: any) => {
      // this.collapsed = msg
    }))
    this.subscription.push(this.ser.subscribe('playersStatus', (d: any) => {
      if (d == '') return;
      this.cameraOnboard = d;
      if (d.videoID) {
        const cameraId = this.getCameraIdFromVideoID(d.videoID) || '';
        const isSelected = this.selectedCameraIds.has(d.videoID.split('_')[1]);
        if (isSelected) {
          this.selectedCameraIds.delete(cameraId);
          this.uncheckCameraById(cameraId, '');
        }
      }
    }));
    this.subscription.push(this.ser.subscribe('resizeToTreeView', (d: any) => {
      if (d.resize) {
        d.list.forEach((e: any) => {
          const cameraId = this.getCameraIdFromVideoID(e.videoID) || '';
          this.selectedCameraIds.add(cameraId);
          setTimeout(() => {
            this.checkCameraById(cameraId);
          }, 300);
        })

      }
    }))
    this.subscription.push(this.ser.subscribe('CacheCamera', (d: any) => {
      if (!d) return;
      if (d.videoID) {
        const cameraId = this.getCameraIdFromVideoID(d.videoID) || '';
        this.selectedCameraIds.add(cameraId);
        setTimeout(() => {
          this.checkCameraById(cameraId);
        }, 500);
      }
    }))

    this.subscription.push(this.ser.subscribe('changePage', (d: any) => {
      this.selectedCameraIds.clear();
      this.filteredTree = [];
      this.getAllCamera(true);

    }))

    this.subscription.push(this.ser.subscribe('fullDashboard', (d: any) => {

    }))
    this.subscription.push(this.ser.subscribe('getLayoutCamera', (d: any) => {
      this.arrListCam = [];
      d = d.filter((item: any) => item.text !== '---Tất cả---')
      this.arrListCam = [...d];

    }));

    this.subscription.push(this.ser.subscribe('NotHLS', (d: any) => {
      if (d) {
        this.selectedCameraIds.delete(d._id);
        setTimeout(() => {
          this.uncheckCameraById(d._id, '');
        }, 100);
      }
    }))
    this.subscription.push(this.ser.subscribe<CameraRejectMessage>(MSG.REJECT_CAM, payload => {
      this.handleRejectedCamera(payload);
    }));
    this.subscription.push(this.ser.subscribe('dropCameraSelected', (d: any) => {
      if (d) {
        this.selectedCameraIds.add(d._id);
        setTimeout(() => {
          this.checkCameraById(d._id);
        }, 100);
      }
    }))
    this.subscription.push(this.ser.subscribe('getPresetLayout', (d: any) => {
      if (!d) return;
      this.selectedCameraIds.forEach(id => {
        this.uncheckCameraById(id, '');
      });
      this.selectedCameraIds.clear();
    }))
    this.subscription.push(this.ser.subscribe('getCameraPreset', (d: any) => {
      if (!d) return;
      const cameraId = this.getCameraIdFromVideoID(d.videoID) || '';
      if (!cameraId) return;
      if (!this.selectedCameraIds.has(cameraId)) {
        this.selectedCameraIds.add(cameraId);
        setTimeout(() => {
          this.checkCameraById(cameraId);
        }, 100);
      }
    }))
    this.subscription.push(this.ser.subscribe("navExpandToTreeView", (d: any) => {
      if (!d.expand) return;
      d.list.forEach((e: any) => {
        const cameraId = this.getCameraIdFromVideoID(e.videoID) || '';
        this.selectedCameraIds.add(cameraId);
        setTimeout(() => {
          this.checkCameraById(cameraId);
        }, 300);
      })
    }));
    this.cameraStatus.socketEventWithNoFilter.subscribe((x: any) => {
      setTimeout(() => {
        const tam = JSON.stringify(x.data);
        const streamT = JSON.parse(tam);
        if (tam) {
          this.filteredTree.forEach(c => {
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
    if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }
  onDragStart(event: any, cam: any) {
    const item = {
      id: cam.id,
      name: cam.name,
      level: cam.level,
      status: cam.status,
      running_status: cam.running_status
    };
    event.dataTransfer?.setData('application/json', JSON.stringify(item));
    event.dataTransfer.effectAllowed = 'copyMove';
  }
  onDragEnd(event: DragEvent, cam: any) {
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
