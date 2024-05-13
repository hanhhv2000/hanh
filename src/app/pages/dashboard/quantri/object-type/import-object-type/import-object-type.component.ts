import { Component, OnInit } from '@angular/core';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ISelectionOptions } from 'app/interfaces/selection-options';
import { uniqueId } from 'lodash';

@Component({
  selector: 'app-import-object-type',
  templateUrl: './import-object-type.component.html',
  styleUrls: ['./import-object-type.component.css'],
})
export class ImportObjectTypeComponent implements OnInit {
  public readonly singleSelectSettings: IDropdownSettings = {
    singleSelection: true,
    idField: 'value',
    textField: 'label',
    noDataAvailablePlaceholderText: 'Không có dữ liệu',
    allowSearchFilter: true,
  };
  public readonly administrationUnit: ISelectionOptions[] = [
    {
      value: uniqueId(),
      label: 'Phường 1',
    },
    {
      value: uniqueId(),
      label: 'Phường 2',
    },
    {
      value: uniqueId(),
      label: 'Phường 3',
    },
    {
      value: uniqueId(),
      label: 'Phường 4',
    },
  ];
  importProfileActive: boolean;
  documentTemplateActive: boolean;
  imageUploadActive: boolean;
  validDataTabActive: boolean;
  invalidDataTabActive: boolean;

  constructor() {}

  ngOnInit(): void {}
}
