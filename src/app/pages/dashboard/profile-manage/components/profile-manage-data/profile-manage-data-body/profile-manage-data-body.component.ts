import { Component, OnInit } from '@angular/core';
import { AdminApiService } from 'app/services/admin-api.service';
import { IFaceProfileData } from 'app/interfaces/face-profile';
import { ClrDatagridComparatorInterface } from '@clr/angular';
import { IObjectTypesMinimalData } from 'app/interfaces/object-types';

class ObjectTypeComparator
  implements ClrDatagridComparatorInterface<IFaceProfileData>
{
  compare(a: IFaceProfileData, b: IFaceProfileData): number {
    if (!a.objectTypes.length && !b.objectTypes.length) {
      return 0;
    }
    if (a.objectTypes.length && b.objectTypes.length) {
      return a.objectTypes[0].name > b.objectTypes[0].name ? 1 : -1;
    }
  }
}

@Component({
  selector: 'app-profile-manage-data-body',
  templateUrl: './profile-manage-data-body.component.html',
  styleUrls: ['./profile-manage-data-body.component.css'],
})
export class ProfileManageDataBodyComponent implements OnInit {
  public objectTypeComparator = new ObjectTypeComparator();
  isLoading: boolean;
  faceProfileList: IFaceProfileData[];

  constructor(private adminApiService: AdminApiService) {
    this.faceProfileList = [];
    this.isLoading = true;
  }

  ngOnInit(): void {
    (async () => {
      try {
        const getFaceProfileResponse =
          await this.adminApiService.getAllFaceProfileData();
        if (getFaceProfileResponse.length) {
          this.faceProfileList = [...getFaceProfileResponse];
        }
      } catch (error) {
        console.log(error);
      } finally {
        this.isLoading = false;
      }
    })();
  }

  handleMappingObjectTypesString(objectTypes: IObjectTypesMinimalData[]) {
    let value = '';
    if (objectTypes.length) {
      value = objectTypes.map((item) => item.name).join(', ');
    }

    return value;
  }
}
