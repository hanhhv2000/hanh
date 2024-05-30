import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { ICreateFaceProfileData, IFaceProfileData } from 'app/interfaces/face-profile';
import { ApiService } from 'src/app/services/api.service';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';


@Component({
  selector: 'app-edit-face-profile-detail',
  templateUrl: './edit-face-profile-detail.component.html',
  styleUrls: ['./edit-face-profile-detail.component.css'],
})
export class EditFaceProfileDetailComponent implements OnInit {
  
  @Output() changedItem = new EventEmitter<boolean>();

  profileData: IFaceProfileData
  isOpenModal: boolean;

  constructor(private api: ApiService,  @Inject(CLR_DIALOG_DATA) public data,private _clrDialogService: ClrDialogRef<EditFaceProfileDetailComponent>) {

    this.isOpenModal = true;
    this.profileData = data.content.profileData;
  }

  ngOnInit(): void {
    console.log('edit ngOnInit');
    // this.isOpenModal = false;
  }

  handleSubmit(data: ICreateFaceProfileData) {
    console.log('dataUpdate: ',data);
    (async () => {
      try {
        const res = await this.api.updateFace({
          id: this.profileData.id,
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


        
      } catch (error) {
        console.log(error);
      } finally {
        this.isOpenModal = false;
        this._clrDialogService.close({ data: true });

      }
    })();


  }
}
