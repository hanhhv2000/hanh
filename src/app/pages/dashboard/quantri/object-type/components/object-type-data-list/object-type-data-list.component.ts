import { Component, OnInit, ViewChild } from '@angular/core';
import { IObjectTypesData } from 'app/interfaces/object-types';
import { IPartnerData } from 'app/interfaces/partner';
import { convertNumberDateToString } from 'app/helpers';
import { ShareDataService } from 'app/pages/share-data.service';
import { AuthService } from 'app/services/auth.service';
import { ClrDialogService } from 'clr-dialog';
import { ObjectTypeConfirmRemoveComponent } from 'app/pages/dashboard/quantri/object-type/components/object-type-confirm-remove/object-type-confirm-remove.component';
import {
  IObjectTypeFormValues,
  ObjectTypeFormComponent,
} from 'app/pages/dashboard/quantri/object-type/components/object-type-form/object-type-form.component';

@Component({
  selector: 'app-object-type-data-list',
  templateUrl: './object-type-data-list.component.html',
  styleUrls: ['./object-type-data-list.component.css'],
})
export class ObjectTypeDataListComponent implements OnInit {
  @ViewChild(ObjectTypeConfirmRemoveComponent)
  modalRemoveConfirm: ObjectTypeConfirmRemoveComponent;
  @ViewChild(ObjectTypeFormComponent) objectTypeForm: ObjectTypeFormComponent;
  objectTypeDataList: IObjectTypesData[];
  userRole: any = [];
  dialogResult: string;

  constructor(
    private ser: ShareDataService,
    private auth: AuthService,
    private _clrDialogService: ClrDialogService,
  ) {
    this.objectTypeDataList = [
      {
        type: 0,
        active: true,
        notify: true,
        acknowledge: true,
        color: 'fafafa',
        threshold: 0,
        cameraGroups: ['6614c365922c3e20fc9b0c50'],
        partners: [
          {
            partnerCode: 'icv23',
            code: 'ic',
            idWatchList: null,
          },
        ],
        version: 1,
        deleted: 0,
        warning: 1,
        objectId: '661ca4b4a9c79beb42ba098c',
        name: 'Test Other Object Type',
        description: 'no description',
        createdBy: 'admin',
        createdDate: 1713153204633,
        modifiedDate: 1713153204633,
        modifiedBy: '',
      },
      {
        type: 2,
        active: true,
        notify: true,
        acknowledge: true,
        color: 'fafafa',
        threshold: 0,
        cameraGroups: ['5ed06901f3479b34e2f2db72'],
        partners: [
          {
            partnerCode: 'NTech-Demo184',
            code: 'ntech',
            idWatchList: 10,
          },
        ],
        version: 1,
        deleted: 0,
        warning: 1,
        objectId: '5f4484b781ce7f466e9c0013',
        name: 'Bảo vệ tòa nhà HTK',
        description: '',
        createdBy: 'admin',
        createdDate: 1598325943951,
        modifiedDate: 1598325943951,
        modifiedBy: '',
      },
      {
        objectId: '5ed9cdd259bdbf109e5e1b26',
        type: 1,
        active: true,
        notify: true,
        acknowledge: true,
        color: 'fafafa',
        threshold: 0,
        cameraGroups: ['5ed06901f3479b34e2f2db72'],
        partners: [
          {
            partnerCode: 'NTech-Demo184',
            code: 'ntech',
            idWatchList: null,
          },
        ],
        version: 1,
        deleted: 0,
        warning: 1,
        name: 'Đối tượng đang truy nã',
        description: '',
        createdBy: 'admin',
        createdDate: 1591332306365,
        modifiedDate: 1591332306365,
        modifiedBy: '',
      },
    ];
  }

  ngOnInit(): void {
    this.ser.transferData('Admin', true);
    this.userRole = this.auth.userRoles;
  }

  handleMappingPartnerString(partner: IPartnerData[]) {
    let value = '';
    if (partner.length) {
      value = partner.map((item) => item.partnerCode).join(', ');
    }

    return value;
  }

  handleFormatCreatedDate(date: number) {
    return convertNumberDateToString(date);
  }

  handleGenerateTypeName(type: number) {
    const typesList = ['Khác', 'Danh sách đen', 'VIP'];
    return typesList[type];
  }

  handleCreateNewObjectType() {
    if (this.checkRole('org_create')) {
      const dialogParams = {
        title: 'Thêm mới loại đối tượng',
      };
      this.openDialog(ObjectTypeFormComponent, dialogParams);
    } else {
      this.ser.showWarn('Chưa có quyền thêm đối tượng!');
    }
  }

  handleUpdateObjectType(objectType: IObjectTypesData) {
    if (this.checkRole('org_create')) {
      const data: IObjectTypeFormValues = {
        objectName: objectType.name,
        type: objectType.type.toString(),
        description: objectType.description,
        aiEngine: objectType.partners,
        cameraGroup: objectType.cameraGroups,
      };
      const dialogParams = {
        title: 'Sửa loại đối tượng',
        data,
      };
      this.openDialog(ObjectTypeFormComponent, dialogParams);
    } else {
      this.ser.showWarn('Chưa có quyền thêm đối tượng!');
    }
  }

  handleRemoveObjectType(objectId: string) {
    if (this.checkRole('org_create')) {
      const dialogParams = {
        objectId,
      };
      this.openDialog(ObjectTypeConfirmRemoveComponent, dialogParams);
    } else {
      this.ser.showWarn('Chưa có quyền xóa!');
    }
  }

  checkRole(q: string) {
    return this.userRole.find((x) => x.permissionId === q);
  }

  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe((result) => {
      this.dialogResult = result.data;
    });
  }
}
