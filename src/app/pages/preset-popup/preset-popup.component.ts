import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { GridsterConfig, GridsterItem, GridType } from 'angular-gridster2';
import { ApiService } from 'src/app/services/api.service';
import { AppConfigService } from 'src/app/services/app-config.service';
import { share_layoutConfigCam } from '../share-data';
//import { Style } from 'util';
import { ShareDataService } from '../share-data.service';
declare var window: any;

@Component({
  selector: 'app-preset-popup',
  templateUrl: './preset-popup.component.html',
  styleUrls: ['./preset-popup.component.css']
})
export class PresetPopupComponent implements OnInit {
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  popup_id = null;
  popup_data = null;
  dashboard: Array<GridsterItem>;
  playerConfig: any = [];
  //default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  // styles: Style[] = [];
  selectedStyle: string;
  modeHLS: any = [];
  box: any;
  luong: any = [];
  option: any;
  model: any = [];
  opt: any = [];
  statusLuong: any = [];
  statusModel: any = [];
  cameraArr: any = [];
  dichvu: string;
  modeluong: string;
  dataPlayer: any = [];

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
  // popups: any = [];
  constructor(private globalConfig: AppConfigService, private share: ShareDataService
    , private api: ApiService, private toast: ShareDataService) { }

  ngOnInit(): void {
    let self = this;
    var win = window.nw.Window.get(); win.on('close', function () {
      if (window.location.href.includes('preset-popup')) {
        localStorage.removeItem(self.popup_id);
        self.share.popups = self.share.popups.filter(e => e.id == self.popup_id);
      }
      win.close(true);
    })
    if (this.globalConfig.isProd)
      this.setUpDataProd();
    else
      this.setUpDataDev();


  }

  async setUpDataDev() {
    let queryString = window.location.search;
    let urlParams = new URLSearchParams(queryString);
    try {
      this.popup_id = urlParams.get('id');
      this.popup_data = await localStorage.getItem(this.popup_id);
      this.onClearPreset();
      let tam = JSON.parse(this.popup_data);
      //setTimeout(() => {
      this.GridData(tam);
      //console.log(tam);
    } catch (error) {
      console.log(error)
    }
  }
  ngAfterViewInit() {
    this.box = this.grdCam.first.nativeElement;
  }

  async setUpDataProd() {
    return new Promise((resolve, reject) => {
      try {
        for (const [key, value] of Object.entries(localStorage)) {
          if (key.includes('popup')) {
            this.popup_id = key
            this.popup_data = value
          }
        }
        this.onClearPreset();
        let tam = JSON.parse(this.popup_data);
        //setTimeout(() => {
        this.GridData(tam);
        console.log(this.popup_data)
        resolve(true)
      } catch (error) {
        reject(false)
      }
    });

  }
  GridData(datashare: share_layoutConfigCam) {
    //   console.log(datashare);
    //   this.addCCID(datashare.playerConfig);
    // console.log(this.ccid.listOfCurrentCCID);
    this.playerConfig = [];
    return new Promise((resolve, reject) => {
      try {
        this.options.maxCols = datashare.cols;
        this.options.maxRows = datashare.rows;
        this.dashboard = Array.from(datashare.dashboard);
        // console.log(this.dashboard)
        for (let i = 0; i < this.dashboard.length; i++) {
          if (!('id' in this.dashboard[i]))
            this.dashboard[i].id = i;
        }
        this.playerConfig = Array(datashare.dashboard.length).fill('');
        this.model = Array(this.dashboard.length).fill('');
        this.dataPlayer = Array(this.dashboard.length).fill('');
        this.option = Array(this.dashboard.length).fill('');
        this.modeHLS = Array(this.dashboard.length).fill('');
        this.luong = Array(this.dashboard.length).fill('');
        this.opt = Array(this.dashboard.length).fill('');
        this.statusLuong = Array(this.dashboard.length).fill('');
        // }
        this.changedOptions();
        // if (this.chkItemArrEmpty(datashare.playerConfig)) {
        // setTimeout(() => {
        //     console.log(datashare.playerConfig);
        for (let j = 0; j < datashare.playerConfig.length; j++) {
          this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
            this.luong[j] = data.subChannel ? true : false;
            this.statusLuong[j] = this.luong[j] == true ? 'phu' : 'chinh';
            //   console.log('value', data);
            this.dataPlayer[j] = data;
            let resultCheck = this.checkLiveLink(data);
            this.option[j] = resultCheck;
            this.statusModel[j] = resultCheck;
            if (resultCheck == 'hls')
              this.modeHLS[j] = this.checkMode('hls', data);
            else
              this.modeHLS[j] = resultCheck;
            // console.log(this.modeHLS);
            this.addItemAll(data, this.option[j], j);
            //    this.ccid.listOfCurrentCCID.push(data.cameraId);
          })
          // this.ccid.listOfCurrentCCID.push(datashare.playerConfig[j].videoID);
          setTimeout(() => {
            this.refreshBtnResize(datashare.playerConfig[j].videoID);
          }, 400);
        }
        resolve(true);
      } catch (error) {
        console.log(error);
        reject(false);
        // resolve(true);
      }
      //   console.log(this.playerConfig, datashare.playerConfig);
    })
  }
  checkMode(mode, d: any) {
    let tam = '';
    switch (mode) {
      case 'hls':
        if (d.output.hls.enable === 1 && d.output.hls.status === 1 && d.output.hls.config.codec) {
          tam = d.output.hls.config.codec
        }
        break;
      // case 'mjpeg':
      //   if (d.output.mjpeg.enable === 1 && d.output.mjpeg.status === 1 && d.output.mjpeg.link !== '') {
      //     tam = d.output.mjpeg.link
      //   }
      //   break;
    }
    return tam;

  }
  checkLiveLink(item: any) {
    if (item.output.hls.enable == 1 && item.output.hls.status == 1) {
      return 'hls';
    } else if (item.output.mjpeg.enable == 1 && item.output.mjpeg.status == 1)
      return 'mjpeg';
    else if (item.output.rtsp.enable == 1 && item.output.rtsp.status == 1)
      return 'rtsp';
    else if (item.output.ws.enable == 1 && item.output.ws.status == 1)
      return 'ws';
    else {
      // this.toast.info('Camera chưa kích hoạt!');
      return 'not';
    }
  }
  addItemAll(item, d, index) {
    this.option[index] = d;
    this.statusModel[index] = d;
    if (d == 'hls')
      this.modeHLS[index] = this.checkMode('hls', item);
    else
      this.modeHLS[index] = d;
    this.checkModel(item, index);
    this.addItem(item, index, d);
  }
  async getCameraById(Id: string) {
    try {
      const res = await this.api.getCameraById(Id)
      //    console.log(res);
      if (res.code === 1) {
        return this.cameraArr = res.data;
      }

    }
    catch (err) {
      console.log(err);
    }

  }
  addItem(item, index, model) {
    // console.log(item);
    let url_link: string = '';
    let codec: string = '';
    let luong: string = 'chinh';
    // if(this.luong[index]== false){
    switch (model) {
      case 'mjpeg':
        url_link = item.output.mjpeg.link;
        codec = '';
        break;
      case 'hls':
        if (this.modeluong == '0') {
          url_link = item.output.hls.link;
          codec = item.output.hls.config.codec;
          luong = 'chinh';
        }
        else {
          if (this.luong[index]) {
            luong = 'phu';
            if (item.subChannel.output.hls.status == 1) {
              url_link = item.subChannel.output.hls.link;
              codec = item.subChannel.output.hls.config.codec;

            } else
              this.share.showInfo("Luồng phụ camera " + item.cameraId + " chưa tốt, chọn luồng khác!");
          }
          else {
            url_link = item.output.hls.link;
            codec = item.output.hls.config.codec;
            luong = 'chinh';
            // this.ser.showInfo("Luồng phụ camera " + item.cameraId + " chưa được thiết lập!");
          }
        }
        break;
      case 'rtsp':
        url_link = item.output.rtsp.link;
        codec = item.output.rtsp.config.codec;
        break;
    }
    // }
    // else
    // console.log(luong, codec, url_link);

    if (this.isNewItem(item) === true) {
      if (this.playerConfig[index] === '') {
        this.playerConfig[index] = {
          url: url_link,
          videoID: item.cameraId,      //api/cameras/all?orgId=superorg
          videoName: item.cameraId,    //api/cameras/all?orgId=superorg
          isPlayback: false,  //false
          autoPlay: true,    //false
          autoRestart: false, //false
          service: this.option[index].toUpperCase(),      //hls
          isPTZ: false,
          codec: codec,
          restream: luong,
        };
        // console.log(this.dataPlayer);
        //    this.share.transferData('playersStatus', this.dataPlayer);
        //  so--;
      } else
        this.toast.showInfo("Layout đã có camera !");

    } else {
      this.toast.showInfo("Camera đã được thêm vào dashboard");
    }


  }
  checkModel(item: any, index: number) {
    let tam: any = [];
    let hls, rtsp, mjpeg: any;
    tam = item.output;
    //for(let i=0; i < tam.length)
    hls = tam.hls.enable == 1 ? true : false; //this.isHls(index,item);
    rtsp = tam.rtsp.enable == 1 ? true : false; // this.isRtsp(index,item);
    mjpeg = tam.mjpeg.enable == 1 ? true : false;//this.isMjpeg(index,item);
    this.model[index] = { hls: hls, rtsp: rtsp, mjpeg: mjpeg };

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
  refreshBtnResize(cameraId): void {
    let t = cameraId + '-player-container';
    let tam, tam1, tam2: any;
    setTimeout(() => {
      tam = this.box.getElementsByClassName(t)[0];
      tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      // console.log(tam2);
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
    }, 400);
  }
  onClearPreset() {
    // this.ccid.listOfCurrentCCID = [];
    // this.ccid.queueOfRestartingCCID = [];
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.dashboard = [];
    this.playerConfig = [];

    this.changedOptions();
    // console.log(this.ccid.listOfCurrentCCID, this.ccid.queueOfRestartingCCID);
  }
  changedOptions() {
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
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
  changeStream(e, id) {
    // console.log(e.target.value, id);
    switch (e.target.value) {
      case 'chinh':
        return this.runPlayerLuong('hls', id, this.dataPlayer[id]);
      case 'phu':
        return this.runPlayerLuong('hls', id, this.dataPlayer[id]);
    }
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
  isChinh(id) {
    return true
  }
  isPhu(id) {
    return true;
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
      this.statusModel[index] = '';
      this.share.transferData('playersStatus', this.dataPlayer);
    }
    //   console.log(this.dataPlayer);
  }
  runPlayerLuong(s: string, idx, data) {
    this.rmClick(idx);
    setTimeout(() => {
      this.addItemAllLuong(data, s, idx);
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
  runPlayerMode(s: string, idx, data) {
    // let tam: any = this.dataPlayer;
    //console.log(this.dataPlayer);
    this.rmClick(idx);
    // console.log('tam: ' + tam);
    setTimeout(() => {
      this.addItemAll(data, s, idx);
    }, 200);


  }
  onEventDichVu(e, id) {
    //   console.log(this.dichvu, this.model);
    switch (e) {
      case 'rtsp':
        this.runPlayerMode('rtsp', id, this.dataPlayer[id]);
        this.dichvu = '1';
        break;
      case 'mjpeg':
        this.runPlayerMode('mjpeg', id, this.dataPlayer[id]);
        this.dichvu = '2';
        break;
      case 'ws':
        this.runPlayerMode('ws', id, this.dataPlayer[id]);
        this.dichvu = '3';
        break;
      case 'hls':
        this.runPlayerMode('hls', id, this.dataPlayer[id]);
        this.dichvu = '0';
        break;
    }
  }


}
