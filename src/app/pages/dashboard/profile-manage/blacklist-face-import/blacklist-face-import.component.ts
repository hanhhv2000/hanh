import { Component, OnInit } from '@angular/core';
import { IDropdownSettings } from 'ng-multiselect-dropdown';

import { uniqueId } from 'lodash';
import { ISelectionOptions } from 'app/interfaces/selection-options';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from 'app/services/api.service';
import { ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'app/pages/share-data.service';
import * as XLSX from 'xlsx';
import waterfall from 'async/waterfall';
import { IFaceProfileData } from 'app/interfaces/face-profile';
import { HttpClient } from '@angular/common/http'; 



type AOA = any[][];

@Component({
  selector: 'app-blacklist-face-import',
  templateUrl: './blacklist-face-import.component.html',
  styleUrls: ['./blacklist-face-import.component.css'],
})
export class BlacklistFaceImportComponent implements OnInit {

  modal: boolean = true;
  mediaForm: FormGroup;
  listHopLe: any = [];
  listKhongHopLe: any = [];

  loading: boolean = false;
  donvi: any = [];
  files: File;

  data: AOA = [[1, 2], [3, 4]];
  tasks: any[] = [];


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

  constructor(private fb: FormBuilder, private api: ApiService, private _clrDialogService: ClrDialogRef<BlacklistFaceImportComponent>, private ser: ShareDataService,private http: HttpClient) { }

  ngOnInit(): void { }

  onChange(e) {
    this.modal = e;
  }

  onFileSelected(event) {

    const file: File = event.target.files[0];

    console.log('file ', file);

    if (file) {

      this.files = file;

    }
  }

  onFileChange(evt: any) {
    /* wire up file reader */
    this.loading = true;
    const target: DataTransfer = <DataTransfer>(evt.target);
    if (target.files.length !== 1) throw new Error('Cannot use multiple files');
    const reader: FileReader = new FileReader();
    reader.onload = async (e: any) => {
      /* read workbook */
      const bstr: string = e.target.result;
      const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });

      /* grab first sheet */
      const wsname: string = wb.SheetNames[0];
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];

      /* save data */
      this.data = <AOA>(XLSX.utils.sheet_to_json(ws, { header: 1 }));

      var dataUpdate = [];
      this.listHopLe = [];
      this.listKhongHopLe = [];
      console.log('this.data ',this.data);
      if (this.data.length > 3) {


        for (let index = 3; index < this.data.length; index++) {
          const element = this.data[index];

          let ts = Date.now();
          let date_ob = new Date(ts);
          let date = date_ob.getDate();
          let month = date_ob.getMonth() + 1;
          let year = date_ob.getFullYear();

          const namePath = year + ('0' + month).slice(-2) + ('0' + date).slice(-2)

          let _index = element[0];
          // let _linkImage = 'http://localhost:3000/' + namePath + '/' + element[1];
          let _linkImage = 'originalImage';
          let _originalImage = namePath + '/' + element[1];
          let _name = element[2];
          let _birth = element[3];
          let _gender = element[4];
          let _idCardNo = element[5];
          let _job = element[6];
          let _address = element[7];

          // let resultParse = this.isJsonString(_coordinate);
          // if (!resultParse.result) {
          //   this.listKhongHopLe.push({ code: -1, index: _index, msg: resultParse.msg });
          //   continue;
          // }
          const res = this.api.addFace({
            id: 0,
            districtId: "1",
            provinceId: "1",
            communeId: "1",
            provinceName: "1",
            districtName: "1",
            communeName: "1",
            address: _address ?? '',
            fullName: _name ?? '',
            idCardNo: Number(_idCardNo ?? '0'),
            idIssueDate: '',
            idIssuePlace: '',
            description: '',
            identificationSign: '',
            job: _job ?? '',
            gender: _gender == 'Nam' ? 1 : 0,
            linkImage: _linkImage,
            originalImage: _originalImage,
            birth: _birth,
            objectTypes: '[]',
            partnerCode: '[]'
          }).then((data) => {
            if (data.code === 1) {
              data.data.index = _index;
              this.listHopLe.push(data.data);
            }
            else {
              data.index = _index;
              this.listKhongHopLe.push(data);
              console.log('listKhongHopLe ', this.listKhongHopLe);

            }
          });
          if (index == this.data.length - 1) this.ser.showSuccess('Đã import xong. Hãy kiểm kết quả !');
        }
      }


      // if (this.data.length > 3) {

      //   console.log('this.data.length ', this.data.length)

      //   for (let index = 3; index < this.data.length; index++) {
      //     const element = this.data[index];
      //     let _name = element[1];
      //     let _provinceId = element[0];
      //     let _coordinate = element[2];
      //     let _description = element[3];

      //     if (index == 3) {

      //       this.tasks.push((callback) => {
      //         let resultParse = this.isJsonString(_coordinate);
      //         if (!resultParse.result) {
      //           this.listKhongHopLe.push({code:-1, index: index, msg: resultParse.msg});
      //           callback(null, {code:-1, index: index, msg: resultParse.msg});
      //         }
      //         const res = this.api.addTuyenDuong({
      //           index: index - 2,
      //           id: -1,
      //           areaId: '',
      //           areaName: '',
      //           name: _name,
      //           provinceId: _provinceId,
      //           provinceName: '',
      //           communeId: '',
      //           communeName: '',
      //           geometry: '',
      //           coordinate: _coordinate,
      //           description: _description,
      //           districtId: '',
      //           districtName: '',
      //           pathWithType: '',
      //         }).then((data) => {
      //           console.log('data ', data);
      //           if (data.code === 1) {
      //             this.listHopLe.push(data.data);
      //           }
      //           else {
      //             data.index = index - 2;
      //             this.listKhongHopLe.push(data);
      //             console.log('listKhongHopLe ', this.listKhongHopLe);

      //           }
      //           callback(null, data);

      //         });


      //       })
      //     }
      //     else {
      //       this.tasks.push((result, callback) => {


      //         this.api.addTuyenDuong({
      //           id: -1,
      //           index: index - 2,
      //           areaId: '',
      //           areaName: '',
      //           name: _name,
      //           provinceId: _provinceId,
      //           provinceName: '',
      //           communeId: '',
      //           communeName: '',
      //           geometry: '',
      //           coordinate: _coordinate,
      //           description: _description,
      //           districtId: '',
      //           districtName: '',
      //           pathWithType: '',
      //         }).then((data) => {
      //           console.log('data ', data);

      //           if (data.code === 1) {
      //             this.listHopLe.push(data.data);
      //           }
      //           else {
      //             data.index = index - 2;
      //             this.listKhongHopLe.push(data);
      //             console.log('listKhongHopLe ', this.listKhongHopLe);

      //           }
      //           if (index == this.data.length - 1) this.ser.showSuccess('Đã import xong. Hãy kiểm kết quả');
      //           callback(data);
      //         });
      //       })
      //     }
      //   }
      // }
      waterfall(this.tasks, function (result) {

      });
    };
    reader.readAsBinaryString(target.files[0]);
    this.loading = false;
  }

  onClose() {
    if (this.listHopLe.length > 0) {
      this._clrDialogService.close({ data: true });

    }
    else {
      this._clrDialogService.close({ data: false });

    }

 


   
  }

  


  isJsonString(str) {
    try {
      var json = JSON.parse(str);
      json.forEach(element => {
        if (element.length != 2 && typeof (element[0]) != 'number' && typeof (element[1]) != 'number')
          return { result: false, msg: 'Sai kiểu' };
      });
      return { result: (typeof json === 'object'), msg: null };
    } catch (e) {
      return { result: false, msg: e };
    }
  }
}
