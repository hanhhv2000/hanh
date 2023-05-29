import { Component, OnInit, Inject, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { GridType, GridsterConfig, GridsterItem } from 'angular-gridster2';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';


@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css']
})
export class MapComponent implements OnInit {
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  modal: boolean = true;
  col: number = 1;
  row: number = 1;
  content: any;
  modeHLS: any = [];
  luong: any = [];
  option: any = [];
  statusModel: any = [];
  statusLuong: any = [];
  model: any = [];
  dataPlayer: any = [];
  playerConfig: any = [];
  box: any;
  dichvu: any;
  modeluong: any;
  ten: string;
  title: string;
  address: string;
  brand: string;
  services: string;
  dashboard: Array<GridsterItem>;
  options: GridsterConfig = {
    gridType: GridType.Fit,
    margin: 2,
    setGridSize: true,
    enableEmptyCellDrop: true,
    dropOverItems: false,
    enableEmptyCellClick: true,
    useTransformPositioning: true,
    displayGrid: 'always',
    disableScrollHorizontal: true,
    disableScrollVertical: true,
    resizable: {
      enabled: true
    },
    draggable: {
      enabled: true,
    },
    swap: true,
    pushItems: true,
    maxCols: this.col,
    maxRows: this.row,
    // compactType: 'none'
  };
  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<MapComponent>, private ser: ShareDataService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    const temp = this.content.data;
    //console.log(temp);
    this.GridDefault();

    // this.option[0] = 'hls';
    this.modeluong = temp.subChannel ? '1' : '0';
    this.dichvu = '0'; //dịch vụ HLS
    this.addCameraId(temp, 0, 'hls');
    //console.log(this.isMode(this.option[0], 0));
    this.ten = temp.cameraDescription;
    this.address = temp.address;
    this.services = temp.serviceIds.toString();
    this.brand = temp.brand;
    this.title = 'Camera ' + temp.cameraId;
  }
  GridDefault() {
    //console.log('abc')
    this.options.maxCols = 1;
    this.options.maxRows = 1;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0, id: 0 },

    ];

    this.playerConfig = Array(this.dashboard.length).fill('');
    this.model = Array(this.dashboard.length).fill('');
    this.dataPlayer = Array(this.dashboard.length).fill('');
    this.option = Array(this.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.luong = Array(this.dashboard.length).fill('');
    // this.opt = Array(this.dashboard.length).fill('');
    this.statusLuong = Array(this.dashboard.length).fill('');
    //'' this.ser.transferData('Live', true);
    this.changedOptions();
    //  this.ser.transferData('statusT', false);
    // console.log(this.dashboard)
    // }
  }
  changedOptions() {
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }
  ngAfterViewInit() {
    this.box = this.grdCam.first.nativeElement;
  }
  addItemAll(item, d, index) {
    this.dataPlayer[index] = item;
    this.checkModel(item, index);
    setTimeout(() => {
      this.addItem(item, index, d);
    }, 300);

  }
  isMode(m: any, index) {
    // console.log(m)
    if (m === 'hls') {
      if (this.modeHLS[index] === 'H264')
        return true;
      else
        return false;
    } else if (m === 'mjpeg')
      return false;
    else if (m === 'rtsp')
      return false;
  }
  addCameraId(item, index, d) {
    this.luong[index] = item.subChannel ? true : false;
    this.statusLuong[index] = this.luong[index] == true ? 'phu' : 'chinh';
    this.option[index] = d;
    this.statusModel[index] = d;
    if (d == 'hls')
      this.modeHLS[index] = this.checkMode('hls', item);
    else
      this.modeHLS[index] = d;
    console.log('mode', this.modeHLS[index]);
    this.addItemAll(item, this.option[index], index);
    // this.ccid.listOfCurrentCCID.push(item.cameraId);
    setTimeout(() => {
      this.refreshBtnResize(item.cameraId);
    }, 300);
    // }
  }
  chonLuong(item, index, model) {
    let url_link: string = '';
    let codec: string = '';
    let luongCamera: string = '';
    let infor: string = '';

    switch (model) {
      case 'hls':
        this.dichvu = '0';
        if (this.modeluong == '1') {
          luongCamera = 'phu';
          if (this.modeHLS[index] == 'H264') {
            if (item.subChannel.output.hls.status == 1) {
              url_link = item.subChannel.output.hls.link;
              codec = item.subChannel.output.hls.config.codec;
            } else {
              infor = " Luồng phụ chưa tốt, chọn luồng khác!"; //this.ser.showInfo("Luồng phụ camera: " + item.cameraId + " chưa tốt, chọn luồng khác!");
            }
          } else {
            if (item.output.hls.status == 1) {
              url_link = item.output.hls.link;
              codec = item.output.hls.config.codec;
            }
          }
        }
        else {
          luongCamera = 'chinh';
          if (item.output.hls.status == 1) {
            url_link = item.output.hls.link;
            codec = item.output.hls.config.codec;
          }
          else {
            infor = " Luồng hls chưa tốt, chọn dịch vụ khác!";
          }
        }
        break;
      case 'rtsp':
        luongCamera = 'chinh';
        this.dichvu = '1';
        if (item.output.rtsp.status === 1) {
          url_link = item.output.rtsp.link;
          codec = item.output.rtsp.config.codec;
        }
        else {
          infor = " Luồng rtsp chưa tốt, chọn dịch vụ khác!";
        }
        break;
      case 'mjpeg':
        ///  console.log('aaaaaa', this.dichvu);

        if (this.modeluong === '1') {
          luongCamera = 'phu';
          if (item.subChannel.output.mjpeg.status === 1) {
            url_link = item.subChannel.output.mjpeg.link;
            codec = '';
          }
          else
            infor = " Luồng mjpeg chưa tốt, chọn dịch vụ khác!";
        } else {
          luongCamera = 'chinh';
          if (item.output.mjpeg.status === 1) {
            url_link = item.output.mjpeg.link;
            codec = '';
          }
          else
            infor = " Luồng mjpeg chưa tốt, chọn dịch vụ khác!";
        }
        // setTimeout(() => {
        this.dichvu = '2';
        // }, 500);

        break;
      case 'ws':
        this.dichvu = '3';
        // console.log('aaaaaa', this.dichvu)
        if (this.modeluong === '1') {
          luongCamera = 'phu';
          if (item.subChannel.output.ws.status == 1) {
            url_link = item.subChannel.output.ws.link;
            codec = '';
          }
          else
            infor = " Luồng ws chưa tốt, chọn dịch vụ khác!";
        } else {
          luongCamera = 'chinh';
          if (item.output.ws.status == 1) {
            url_link = item.output.ws.link;
            codec = '';
          }
          else
            infor = " Luồng ws chưa tốt, chọn dịch vụ khác!";
        }
        break;
    }
    return {
      url_link,
      codec,
      luongCamera,
      infor
    }
  }
  isNewItem(newItem): boolean {
    let isNew = true;
    this.playerConfig.forEach((item: any) => {
      if (isNew == true && item.videoID == newItem.cameraId) {
        isNew = false;
      }
    });
    return isNew;
  }
  onEventLuong(e, id) {
    //console.log(e, id);
    switch (e) {
      case 'chinh':
        this.modeluong = '0';
        this.runPlayerLuong('hls', id, this.dataPlayer[id]);
        break;
      case 'phu':
        this.modeluong = '1';
        this.runPlayerLuong('hls', id, this.dataPlayer[id]);
        break;
    }
  }
  addItem(item, index, model) {
    let optionsCam = this.chonLuong(item, index, model);
    console.log(item);
    if (optionsCam.infor == '') {
      if (this.isNewItem(item) === true) {
        if (this.playerConfig[index] === '') {
          this.playerConfig[index] = this.inputConfigCamera(item, optionsCam, index);
          this.ser.transferData('playersStatus', this.dataPlayer);
        } else
          this.ser.showInfo("Layout đã có camera !");
      } else {
        this.ser.showInfo("Camera đã được thêm vào dashboard");
      }
    } else {
      this.playerConfig[index] = this.inputConfigCamera(item, optionsCam, index);
      this.ser.showInfo(optionsCam.infor);
    }
  }
  inputConfigCamera(item, optionsCam, index) {
    return {
      url: optionsCam.url_link,
      videoID: item.cameraId,      //api/cameras/all?orgId=superorg
      videoName: item.cameraId,    //api/cameras/all?orgId=superorg
      isPlayback: false,  //false
      autoPlay: true,    //false
      autoRestart: false, //false
      service: this.option[index] ? this.option[index].toUpperCase() : '',      //hls
      isPTZ: false,
      codec: optionsCam.codec,
      restream: optionsCam.luongCamera,
      cutPicture: false
    };
  }
  runPlayerLuong(s: string, idx, data) {
    this.rmClick(idx);
    setTimeout(() => {
      // this.addItemAllLuong(data, s, idx);
      this.addCameraId(data, idx, s);
    }, 200);
  }
  addItemAllLuong(item, d, index) {
    this.option[index] = d;
    this.statusModel[index] = d;
    if (d == 'hls')
      this.modeHLS[index] = this.checkMode('hls', item);
    else
      this.modeHLS[index] = d;

    // console.log(this.modeHLS[index])
    this.dataPlayer[index] = item;
    this.checkModel(item, index);
    this.addItem(item, index, d);
  }
  checkMode(mode, d: any) {
    //  console.log(mode, d)
    let tam = '';
    switch (mode) {
      case 'hls':
        if (d.output.hls.enable === 1) {
          tam = d.output.hls.config.codec;
        }
        break;
    }
    return tam;

  }
  checkModel(item: any, index: number) {
    this.model[index] = {};
    setTimeout(() => {
      this.model[index] = {
        'hls': item.output.hls.enable === 1 ? true : false,
        'mjpeg': item.output.mjpeg.enable === 1 ? true : false,
        'rtsp': item.output.rtsp.enable === 1 ? true : false,
        'ws': item.output.ws.enable == 1 ? true : false
      };
    }, 500);
    //onsole.log(this.model);
  }
  refreshBtnResize(cameraId): void {
    let t = cameraId + '-player-container';
    let tam, tam1, tam2: any;
    setTimeout(() => {
      tam = this.box.getElementsByClassName(t)[0];
      tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      // console.log(tam.offsetHeight);
      // console.log(tam1, tam.offsetHeight);
      if (tam.offsetHeight <= 105) {
        tam1[0].setAttribute('style', 'height:60%; width:20px; top:30%');
        tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
      } else if (tam.offsetHeight < 212 && tam.offsetHeight >= 105) {
        tam1[0].setAttribute('style', 'height:50%; width:20px; top:30%');
        tam2[0].setAttribute('style', 'top: 18%; font-size: 0.9em;');
      } else if (tam.offsetHeight < 320 && tam.offsetHeight >= 212) {
        tam1[0].setAttribute('style', 'height:35%; width:25px; top:20%');
        tam2[0].setAttribute('style', 'top: 12%; font-size: 1em;');
      } else if (tam.offsetHeight < 430 && tam.offsetHeight >= 320) {
        tam1[0].setAttribute('style', 'height:18%; width:25px; top: 15% ');
        tam2[0].setAttribute('style', 'top: 8%;');
      } else if (tam.offsetHeight < 641 && tam.offsetHeight >= 430) {
        tam1[0].setAttribute('style', 'height:15%; width:25px; top:10%');
        tam2[0].setAttribute('style', 'top:6%');
      } else if (tam.offsetHeight < 650 && tam.offsetHeight >= 641) {
        tam1[0].setAttribute('style', 'height:10%; width:25px; top:10%');
        tam2[0].setAttribute('style', 'top:6%');
      }
      else if (tam.offsetHeight >= 650) {
        tam1[0].setAttribute('style', 'height:9%; width:25px; top:9%');
        tam2[0].setAttribute('style', 'top:5%;');
      }
    }, 500);
  }
  rmClick(index) {
    // console.log(this.playerConfig);
    if (index > -1) {
      let tam = this.playerConfig[index];
      // this.ccid.listOfCurrentCCID.splice(this.ccid.listOfCurrentCCID.indexOf(tam), 1);
      // this.ccid.queueOfRestartingCCID[index] = '';
      this.playerConfig[index] = '';
      this.dataPlayer[index] = '';
      this.model[index] = '';
      this.option[index] = '';
      this.statusModel[index] = '';
      this.luong[index] = '';
      // this.dichvu = '0';
      this.ser.transferData('playersStatus', this.dataPlayer);
    }
    //   console.log(this.dataPlayer);
  }
  ngOnDestroy() {
    console.log('map clear')
  }
  onChange(e) {
    console.log('map clear', e)
  }
}
