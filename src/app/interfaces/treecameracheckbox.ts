import { ClrSelectedState } from "@clr/angular";

export interface File {
  name: string;
  isFolder: boolean;
  disabled?: boolean;
  expanded?: boolean;
  selected?: ClrSelectedState;
  files?: File[];
  data?: any;
  level: 1 | 2 | 3;
  uid?:any
}
export enum TreeSelected {
  Unchecked = 0,
  Checked = 1,
  Indeterminate = 2
}
export interface CameraTreeNode {
  id?: string;
  name: string;
  level: number;
  checked: boolean;
  disabled?: boolean;
  expanded?: boolean,
  items?: CameraTreeNode[];
  parent?: CameraTreeNode;
  running_status?: string;
  status?: 'success' | 'info' | 'danger' | 'neutral';
  isSolid?: boolean;
  rejected?: boolean;
}
export interface CameraSelectMessage {
  cam: CameraTreeNode;
  source: 'CAM' | 'PARENT' | 'REFILL';
}
export interface CameraRejectMessage {
  cam: CameraTreeNode;
  source: 'CAM' | 'PARENT' | 'REFILL';
  reason?: 'HLS_FAIL' | 'TIMEOUT';
}
export const MSG = {
  SELECT_CAM: 'SELECT_CAM',
  REJECT_CAM: 'REJECT_CAM',
  REMOVE_CAM: 'REMOVE_CAM'
} as const;
