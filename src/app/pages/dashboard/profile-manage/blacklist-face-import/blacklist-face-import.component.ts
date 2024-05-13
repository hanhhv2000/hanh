import { Component, OnInit } from '@angular/core';
import { IDropdownSettings } from 'ng-multiselect-dropdown';

import { uniqueId } from 'lodash';
import { ISelectionOptions } from 'app/interfaces/selection-options';

@Component({
  selector: 'app-blacklist-face-import',
  templateUrl: './blacklist-face-import.component.html',
  styleUrls: ['./blacklist-face-import.component.css'],
})
export class BlacklistFaceImportComponent implements OnInit {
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
