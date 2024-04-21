export interface INationalityMinimalData {
  nationalityId: string;
  name: string;
  description: string;
}

export interface INationalityData extends INationalityMinimalData {
  deleted: number;
  createdBy: string;
  createdDate: number;
  modifiedDate: number;
}
