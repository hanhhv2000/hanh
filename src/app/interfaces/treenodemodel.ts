export interface ITreeNodeModel {
  id: string;
  label: string;
  nodeType: string;
  camera?: any;
  children?: ITreeNodeModel[];
  expanded?: boolean;
}
