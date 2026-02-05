import { ClrSelectedState } from "@clr/angular";

// type SelectedState = 'ClrSelectedState.SELECTED' | 'ClrSelectedState.UNSELECTED' | 'ClrSelectedState.INDETERMINATE';
export interface TreeCheckboxNode {
  name: string;
  selected?: ClrSelectedState;
  expanded?: boolean; 
  items?: TreeCheckboxNode[];
  id: string;
  nodeType: string;
  camera?: any;
   disabled?: boolean;
}
