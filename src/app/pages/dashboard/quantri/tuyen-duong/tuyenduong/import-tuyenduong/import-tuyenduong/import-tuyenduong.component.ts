import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import '@cds/core/file/register.js';
import { ClrDialogRef } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';
import * as XLSX from 'xlsx';
import waterfall from 'async/waterfall';
import { ShareDataService } from 'src/app/pages/share-data.service';


type AOA = any[][];



@Component({
  selector: 'app-import-tuyenduong',
  templateUrl: './import-tuyenduong.component.html',
  styleUrls: ['./import-tuyenduong.component.css']
})
export class ImportTuyenduongComponent implements OnInit {

  modal: boolean = true;
  mediaForm: FormGroup;
  listHopLe: any = [];
  listKhongHopLe: any = [];

  loading: boolean = false;
  donvi: any = [];
  files: File;

  data: AOA = [[1, 2], [3, 4]];
  tasks: any[] = [];






  constructor(private fb: FormBuilder, private api: ApiService, private _clrDialogService: ClrDialogRef<ImportTuyenduongComponent>, private ser: ShareDataService) {

    this.mediaForm = this.fb.group({
      files: [null, [
      ]],
    });
  }

  async ngOnInit(): Promise<void> {

  }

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
      if (this.data.length > 3) {


        for (let index = 3; index < this.data.length; index++) {
          const element = this.data[index];

          let _index = element[0];
          let _provinceId = element[1];
          let _name = element[2];
          let _coordinate = element[3];
          let _description = element[4];

          let resultParse = this.isJsonString(_coordinate);
          if (!resultParse.result) {
            this.listKhongHopLe.push({ code: -1, index: _index, msg: resultParse.msg });
            continue;
          }
          const res = this.api.addTuyenDuong({
            id: -1,
            areaId: '',
            areaName: '',
            name: _name,
            provinceId: _provinceId,
            provinceName: '',
            communeId: '',
            communeName: '',
            geometry: '',
            coordinate: _coordinate,
            description: _description,
            districtId: '',
            districtName: '',
            pathWithType: '',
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
