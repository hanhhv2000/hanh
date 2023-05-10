import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-choncamera',
  templateUrl: './choncamera.component.html',
  styleUrls: ['./choncamera.component.css']
})
export class ChoncameraComponent implements OnInit {
  cameraName: any = [];
  selected: any = [];
  selectedCam: any = [];
  len: any;
  content: any;
  result: any = [];
  allCameras: any = [];

  constructor(@Inject(CLR_DIALOG_DATA) public data, private api: ApiService,
    private ser: ShareDataService,
    private dialogs: ClrDialogRef<ChoncameraComponent>) {
    this.content = data.content;
    // console.log(this.content)
  }

  ngOnInit(): void {
    //this.refresh_per();
    // console.log(this.content);
    this.GetAllCameras();

    //  this.selectedPer = [];
    this.ser.subscribe('UpdateSuccessCamera', d => {
      if (d === 'true') {
        this.GetAllCameras();
      }
      //   console.log(d)
    })
  }
  async GetAllCameras() {
    try {
      const res = await this.api.getAllCameras(false);
      if (res.code == 1) {
        //this.ser.showSuccess('Cập nhật thành công!');
        this.allCameras = await this.onCreateArr(res.data);
        this.allCameras.forEach(d => {
          if (d.cameraId.length > 0) {
            d.cameraId.forEach(s => {
              this.cameraName.push({ cameraId: s.cameraId, cameraDescription: s.cameraDescription });
            })

          }
        })
        this.refreshCam();
      }
      //   console.log(this.allCameras)


    } catch (e) {
      this.ser.showError(e);

    }
  }


  onCreateArr(myarr: any) {
    // console.log(myarr)
    let arrTam: any = [];
    let r = myarr.map(p => p.camGroupId);
    let unq = [...new Set(r)];
    //  console.log(unq)
    unq.forEach(d => {
      let arr = myarr.filter((obj) => {
        return obj.camGroupId === d;
      });
      // console.log(arr)
      var groups = arr.reduce((obj, item, index) => {
        //  console.log(item.roleId, item.name);
        obj[item.camGroupId] = obj[item.camGroupId] || [];
        obj[item.camGroupId].push({ idx: index + 1, cameraId: item.cameraId, cameraDescription: item.cameraDescription });
        //obj[item.roleDescription]
        //   console.log(obj);
        return obj;
      }, {});
      //console.log(groups);
      var myArray = Object.keys(groups).map(function (key) {
        return { camGroupId: key, cameraId: groups[key] };
      });


      Object.assign(myArray[0], { cameraDescription: arr[0].cameraDescription });
      //   console.log(myArray);
      //this.dataRoles = [...arrTam, ...myArray];
      arrTam = arrTam.concat(myArray);
    })

    // console.log(arrTam);
    return arrTam;

  }


  private refreshCam() {
    //  this.cameraName = this.allCameras.cameraList;
    //console.log(this.cameraName);
    let tam = [];
    if (this.content.cameraList.length > 0) {
      this.content.cameraList.forEach(d => {
        tam.push(d.cameraId);
      });
    }
    if (tam.length > 0) {
      this.cameraName.forEach(x => {
        // if (x.camGroupId === this.cameraName.camGroupId) {
        if (tam.includes(x.cameraId)) {
          this.selected.push(x);
        }
        // console.log(tam);
        // }
      })
      this.selected.forEach(el => {
        this.selectedCam.push({ cameraId: el.cameraId, cameraDescription: el.cameraDescription })
      });
    }
    else
      this.selected = [];
    // console.log(this.selected, this.perName, tam)
  }
  setCamera() {
    if (this.selectedCam.length > 0) {
      this.selectedCam.forEach(d => {
        this.result.push(d.cameraId);
      })
    } else
      this.result = [];

  }
  selectionChanged(e: any) {
    // console.log(e);
    this.selectedCam = [];
    e.forEach(el => {
      this.selectedCam.push({ cameraId: el.cameraId, cameraDescription: el.cameraDescription })
    });
    //  this.len = this.selectedCam.length;
  }
}
