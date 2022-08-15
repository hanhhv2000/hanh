import { Component, Input, OnInit } from '@angular/core';
import { ShareDataService } from 'src/app/pages/share-data.service';

import { ApiService } from 'src/app/services/api.service';

enum ColorClass {
  on = 'on',
  off = 'off',
  retrying = 'retrying',
  down = 'down',
}

enum HlsColorClass {
  on = 'on is-solid',
  off = '',
  retrying = 'retrying is-solid',
  down = 'down is-solid',
}

@Component({
  selector: 'app-camera-tree-list',
  templateUrl: './camera-tree-list.component.html',
  styleUrls: ['./camera-tree-list.component.css']
})
export class CameraTreeListComponent implements OnInit {
  @Input() height: number;

  cameraGroups: any = [];
  recordColorClass: string;
  wsColorClass: string;
  cameraModalVisible = false;

  constructor(
    private api: ApiService, private ser: ShareDataService
  ) { }

  async ngOnInit() {
    const result = await this.api.getAllCameras(false);

    if (result.code === 1) {
      const cameras = result.data;
      //  console.log(cameras)
      const organizationIds = [...new Set(cameras.map((c: any) => c.organizationIds).flat())];
      // console.log(organizationIds)
      organizationIds.forEach((orgId: string) => {
        const camerasInOrg = cameras.filter((c: any) => c.organizationIds.includes(orgId));

        this.cameraGroups.push({
          orgId,
          cameras: camerasInOrg,
          expanded: false,
        });

      });
      //  console.log(this.cameraGroups);
    }

    this.recordColorClass = ColorClass.off;
    this.wsColorClass = ColorClass.retrying;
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

  getRecordingAndWsColorClass(camera: any, type: string) {
    const service = type === 'recording' ? camera.output.file : camera.output.ws;
    switch (service?.status) {
      case 1: return ColorClass.on;
      case 2: return ColorClass.off;
      case 3: return ColorClass.retrying;
      case 4: return ColorClass.down;
      default: return ColorClass.off;
    }
  }

  showCameraModal(camera: any) {
    this.cameraModalVisible = true;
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

  private isElementHasClass(element: any, className: string) {
    if (element) {
      return element.classList.contains(className);
    } else {
      return false;
    }
  }
  ondblClick(camera: any) {
    //console.log(event)
    this.ser.transferData('sendCamDoubleClick', JSON.stringify(camera));
  }

}
