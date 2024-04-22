import { Component, OnInit, Inject, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { GlobalStateService } from '@cds/core/internal';
import { GridType, GridsterConfig, GridsterItem } from 'angular-gridster2';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { AppConfigService } from 'src/app/services/app-config.service';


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
  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<MapComponent>,
    private ser: ShareDataService,
    private linkHLS: AppConfigService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    const temp = this.content.data;
    console.log('temp----------------------------------', temp);
    this.GridDefault();
    const tam = this.selectedService(temp);
    this.addCameraId(temp, 0, tam);
    this.ten = temp.cameraDescription;
    this.address = temp.address;
    this.services = temp.serviceId;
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
  addItemAll(item, d, index, s: any) {
    // this.dataPlayer[index] = item;
    // this.checkModel(item, index);
    setTimeout(() => {
      this.addItem(item, index, d, s);
    }, 100);

  }
  isMode(m: any, index) {
    if (m === 'hls') {
      if (this.modeHLS[index] === 'H264')
        return true;
      else
        return false;
    } else
      return false;
  }
  addCameraId(item, index, d) {
    this.option[index] = d.e.dichvu;
    if (d.e.dichvu == 'hls')
      this.modeHLS[index] = this.checkMode(d, item);
    else
      this.modeHLS[index] = d.e.dichvu;
    if (this.locdataH264(d.e) == 2) {
      this.ser.showInfo('Chuẩn luồng video này không play được trên Web!');
    }
    else
      // this.addItem(item, index, d.e.dichvu, d.e);
      setTimeout(() => {
        this.addItem(item, index, d.e.dichvu, d);
      }, 100);

    //   this.addItemAll(item, this.option[index], index, d);
    setTimeout(() => {
      this.refreshBtnResize(item.cameraId);
    }, 100);
    // }
  }
  selectedService(s: any) {
    let a: number;
    let b: number;
    let c: string;
    let e: any;
    s.input.forEach((d, idx) => {
      a = d.service.findIndex(s => s.selected === true && s.locked == false);

      if (a > -1) {
        b = idx;
        c = d.service[idx].dichvu;
        e = d.service.filter(s => s.selected === true && s.locked == false);
      }
    })
    return { a: a, b: b, c: c, e: e[0] };
  }
  locdataH264(d) {
    let tam: number = 0;
    if (!this.linkHLS.isApp) {
      if (d.dichvu == 'hls')
        tam = d.codec == 'H264' ? 0 : 1;
      else
        tam = 2;
    }
    else {
      tam = 1;
    }
    return tam
  }
  chonLuong(item, index, model, s: any) {
    // console.log('cam marker ------------------------------',item, s.e.link)
    let url_link: string = '';
    let codec: string = '';
    let luongCamera: string = '';
    let infor: string = '';
    if (item.run_status == '2') {

      switch (model) {
        case 'hls':
          // url_link = this.linkHLS.link + s.e.link;
          url_link = item.serverInfo.Domain + ':' + item.serverInfo.HLSPort + s.e.link
          codec = s.e.codec;
          break;
        case 'rtsp':
          url_link = s.e.link;
          codec = s.e.codec;
          break;
        case 'rtmp':
          url_link = s.e.link;
          codec = s.e.codec;;
          break;
        case 'ws':
          url_link = s.e.link;
          codec = s.e.codec;
          break;
      }
    }
    else
      infor = " Luồng chưa tốt, chọn luồng khác!";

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
  addItem(item, index, model, s: any) {
    let optionsCam = this.chonLuong(item, index, model, s);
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

  checkMode(mode, d: any) {
    let tam = '';
    switch (mode.e.dichvu) {
      case 'hls':
        tam = mode.e.codec;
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
    if (index > -1) {
      this.playerConfig[index] = '';
      this.dataPlayer[index] = '';
      this.model[index] = '';
      this.option[index] = '';
      this.statusModel[index] = '';
      this.luong[index] = '';
      // this.dichvu = '0';
      this.ser.transferData('playersStatus', this.dataPlayer);
    }
  }
  ngOnDestroy() {
    console.log('map clear');
  }
  onChange(e) {
    console.log('map clear', e)
  }
}
