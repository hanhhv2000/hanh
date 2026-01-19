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