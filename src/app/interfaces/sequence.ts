export interface SequencePreset {
  title: string;
  data: string[];     
  time: number;
  btn_title: string;
  shape: string;
  shapeTitle: string;
}
export interface PresetItem {
  id: string;
  name: string;
  time: number;
  note?: string;
  data: {
    presetList: string[],
    _id: string
  };
}