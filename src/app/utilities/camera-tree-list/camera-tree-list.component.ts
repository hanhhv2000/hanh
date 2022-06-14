import { Component, OnInit } from '@angular/core';

import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-camera-tree-list',
  templateUrl: './camera-tree-list.component.html',
  styleUrls: ['./camera-tree-list.component.css']
})
export class CameraTreeListComponent implements OnInit {
  cameraGroups: any = [];

  constructor(
    private api: ApiService,
  ) { }

  async ngOnInit() {
    const result = await this.api.getAllCameras(false);

    console.log(result);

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
    }
  }

  onDrag(event: any, camera: any) {
    event.dataTransfer.setData('item', JSON.stringify(camera));
    console.log(event, camera);
  }

}
