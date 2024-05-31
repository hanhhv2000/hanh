import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { ICreateFaceProfileData } from 'app/interfaces/face-profile';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';

@Component({
  selector: 'app-add-new-profile-btn',
  templateUrl: './add-new-profile-btn.component.html',
  styleUrls: [],
})
export class AddNewProfileBtnComponent implements OnInit {
  isOpenModal: boolean;
  profileData: ICreateFaceProfileData = {
    fullName: '',
    partnerCode: null,
    birth: '',
    gender: 'Nam',
    idCardNo: '',
    idIssueDate: '',
    idIssuePlace: '',
    nationality: null,
    objectTypes: null,
    job: '',
    provinceId: '',
    districtId: '',
    communeId: '',
    address: '',
    identificationSign: '',
    description: '',
    linkImage: '',
    originalImage: ''
  };
  @Output() addItemSuccess = new EventEmitter<boolean>();


  constructor(private api: ApiService,  @Inject(CLR_DIALOG_DATA) public data,private _clrDialogService: ClrDialogRef<AddNewProfileBtnComponent>) {
    this.isOpenModal = true;

  }

  ngOnInit(): void {
    console.log('add ngOnInit this.profileData ',this.profileData);

  }

  async handleSubmit(data: ICreateFaceProfileData) {
    console.log('dataAdd ', data);
    const res = await this.api.addFace({
      id: 0,
      districtId: "1",
      provinceId: "1",
      communeId: "1",
      provinceName: "1",
      districtName: "1",
      communeName: "1",
      address: data.address ?? '',
      fullName: data.fullName ?? '',
      idCardNo: Number(data.idCardNo ?? '0'),
      idIssueDate: data.idIssueDate ?? '',
      idIssuePlace: data.idIssuePlace ?? '',
      description: data.description ?? '',
      identificationSign: data.identificationSign ?? '',
      job: data.job ?? '',
      gender: data.gender == 'Nam' ? 1 : 0,
      linkImage: data.linkImage,
      originalImage: data.originalImage,
      birth: data.birth ?? '',
      objectTypes: JSON.stringify(data.objectTypes),
      partnerCode: JSON.stringify(data.partnerCode)
    })
    if (res.code === 1) {
      this.isOpenModal = false;
      this._clrDialogService.close({ data: true });
    }
  }
}
