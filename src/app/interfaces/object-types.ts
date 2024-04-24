import { IPartnerData } from './partner';

export interface IObjectTypesMinimalData {
  objectId: string;
  name: string;
  warning: number;
  type: number;
}

export interface IObjectTypesData extends IObjectTypesMinimalData {
  active: boolean;
  notify: boolean;
  acknowledge: boolean;
  color: string;
  threshold: number;
  cameraGroups: string[];
  partners: IPartnerData[];
  version: number;
  deleted: number;
  description: string;
  createdBy: string;
  createdDate: number;
  modifiedDate: number;
  modifiedBy: string;
}
