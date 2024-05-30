import { IObjectTypesMinimalData } from 'app/interfaces/object-types';
import { INationalityMinimalData } from 'app/interfaces/nationality';
import { ISelectionOptions } from 'app/interfaces/selection-options';

export interface IFaceProfileData {
  id?: number;
  numericalOrder?: number;
  faceProfileId?: string;
  idCardNo?: string;
  objectTypes?: IObjectTypesMinimalData[];
  crime?: string;
  description?: string;
  cameras?: string;
  tracking?: number;
  version?: number;
  deleted?: number;
  createdBy?: string;
  modifiedBy?: string;
  code?: string;
  partnerCode: string;
  fullName: string;
  birth?: string;
  gender?: string;
  job?: string;
  address?: string;
  identificationSign?: string;
  provinceId?: string;
  communeId?: string;
  districtId?: string;
  idIssueDate?: string;
  idIssuePlace?: string;
  nationality?: INationalityMinimalData;
  provinceName?: string;
  districtName?: string;
  communeName?: string;
  createdDate?: string;
  modifiedDate?: string;
  linkImage?: string;
  originalImage?: string;
}

export type ICreateFaceProfileData = Omit<
  IFaceProfileData,
  | 'createdBy'
  | 'createdDate'
  | 'modifiedDate'
  | 'modifiedBy'
  | 'nationality'
  | 'objectTypes'
  | 'districtName'
  | 'provinceName'
  | 'communeName'
  | 'partnerCode'
> & {
  partnerCode: ISelectionOptions[];
  nationality?: ISelectionOptions[] | null;
  objectTypes?: ISelectionOptions[];
};
