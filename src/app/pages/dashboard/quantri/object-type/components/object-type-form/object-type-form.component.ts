import { Component, Inject, OnInit } from '@angular/core';
import { ShareDataService } from 'app/pages/share-data.service';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ISelectionOptions } from 'app/interfaces/selection-options';
import { IPartnerData } from 'app/interfaces/partner';
import { FormControl, FormGroup, Validators } from '@angular/forms';

export interface IObjectTypeFormValues {
  objectName: string;
  cameraGroup: string[];
  aiEngine: IPartnerData[];
  description?: string;
  type?: string;
}

@Component({
  selector: 'app-object-type-form',
  templateUrl: './object-type-form.component.html',
  styleUrls: ['./object-type-form.component.css'],
})
export class ObjectTypeFormComponent implements OnInit {
  dialogContent: any;
  modal = true;
  title: string;
  objectTypeFormInitValues: IObjectTypeFormValues = {
    objectName: '',
    cameraGroup: [],
    aiEngine: [],
    description: '',
    type: '2',
  };
  objectTypeForm: FormGroup;
  public readonly multiSelectSettings: IDropdownSettings = {
    singleSelection: false,
    idField: 'value',
    textField: 'label',
    selectAllText: 'Chọn tất cả',
    unSelectAllText: 'Bỏ chọn tất cả',
    noDataAvailablePlaceholderText: 'Không có dữ liệu',
    noFilteredDataAvailablePlaceholderText: 'Không có dữ liệu',
    searchPlaceholderText: 'Tìm',
    allowSearchFilter: true,
  };
  public readonly cameraGroupSelectData: ISelectionOptions[] = [
    {
      label: 'ewqe',
      value: '6614c365922c3e20fc9b0c50',
    },
  ];
  public readonly aiEngineSelectData: ISelectionOptions[] = [
    {
      label: 'icv23',
      value: 'icv23',
    },
  ];

  constructor(
    @Inject(CLR_DIALOG_DATA) public data,
    private ser: ShareDataService,
    public dialogRef: ClrDialogRef<ObjectTypeFormComponent>,
  ) {
    this.dialogContent = data.content;
    this.objectTypeForm = new FormGroup({
      objectName: new FormControl(this.objectTypeFormInitValues.objectName, [
        Validators.required,
      ]),
      cameraGroup: new FormControl(this.objectTypeFormInitValues.cameraGroup, [
        Validators.required,
        Validators.min(1),
      ]),
      aiEngine: new FormControl(this.objectTypeFormInitValues.aiEngine, [
        Validators.required,
        Validators.min(1),
      ]),
      description: new FormControl(this.objectTypeFormInitValues.description),
      type: new FormControl(this.objectTypeFormInitValues.type),
    });
  }

  ngOnInit(): void {
    this.title = this.dialogContent.title;
    if (this.dialogContent.data) {
      const data = this.dialogContent.data;
      console.log(data);
      this.objectTypeForm.patchValue({
        objectName: data.objectName,
        cameraGroup: this.cameraGroupSelectData.filter((item) =>
          data.cameraGroup.includes(item.value),
        ),
        aiEngine: this.aiEngineSelectData.filter((item) =>
          data.aiEngine.find(
            (aiEngineItem: IPartnerData) =>
              aiEngineItem.partnerCode === item.value,
          ),
        ),
        description: data.description,
        type: data.type,
      });
    }
  }

  // INFO: modal handler
  handleModalOpenChange(e) {
    this.modal = e;
  }

  handleSubmitForm() {
    console.log(this.objectTypeForm.value);
  }
}
