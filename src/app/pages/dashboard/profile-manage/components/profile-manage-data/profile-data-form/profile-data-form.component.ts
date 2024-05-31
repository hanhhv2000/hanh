import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { AdminApiService } from 'app/services/admin-api.service';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ICreateFaceProfileData, IFaceProfileData } from 'app/interfaces/face-profile';
import { ToastrService } from 'ngx-toastr';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { uniqueId } from 'lodash';
import { ISelectionOptions } from 'app/interfaces/selection-options'; // @ts-ignore
import { get } from 'lodash';
import { IPartnerData } from 'app/interfaces/partner';
import { ApiService } from 'app/services/api.service';


interface IImageUploaded {
  id: string;
  base64: string;
  file: File;
}

@Component({
  selector: 'app-profile-data-form',
  templateUrl: './profile-data-form.component.html',
  styleUrls: ['./profile-data-form.component.css'],
})
export class ProfileDataFormComponent implements OnInit {
  @Input() profileData: IFaceProfileData;
  @Output() onOK: EventEmitter<ICreateFaceProfileData> = new EventEmitter();
  @Output() onCancel: EventEmitter<void> = new EventEmitter();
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
  public readonly singleSelectSettings: IDropdownSettings = {
    singleSelection: true,
    idField: 'value',
    textField: 'label',
    noDataAvailablePlaceholderText: 'Không có dữ liệu',
    noFilteredDataAvailablePlaceholderText: 'Không có dữ liệu',
    searchPlaceholderText: 'Tìm',
    allowSearchFilter: true,
  };
  objectTypeSelectionData: ISelectionOptions[];
  nationalitySelectionData: ISelectionOptions[];
  partnerCodeSelectionData: ISelectionOptions[] = [
    {
      value: 'ntech',
      label: 'ntech',
    },
    {
      value: 'it2',
      label: 'it2_face',
    },
    {
      value: 'icv23',
      label: 'IC',
    },
  ];
  // profileData: ICreateFaceProfileData = {
  //   fullName: '',
  //   partnerCode: [this.partnerCodeSelectionData[0]],
  //   birth: '',
  //   gender: 'Nam',
  //   idCardNo: '',
  //   idIssueDate: '',
  //   idIssuePlace: '',
  //   nationality: null,
  //   objectTypes: [],
  //   job: '',
  //   provinceId: '',
  //   districtId: '',
  //   communeId: '',
  //   address: '',
  //   identificationSign: '',
  //   description: '',
  // };
  profileDataForm: FormGroup;
  isShowImageCropper: boolean;
  isShowImportImageInput: boolean;

  imageUploadEvent: any = '';
  croppedImage: any = '';
  imageCroppedData: IImageUploaded[] = [];

  private readonly requiredFields = {
    fullName: 'Vui lòng nhập tên người dùng lên hệ thống !',
    partnerCode: 'Vui lòng nhập đối tác lên hệ thống !',
  };

  linkImage: '';
  originalImage: '';

  constructor(
    private adminApiService: AdminApiService,
    private toastr: ToastrService,
    private api: ApiService
  ) {
    this.objectTypeSelectionData = [];
    this.nationalitySelectionData = [];
    this.isShowImageCropper = false;
    this.isShowImportImageInput = false;
  }

  async ngOnInit() {
    await this.handleFetchObjectTypesSelection();
    await this.handleFetchNationalitySelection();

    console.log('form ngOnInit this.profileData',this.profileData);
    

    this.profileDataForm = new FormGroup({
      fullName: new FormControl(this.profileData.fullName, [
        Validators.required,
      ]),
      partnerCode: new FormControl(this.profileData.partnerCode != null ? JSON.parse(this.profileData.partnerCode.toString()) : []
      , [
        Validators.required,
        Validators.min(1),
      ]),
      birth: new FormControl(this.profileData.birth),
      gender: new FormControl(this.profileData.gender == '0' ? 'Nữ' : 'Nam'),
      idCardNo: new FormControl(this.profileData.idCardNo),
      idIssueDate: new FormControl(this.profileData.idIssueDate),
      idIssuePlace: new FormControl(this.profileData.idIssuePlace),
      nationality: new FormControl(this.profileData.nationality),
      objectTypes: new FormControl(this.profileData.objectTypes != null ? JSON.parse(this.profileData.objectTypes.toString()) : []
      ),
      
      job: new FormControl(this.profileData.job),
      provinceId: new FormControl(this.profileData.provinceId),
      districtId: new FormControl(this.profileData.districtId),
      communeId: new FormControl(this.profileData.communeId),
      address: new FormControl(this.profileData.address),
      identificationSign: new FormControl(this.profileData.identificationSign),
      description: new FormControl(this.profileData.description),
    });
  }

  async handleFetchObjectTypesSelection() {
    try {
      const getObjectTypesResponse =
        await this.adminApiService.getAllObjectType();
      if (getObjectTypesResponse.length) {
        const convertedData: ISelectionOptions[] = [];
        getObjectTypesResponse.forEach((objectItem) =>
          convertedData.push({
            label: objectItem.name,
            value: objectItem.objectId,
          }),
        );
        this.objectTypeSelectionData = [...convertedData];
      }
    } catch (error) {
      console.log(error);
    }
  }

  

  async handleFetchNationalitySelection() {
    try {
      const getNationalityResponse =
        await this.adminApiService.getAllNationality();
      if (getNationalityResponse.length) {
        const convertedData: ISelectionOptions[] = [];
        getNationalityResponse.forEach((nationalityItem) =>
          convertedData.push({
            label: nationalityItem.name,
            value: nationalityItem.nationalityId,
          }),
        );
        this.nationalitySelectionData = [...convertedData];
      }
    } catch (error) {
      console.log(error);
    }
  }

  handleFileChange(event: Event): void {
    console.log('event ',event);
    this.imageUploadEvent = event;
    this.isShowImageCropper = true;
    this.isShowImportImageInput = false;
  }

  handleConvertCroppedImage(event: ImageCroppedEvent) {
    this.croppedImage = event.base64;


  }

  handleLoadImageFailed() {
    this.toastr.error('Tải ảnh lên không thành công');
  }

  async handleCropImage() {
    this.imageCroppedData.push({
      id: uniqueId(),
      base64: this.croppedImage,
      file: this.imageUploadEvent.target.files[0],
    });

    console.log('this.imageUploadEvent.target.files[0] ', this.imageUploadEvent.target.files[0]);
    const result = await this.api.registerFace((Math.floor(Math.random() * Date.now())).toString(),this.croppedImage);

    console.log('result add data', result);

    if(result.data.code === 1){
      this.linkImage = result.data.data.linkImage;
      this.originalImage = result.data.data.originalImage;

      this.profileData.linkImage = result.data.data.linkImage;
      this.profileData.originalImage = result.data.data.originalImage;
      this.handleOk();
    }

    

    this.isShowImageCropper = false;
    this.imageUploadEvent = null;



  }

  async handleRemoveFace(){
    console.log('handleRemoveFace');

    
    const result = await this.api.removeFace(this.profileData.originalImage);
    if (result.data.code === 1) {
      this.linkImage = '';
      this.originalImage = '';

      this.profileData.linkImage = '';
      this.profileData.originalImage = '';
      this.handleOk();
    }
  }

  handleRemoveImage(imageId: string) {
    console.log('handleRemoveImage');
    this.imageCroppedData = [
      ...this.imageCroppedData.filter(
        (item: IImageUploaded) => item.id !== imageId,
      ),
    ];
  }

  handleOk() {
    if (this.onOK) {
      if (this.profileDataForm.status === 'VALID') {
        var temp = this.profileDataForm.value;
        temp.linkImage = this.linkImage;
        temp.originalImage = this.originalImage;
        console.log('onOK ', temp);

        this.onOK.emit(temp);
      } else {
        Object.keys(this.requiredFields).forEach((key) => {
          if (this.profileDataForm.get(key).errors) {
            this.toastr.error(this.requiredFields[key]);
          }
        });
      }
    }
  }

  handleCancel() {
    if (this.onCancel) {
      // INFO: reset input data after close the modal (if form is placed on the modal)
      
      // this.profileDataForm.reset();
      this.onCancel.emit();
    }
  }

  imageToBase64(file, callback) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = function () {
      callback(null, reader.result);
    };
    reader.onerror = function (error) {
      callback(error);
    };
  }
 
}
