export interface IAdministrationUnit {
  order: number;
  version: number;
  approved: true;
  deleted: false;
  coordinates: [number[]];
  status: number;
  isView: number;
  id: string;
  name: string;
  slug: string;
  type: string;
  nameWithType: string;
  code: string;
  createdDateV1: number;
  modifiedDateV1: number;
  pathWithType: string;
  path: string;
  modifiedBy: string;
  createdDateV2: number;
  createdAt: number;
  modifiedDateV2: number;
}

export interface IAdministrationUnitChild {
  id: string;
  type: string;
  pathWithType: string;
  parentId: string;
  children?: IAdministrationUnitChild[];
}

export interface IAdministrationUnitTree {
  administrationUnitTreeId: string;
  pathWithType: string;
  type: string;
  children: IAdministrationUnitChild[];
}

export interface IAdministrationUnitFormData {
  orderSort: number;
  parentUnit: string;
  unitName: string;
  unitLevel: string;
  coordinates: number[][];
  active: boolean;
  showDataAtManageScreen: boolean;
}
