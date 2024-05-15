import { Injectable } from '@angular/core';
import { AppConfigService } from './app-config.service';
import axios from 'axios';
import { get } from 'lodash';

import {
  faceProfileDataList,
  nationalityData,
  objectTypesMockData,
} from 'app/services/mock-data';
import { IFaceProfileData } from 'app/interfaces/face-profile';
import {
  IObjectTypesData,
  IObjectTypesMinimalData,
} from 'app/interfaces/object-types';
import { IPartnerData } from 'app/interfaces/partner';
import { INationalityData } from 'app/interfaces/nationality';
import {
  IAdministrationUnit,
  IAdministrationUnitChild,
  IAdministrationUnitTree,
} from 'app/interfaces/administrationUnit';
import {
  administrationUnit,
  administrationUnitTree,
} from 'app/services/mock-data/admin/administrationUnit';

const DEFAULT_REQUEST_TIMEOUT = 40000; // 20 seconds

@Injectable({
  providedIn: 'root',
})
export class AdminApiService {
  private axiosCaller: any;
  private objectTypeUrls = {
    objectTypeAll: '/object-type/all',
    nationalityAll: '/nationality/all',
    faceProfileList: '/dossier/search',
    administrationUnit: '/administratorunits',
  };

  constructor(private appConfig: AppConfigService) {
    this.axiosCaller = axios.create({
      baseURL: this.appConfig.adminApiEndPoint,
      headers: {
        'content-type': 'application/json; charset=utf-8',
      },
      timeout: DEFAULT_REQUEST_TIMEOUT,
    });
  }

  // ---------------------------------------- OBJECT TYPE APIS ----------------------------------------
  public generateObjectTypeData(data): IObjectTypesData {
    return {
      type: get(data, 'type', null),
      active: get(data, 'active', false),
      notify: get(data, 'notify', false),
      acknowledge: get(data, 'acknowledge', false),
      color: get(data, 'color', null),
      threshold: get(data, 'threshold', 0),
      cameraGroups: get(data, 'camera_groups', []),
      partners: get(data, 'partners', []).length
        ? data.partners.map(
            (partner) =>
              ({
                partnerCode: get(partner, 'partner_code', null),
                code: get(partner, 'code', null),
                idWatchList: get(partner, 'id_watch_list', null),
              }) as IPartnerData,
          )
        : [],
      version: get(data, 'version', 0),
      deleted: get(data, 'deleted', 0),
      warning: get(data, 'warning', 0),
      objectId: get(data, '_id', null),
      name: get(data, 'name', null),
      description: get(data, 'description', null),
      createdBy: get(data, 'created_by', null),
      createdDate: get(data, 'created_date', null),
      modifiedDate: get(data, 'modified_date', null),
      modifiedBy: get(data, 'modified_by', null),
    };
  }

  public async getAllObjectType(): Promise<IObjectTypesData[]> {
    const data: IObjectTypesData[] = [];
    for (const item of objectTypesMockData) {
      data.push(this.generateObjectTypeData(item));
    }
    return data;
  }

  // ---------------------------------------- NATIONALITY APIS ----------------------------------------
  public generateNationalityData(data): INationalityData {
    return {
      nationalityId: get(data, '_id', null),
      deleted: get(data, 'deleted', null),
      name: get(data, 'name', null),
      description: get(data, 'description', null),
      createdBy: get(data, 'created_by', null),
      createdDate: get(data, 'created_date', null),
      modifiedDate: get(data, 'modified_date', null),
    };
  }

  public async getAllNationality(): Promise<INationalityData[]> {
    const data: INationalityData[] = [];
    for (const item of nationalityData) {
      data.push(this.generateNationalityData(item));
    }
    return data;
  }

  // ---------------------------------------- FACE PROFILE DATA APIS ----------------------------------------
  public generateFaceProfileObject(data: any, index: number): IFaceProfileData {
    return {
      numericalOrder: index + 1,
      faceProfileId: get(data, 'faceProfileId', null),
      idCardNo: get(data, 'idcard_no', null),
      objectTypes: get(data, 'object_type', []).length
        ? data.object_type.map(
            (item) =>
              ({
                objectId: get(item, '_id', null),
                name: get(item, 'name', null),
                warning: get(item, 'warning', null),
                type: get(item, 'type', null),
              }) as IObjectTypesMinimalData,
          )
        : [],
      crime: get(data, 'crime', null),
      description: get(data, 'description', null),
      cameras: get(data, 'cameras', null),
      tracking: get(data, 'tracking', null),
      version: get(data, 'version', null),
      deleted: get(data, 'deleted', null),
      createdBy: get(data, 'created_by', null),
      modifiedBy: get(data, 'modified_by', null),
      code: get(data, 'code', null),
      partnerCode: get(data, 'partner_code', null),
      fullName: get(data, 'full_name', null),
      birth: get(data, 'birth', null),
      gender: get(data, 'gender', null),
      job: get(data, 'job', null),
      address: get(data, 'address', null),
      identificationSign: get(data, 'identificationSign', null),
      provinceId: get(data, 'province_id', null),
      districtId: get(data, 'district_id', null),
      communeId: get(data, 'commune_id', null),
      idIssueDate: get(data, 'id_issue_date', null),
      idIssuePlace: get(data, 'id_issue_place', null),
      nationality: {
        nationalityId: get(data, 'nationality._id', null),
        name: get(data, 'nationality.name', null),
        description: get(data, 'nationality.description', null),
      },
      provinceName: get(data, 'province_name', null),
      districtName: get(data, 'district_name', null),
      communeName: get(data, 'commune_name', null),
      createdDate: get(data, 'created_date', null),
      modifiedDate: get(data, 'modified_date', null),
      originalImage: get(data, 'original_image', null),
    };
  }

  public async getAllFaceProfileData(): Promise<IFaceProfileData[]> {
    const data: IFaceProfileData[] = [];
    for (const [index, item] of faceProfileDataList.entries()) {
      data.push(this.generateFaceProfileObject(item, index));
    }
    return data;
  }

  // ---------------------------------------- ADMINISTRATION UNIT APIS ----------------------------------------
  public generateAdministrationData(data): IAdministrationUnit {
    return {
      order: get(data, 'order', null),
      version: get(data, 'version', null),
      approved: get(data, 'approved', null),
      deleted: get(data, 'deleted', null),
      coordinates: get(data, 'coordinates', null),
      status: get(data, 'status', null),
      isView: get(data, 'is_view', null),
      id: get(data, '_id', null),
      name: get(data, 'name', null),
      slug: get(data, 'slug', null),
      type: get(data, 'type', null),
      nameWithType: get(data, 'name_with_type', null),
      code: get(data, 'code', null),
      createdDateV1: get(data, 'created_date', null),
      modifiedDateV1: get(data, 'modified_date', null),
      pathWithType: get(data, 'path_with_type', null),
      path: get(data, 'path', null),
      modifiedBy: get(data, 'modifiedby', null),
      createdDateV2: get(data, 'createddate', null),
      createdAt: get(data, 'createdAt', null),
      modifiedDateV2: get(data, 'modifieddate', null),
    };
  }

  public generateAdministrationUnitChildData(data): IAdministrationUnitChild {
    const administrationUnitChildObject: IAdministrationUnitChild = {
      id: get(data, '_id', null),
      type: get(data, 'type', null),
      pathWithType: get(data, 'path_with_type', null),
      parentId: get(data, 'parent_id', null),
    };

    if (data?.children?.length) {
      administrationUnitChildObject.children = data.children.map((item) => ({
        id: get(item, '_id', null),
        type: get(item, 'type', null),
        pathWithType: get(item, 'path_with_type', null),
        parentId: get(item, 'parent_id', null),
      }));
    }

    return administrationUnitChildObject;
  }

  public generateAdministrationUnitTreeData(data): IAdministrationUnitTree {
    return {
      administrationUnitTreeId: get(data, '_id', null),
      type: get(data, 'type', null),
      pathWithType: get(data, 'path_with_type', null),
      children: get(data, 'children', []).length
        ? data.children.map((item) =>
            this.generateAdministrationUnitChildData(item),
          )
        : [],
    };
  }

  public async getAdministrationUnitData(): Promise<IAdministrationUnit[]> {
    const data: IAdministrationUnit[] = [];
    for (const item of administrationUnit) {
      data.push(this.generateAdministrationData(item));
    }
    return data;
  }

  public async getAdministrationUnitTree(
    keyword: string,
  ): Promise<IAdministrationUnitTree> {
    const treeResponse = administrationUnitTree.find(
      (item) => item.path_with_type === keyword,
    );
    return treeResponse
      ? this.generateAdministrationUnitTreeData(treeResponse)
      : null;
  }
}
