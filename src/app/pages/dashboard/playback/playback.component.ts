import { Component, ElementRef, Input, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { GridsterConfig, GridsterItem, GridType } from 'angular-gridster2';
import { Subscription } from 'rxjs';
import { resize_scr, share_layoutConfigCam, spiner_sig } from '../../share-data';
import { ShareDataService } from '../../share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { IvmsplayerComponent } from 'src/app/utilities/ivmsplayer/ivmsplayer.component';
import { PlaybackTimelineComponent } from 'src/app/utilities/playback-timeline/playback-timeline.component';
import { IvmsplayerVideoJSComponent } from 'src/app/utilities/ivmsplayer_videojs/ivmsplayer_videojs.component';
import { QrCodeComponent } from '../dialogs/qr-code/qr-code.component';
import { ClrDialogService } from 'clr-dialog';
import { ListfilevideoComponent } from 'app/utilities/modal/listfilevideo/listfilevideo.component';
const CACHE_CAM_LIST: string = 'list_cam';
const HOURS_ADD: number = 1;

@Component({
  selector: 'app-playback',
  templateUrl: './playback.component.html',
  styleUrls: ['./playback.component.css']
})
export class PlaybackComponent implements OnInit {
  @Input() borderColor: string;
  @ViewChildren(IvmsplayerVideoJSComponent) listOfPlayersJS: QueryList<IvmsplayerVideoJSComponent>;
  @ViewChildren(IvmsplayerComponent) listOfPlayers: QueryList<IvmsplayerComponent>;
  @ViewChild('playBack') playBack: PlaybackTimelineComponent;
  @ViewChildren('grdCamera', { read: ElementRef }) grdCam!: QueryList<ElementRef>;

  spinnerVisible = false;
  isInKillingProcess = false;
  layoutNumber: number;
  dashboard: Array<GridsterItem> = [];
  playerConfig: any = [];
  default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  indexSpin: any = [];
  selectedStyle: string;
  rb_value: number;
  downloadingFile: boolean = true;
  sig_resize: resize_scr;
  arrInterval: any = [];
  idx: any;
  sharedData: share_layoutConfigCam = null;
  private subscription: Subscription[] = [];
  resize: resize_scr;
  dialogResult: any;
  sig: spiner_sig;
  lst: share_layoutConfigCam;
  FileCamList: any = [];
  linkVideoCam: string;
  title = 'ngx-video-timeline';
  STEP_TIME = 5;
  time_step: number = 3;
  pl: any = [];
  timeLineBlock = false;
  elementBtn: any;
  box: any;
  strAlarm: any = [];
  CameraID: string = '';
  speed: number;
  canvasHeight: number;
  startTimeThreshold: number | string | Date;
  endTimeThreshold: number | string | Date;
  playTime: Date;
  isPlayClick: boolean;
  bgColor: string;
  cameraId: string
  offset: number;
  limit: number;
  startTime: number;
  endTime: number;
  currentDatePick: string;
  currentTimePick: string
  currDate: number;
  endDate: number;
  modeHLS: any = [];
  serverIdList: any = [];
  arrCamList: any = [];
  intervalTimer: any;
  timeLine: boolean = false;
  timeLeft: number;
  uniqueArray: any = [];
  arrCacheFileVideo: any = [];
  arrTemp: any = [];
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
    maxRows: this.row
  };

  constructor(
    private ser: ShareDataService,
    private apivideolist: ApiService,
    private renderer: Renderer2,
    private _clrDialogService: ClrDialogService,
  ) {
    this.speed = 1;
    this.isPlayClick = false;
    this.canvasHeight = 80;
    this.startTimeThreshold = new Date();
    this.endTimeThreshold = new Date(new Date().getTime() + (3 * 3600 * 1000));
    this.playTime = new Date();
    this.bgColor = 'white';
  }
  ngOnInit() {

  }
  ngAfterViewInit() {
    this.ReceiveData();
    this.GridDefault();
    this.GridResize();
    this.EventBtnGroup();
    this.receiveCamDoubleClick();
    this.ser.transferData('playersStatus', '');
    localStorage.removeItem(CACHE_CAM_LIST);

  }
  refreshBtn() {
    if (this.elementBtn.children[0].shape === 'pause') {
      this.elementBtn.children[0].shape = 'play';
      this.elementBtn.children[0].direction = 'up';
      this.elementBtn.children[0].setAttribute('style', ' transform: rotate(-0deg); transition: transform 0.5s linear;');
    } else {
      this.elementBtn.children[0].shape = 'pause';
      this.elementBtn.children[0].direction = 'left';
      this.elementBtn.children[0].setAttribute('style', ' transform: rotate(180deg); transition: transform 0.5s linear;');
    }
  }
  receiveCamDoubleClick() {
    this.subscription.push(this.ser.subscribe('sendCamDoubleClick', d => {
      this.chkEmptyLayout(JSON.parse(d));
    }))
  }
  chkEmptyLayout(item: any) {
    for (let i = 0; i < this.pl.length; i++) {
      //  this.pl.every((d, idx) => {
      // if (this.pl[i] === '') {
      //   this.checkAndAddPlayer(item, i, d);
      //   break;
      // }
    }
  }
  checkAndAddPlayer(item, index, d, dup) {
    this.modeHLS[index] = d.codec;
    this.addItem(item, index, d, dup).then(t => {
      this.refreshBtnResize(item.cameraId, index);
    });

    // this.refreshBtnResize(item.cameraId);
  }
  public refreshFileCamList(Id: string, idx: number, currentTime: string, addHours: number) {
    this.FileCamList = [];
    let res: any = [];
    let arrKetQua: any = [];
    let timeChoose = currentTime.split(':')[0];
    let t_Sau = (parseInt(timeChoose) + 1) < 10 ? '0' + (parseInt(timeChoose) + 1).toString() + ':00' : (parseInt(timeChoose) + 1).toString() + ':00';
    let t_Truoc = timeChoose + ':00';
    return new Promise(async resolve => {
      try {
        let endTime_ = this.addTimesToDay(new Date(this.currentDatePick + ' ' + t_Sau + ':00'), addHours);
        let startTime_ = this.addTimesToDay(new Date(this.currentDatePick + ' ' + t_Truoc + ':00'), - addHours);
        if (this.arrTemp[idx] == '') {
          res = await this.apivideolist.searchVideo(Id, null, null, startTime_, endTime_);
          if (res.code === 1 && res.data.length > 0) {
            arrKetQua = this.getVideoPlay(res.data, Id);
            this.arrTemp[idx] = arrKetQua[0];
          }
        }
        else {
          let tam = localStorage.getItem(CACHE_CAM_LIST);
          let dCam = JSON.parse(tam);
          if (tam !== null) {
            res['data'] = dCam[idx]; // chỉ lấy list có cam =id
            arrKetQua = this.getVideoPlay(res.data, Id);
          } else
            arrKetQua = [];
          if (arrKetQua.length == 0) {
            res = await this.apivideolist.searchVideo(Id, null, null, startTime_, endTime_);
            if (res.code === 1 && res.data.length > 0) {
              arrKetQua = this.getVideoPlay(res.data, Id);
            }
          }
          this.arrTemp[idx] = arrKetQua[0];
        }
        //Nếu file duy nhất tìm được nằm trong khoảng chênh lệch nhỏ hơn timestep (phút) quy định, thì tính là có file
        if (arrKetQua.length > 0) {
          this.FileCamList = arrKetQua[0];
          this.processListCamera(res.data, Id, idx);
        } else {
          this.arrTemp[idx] = '';
          this.processListCamera(res.data, Id, idx);
        }
        // }
        resolve(true);
      } catch (err) {
        console.log(err)
        resolve(true);
      }
    });

  }
  getVideoPlay(data: any, id: string): any {
    let arrResult: any = [];
    let t = Date.parse(this.currentDatePick + ' ' + this.currentTimePick + ':' + '00');
    let s = [];
    data.forEach(d => {
      if (d.ccid === id)
        s.push(d.start_time);
    })
    s.push(t);
    s.sort((a, b) => a - b);
    //Tìm index của h chọn trong mảng s, lấy ra video liền trước hoặc liền sau so với h chọn.
    let idx = s.indexOf(t);
    let idxBefore = s[idx - 1];
    let idxAfter = s[idx + 1];
    let so1 = Math.abs(t - idxBefore);
    let so2 = Math.abs(idxAfter - t);
    if (so1 < 3600000 && so2 < 3600000) {
      let num1 = Math.abs(idx - idxBefore);
      let num2 = Math.abs(idxAfter - idx);
      if (idxBefore !== undefined && idxAfter !== undefined) {
        if (num1 < num2) {
          arrResult = data.filter(d => d.start_time === idxBefore);
        } else {
          arrResult = data.filter(d => d.start_time === idxAfter);
        }
      } else if (idxBefore !== undefined && idxAfter == undefined) {
        arrResult = data.filter(d => d.start_time === idxBefore);
      } else if (idxBefore == undefined && idxAfter !== undefined) {
        arrResult = data.filter(d => d.start_time === idxAfter);
      } else {
        arrResult = [];
      }
    } else if (so1 < 3600000 && (so2 > 3600000 || Number.isNaN(so2))) {
      arrResult = data.filter(d => d.start_time === idxBefore);
    } else if ((so1 > 3600000 || Number.isNaN(so1)) && so2 < 3600000) {
      arrResult = data.filter(d => d.start_time === idxAfter);

    } else
      arrResult = [];
    return arrResult;
  }
  private processListCamera(lst: any, id: string, idx: number) {
    // let tArray = [];
    if (lst.length > 0) {
      let mang = [];
      let result = [];
      let tam = localStorage.getItem(CACHE_CAM_LIST);
      if (tam == null) {
        this.arrCacheFileVideo[idx] = lst;
        localStorage.setItem(CACHE_CAM_LIST, JSON.stringify(this.arrCacheFileVideo));
      }
      else {
        mang = JSON.parse(tam);
        let t = mang[idx];
        var u: any;
        if (t) {
          u = t.filter(d => d.ccid === this.arrTemp[idx].ccid);
          result = u.concat(lst);
          this.arrCacheFileVideo[idx] = result.reduce((unique, o) => {
            if (!unique.some(obj => obj.video_id === o.video_id && obj.ccid === o.ccid)) {
              unique.push(o);
            }
            return unique;
          }, []);
        } else
          this.arrCacheFileVideo[idx] = lst;
        localStorage.setItem(CACHE_CAM_LIST, JSON.stringify(this.arrCacheFileVideo));
      }
    }
    this.convertDateToHours(this.arrCacheFileVideo[idx], id, idx);
  }

  public refreshFileVideoList(cameraId: string, videoId: string) {
    return new Promise(async resolve => {
      this.linkVideoCam = '';
      try {
        const res = await this.apivideolist.getPlaybackLink(cameraId, videoId);
        if (res.data.length > 0) {
          this.linkVideoCam = res.data;
        }
        else
          this.linkVideoCam = '';
        resolve(true);
        return true;

      } catch (err) {
        console.log(err);
        resolve(true);
        return false;
      }
    });
  }
  EventBtnGroup() {
    this.subscription.push(this.ser.subscribe("eventBtnGroup", str => {
      switch (str) {
        case 'Play':
          this.onPlay();
          break;
        case 'Pause':
          this.onPause();
          break;
        case 'Remove':
          this.onRemoveVideo();
          break;
        case 'Forward':
          this.onForward();
          break;
        case 'Reverse':
          this.onReverse();
          break;
      }
    }))
  }
  ReceiveData() {
    this.subscription.push(this.ser.subscribe('Layout', msg => {
      this.sharedData = msg
      this.onClearPreset();
      this.GridData(this.sharedData);
    }));
  }
  onClearPreset() {
    this.playerConfig = [];
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.changedOptions();

  }
  GridData(datashare: share_layoutConfigCam) {
    // console.log('datashare', datashare);
    this.playerConfig = [];
    this.arrCamList = [];
    this.options.maxCols = datashare.cols;
    this.options.maxRows = datashare.rows;
    this.dashboard = datashare.dashboard;

    for (let i = 0; i < this.dashboard.length; i++) {
      if (!('id' in this.dashboard[i]))
        this.dashboard[i].id = i;
    }
    if (datashare.playerConfig.length > 0)
      datashare.playerConfig.forEach(d => {
        setTimeout(() => {
          this.playerConfig.push(d)
        }, 100);
      });
    else {
      this.playerConfig = Array(this.dashboard.length).fill('');
      this.pl = Array(this.dashboard.length).fill('');
      this.indexSpin = Array(this.dashboard.length).fill('');
      this.serverIdList = Array(this.dashboard.length).fill('');
      this.arrCacheFileVideo = Array(this.dashboard.length).fill('');
      this.arrTemp = Array(this.dashboard.length).fill('');
      this.arrInterval = Array(this.dashboard.length).fill(false);
      for (let i = 0; i <= this.dashboard.length; i++) {
        if (i == 0) {
          this.arrCamList.push({ value: i, text: '---Tất cả---' });
        } else
          this.arrCamList.push({ value: i, text: 'Khung ' + i });
      }
    }
    this.changedOptions();
  }
  ReceivePreset() {
    this.subscription.push(this.ser.subscribe("transferDataPreset", msg => {
    }));
  }
  GridResize() {
    this.subscription.push(this.ser.subscribe('resizeSignalPlayBack', d => {
      setTimeout(() => {
        this.refresh_size();
      }, 200);
    }))

  }
  refresh_size() {
    if (this.options.api) {
      this.options.api.resize();
    }
    this.changedOptions();
  }
  GridDefault() {
    this.arrCamList = [];
    this.options.maxCols = 2;
    this.options.maxRows = 2;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0, id: 0 },
      { cols: 1, rows: 1, y: 0, x: 1, id: 1 },
      { cols: 1, rows: 1, y: 1, x: 0, id: 2 },
      { cols: 1, rows: 1, y: 1, x: 1, id: 3 }
    ];
    this.playerConfig = Array(this.dashboard.length).fill('');
    this.pl = Array(this.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.indexSpin = Array(this.dashboard.length).fill('');
    this.serverIdList = Array(this.dashboard.length).fill('');
    this.arrCacheFileVideo = Array(this.dashboard.length).fill('');
    this.arrTemp = Array(this.dashboard.length).fill('');
    this.arrInterval = Array(this.dashboard.length).fill(false);
    for (let i = 0; i <= this.dashboard.length; i++) {
      if (i == 0) {
        this.arrCamList.push({ value: i, text: '---Tất cả---' });
      } else
        this.arrCamList.push({ value: i, text: 'Khung ' + i });
    }
    setTimeout(() => {
      this.refresh_size();
    }, 200);

    this.changedOptions();
  }
  changedOptions() {
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }
  isMode(index) {
    if (this.modeHLS[index] === 'H264')
      return true;
    else
      return false;
  }
  drop(ev, target) {
    ev.preventDefault();
    let item = JSON.parse(ev.dataTransfer.getData("item"));
    this.serverIdList[target.idx] = item.serverId;
    let dup = item.duplicate;
    const t = this.selectedService(item);
    if (t.e !== undefined) {
      item = item.input[t.b];
      this.checkAndAddPlayer(item, target.idx, t.e, dup);
    } else
      this.ser.showWarn('Camera chưa ghi file!');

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
        //  c = d.service[idx].dichvu;
        e = d.service.filter(s => s.selected === true && s.locked == false);
      }
    })

    return { a: a, b: b, c: c, e: e == undefined ? e : e[0] };
  }
  async addItem(item, index, dv, dup) {
    this.indexSpin[index] = true;
    // this.spinnerVisible = true;
    try {
      let Id = item.cameraId;
      let dv_codec_playback = null;
      item.output.forEach(out => {
        if (out['file'] != null && out['file'].enable == 1)
          dv_codec_playback = out['file'].config.codec;
      });
      if (this.isNewItem(item, dup)) {
        await this.refreshFileCamList(Id, index, this.currentTimePick, 0);
        if (typeof this.FileCamList !== undefined && this.FileCamList !== null && this.FileCamList.video_id !== undefined) {
          await this.refreshFileVideoList(Id, this.FileCamList.video_id);
          if (this.linkVideoCam !== '') {
            if (this.playerConfig[index] === '') {
              this.playerConfig[index] = {
                url: this.linkVideoCam, //this.arrLiveStreams[this.idx], //          //api/cameras/status?orgId=superorg
                videoID: item.cameraId + '_' + index,      //api/cameras/all?orgId=superorg
                videoName: item.cameraId,    //api/cameras/all?orgId=superorg
                isPlayback: true,  //false
                autoPlay: true,    //false
                autoRestart: true, //false
                service: 'FILE',      //hls
                isPTZ: false,
                codec: dv_codec_playback != null ? dv_codec_playback : dv.codec,// == undefined ? 'H264' : item.output.file.config.codec,
                start_time: this.FileCamList.start_time,
                end_time: this.FileCamList.end_time
              };
              this.dataPlayer[index] = item
              this.ser.transferData('playersStatus', this.dataPlayer);
              this.pl[index] = { 'videoID': item.cameraId, 'index': index, 'url_download': this.FileCamList.url_download_full, codec: dv.codec == undefined ? 'H264' : dv.codec };
              // this.initTimeInterval(this.uniqueArray, item.cameraId, index);
            } else
              this.ser.showInfo("Layout đã có camera !");

            this.getHashCode(Id, index, this.FileCamList.url_download_full, dv.codec);
          }
        }
        else {
          this.ser.showInfo('Không có file của camera: ' + item.cameraId);
        }
      } else {
        this.ser.showInfo("Camera đã được thêm vào dashboard");
      }
    } catch (error) {
      console.log(error)
    }
    this.indexSpin[index] = false;

  }
  async getHashCode(cameraId: string, index: number, url: string, codec: string) {
    try {
      const res = await this.apivideolist.getHashKey(this.serverIdList[index]);
      if (res.data) {
        const url_t = url + res.data.data.coreData.extend_link;
        this.pl[index] = { 'videoID': cameraId, 'index': index, 'url_download': url_t, codec: codec == undefined ? 'H264' : codec };
      }
      else
        this.linkVideoCam = '';

    } catch (err) {
      console.log(err)
    }
  }
  isNewItem(newItem, dup): boolean {
    let isNew = true;
    if (!dup) {
      if (this.chkItemArrEmpty(this.playerConfig)) {
        this.playerConfig.forEach((item: any) => {
          if (isNew == true && item.videoName == newItem.cameraId) {
            isNew = false;
          }
        });
      }
    } else {
      if (this.chkItemArrEmpty(this.playerConfig)) {
      }
    }
    return isNew;
  }
  private async getVideoFileChange(cam: any, index: number) {
    this.indexSpin[index] = true;
    this.getConfigCamera(cam, index);

  }
  private async getConfigCamera(cam: any, index: number) {
    this.playerConfig[index] = '';
    await this.refreshFileCamList(cam.videoID, index, this.currentTimePick, 0);
    if (this.FileCamList.length !== 0) {
      await this.refreshFileVideoList(cam.videoID, this.FileCamList.video_id);
      if (this.linkVideoCam !== '') {
        this.playerConfig[index] = {
          url: this.linkVideoCam, //this.arrLiveStreams[this.idx], //          //api/cameras/status?orgId=superorg
          videoID: cam.videoID + '_' + index,      //api/cameras/all?orgId=superorg
          videoName: cam.videoID,    //api/cameras/all?orgId=superorg
          isPlayback: true,  //false
          autoPlay: true,    //false
          autoRestart: true, //false
          service: 'FILE',      //hls
          isPTZ: false,
          codec: cam.codec,
          start_time: this.FileCamList.start_time,
          end_time: this.FileCamList.end_time
        };
        this.pl[index] = { 'videoID': cam.videoID, 'index': index, 'url_download': this.FileCamList.url_download_full, 'codec': cam.codec };
      }
      this.getHashCode(cam.videoID, index, this.FileCamList.url_download_full, cam.codec);
    }
    else {
      let tam = { 'videoID': cam.videoID, 'index': index };
      this.strAlarm.push(tam);
      this.ser.showInfo('Camera không có file camera: ' + cam.videoID)
    }
    // this.spinnerVisible = false;
    this.indexSpin[index] = false;
    // }
  }
  allowDrop(ev, idx) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "copy"
    this.idx = '';
    this.idx = idx;
  }
  allow_Drop(ev) {
    ev.preventDefault();
  }
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }
  onPlay(): void {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      if (this.layoutNumber > 0) {
        if (this.playerConfig[this.layoutNumber - 1] !== '') {
          if (this.modeHLS[this.layoutNumber - 1] == 'H264') {
            this.camToPlayOrPause(this.listOfPlayersJS, this.playerConfig[this.layoutNumber - 1], 'Play', this.layoutNumber - 1);
          } else {
            this.camToPlayOrPause(this.listOfPlayers, this.playerConfig[this.layoutNumber - 1], 'Play', this.layoutNumber - 1);
          }
        } else
          this.ser.showInfo('Layout không có camera ');
      } else {
        this.playerConfig.forEach((d, idx) => {
          if (this.modeHLS[idx] == 'H264') {
            this.camToPlayOrPause(this.listOfPlayersJS, d, 'Play', idx);
          } else {
            this.camToPlayOrPause(this.listOfPlayers, d, 'Play', idx);
          }
        })
      }
    } else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
  }
  onPause(): void {
    this.isPlayClick = false;
    if (this.chkItemArrEmpty(this.playerConfig)) {
      if (this.layoutNumber > 0) {
        if (this.playerConfig[this.layoutNumber - 1] !== '') {
          if (this.modeHLS[this.layoutNumber - 1] == 'H264') {
            this.camToPlayOrPause(this.listOfPlayersJS, this.playerConfig[this.layoutNumber - 1], 'Pause', this.layoutNumber - 1);
          } else {
            this.camToPlayOrPause(this.listOfPlayers, this.playerConfig[this.layoutNumber - 1], 'Pause', this.layoutNumber - 1);
          }
        } else
          this.ser.showInfo('Layout không có camera ');
      } else {
        this.playerConfig.forEach((d, idx) => {
          if (this.modeHLS[idx] == 'H264') {
            this.camToPlayOrPause(this.listOfPlayersJS, d, 'Pause', idx);
          } else {
            this.camToPlayOrPause(this.listOfPlayers, d, 'Pause', idx);
          }
        })
      }
    } else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
  }
  onForward(): void {

    if (this.chkItemArrEmpty(this.playerConfig)) {
      if (this.layoutNumber > 0) {
        if (this.playerConfig[this.layoutNumber - 1] !== '') {
          if (this.modeHLS[this.layoutNumber - 1] == 'H264') {
            this.camToForwardReverse(this.listOfPlayersJS, this.playerConfig[this.layoutNumber - 1], 'Forward');
          } else {
            this.camToForwardReverse(this.listOfPlayers, this.playerConfig[this.layoutNumber - 1], 'Forward');
          }
        } else
          this.ser.showInfo('Layout không có camera ');
      } else {
        this.playerConfig.forEach((d, idx) => {
          if (d !== '') {
            if (this.modeHLS[idx] == 'H264') {
              this.camToForwardReverse(this.listOfPlayersJS, d, 'Forward');
            } else {
              this.camToForwardReverse(this.listOfPlayers, d, 'Forward');
            }
          }
        })
      }
    } else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
  }
  onReverse(): void {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      if (this.layoutNumber > 0) {
        if (this.playerConfig[this.layoutNumber - 1] !== '') {
          if (this.modeHLS[this.layoutNumber - 1] == 'H264') {
            this.camToForwardReverse(this.listOfPlayersJS, this.playerConfig[this.layoutNumber - 1], 'Reverse');
          } else {
            this.camToForwardReverse(this.listOfPlayers, this.playerConfig[this.layoutNumber - 1], 'Reverse');
          }
        } else
          this.ser.showInfo('Layout không có camera ');
      } else {
        this.playerConfig.forEach((d, idx) => {
          if (this.modeHLS[idx] == 'H264') {
            this.camToForwardReverse(this.listOfPlayersJS, d, 'Reverse');
          } else {
            this.camToForwardReverse(this.listOfPlayers, d, 'Reverse');
          }
        })
      }
    } else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
  }
  onPlayClick(date: number): void {
  }
  camToForwardReverse(listCam: any, d: any, option: string) {
    listCam.forEach(player => {
      if (player['config'].videoID === d.videoID) {
        if (!player.getPlayerStatus()) {
          let testTime = player.getCurrentTime();
          if (option == 'Forward') {
            if (this.STEP_TIME + testTime < (d.end_time - d.start_time) * 0.001) {
              player.seekTime(this.STEP_TIME + testTime);
            } else
              testTime = 0;
          } else {
            if (testTime - this.STEP_TIME > this.STEP_TIME) {
              player.seekTime(testTime - this.STEP_TIME);
            } else
              testTime = 0;
          }

        } else {
          this.ser.showInfo("Camera chưa được kích hoạt!");
        }
      }
    })

  }
  camToPlayOrPause(listPlayer: any, d: any, option: string, idx: number) {
    listPlayer.forEach(player => {
      if (player['config'].videoID === d.videoID) {
        if (!player.getPlayerStatus()) {
          if (option == 'Play')
            player.playVideo();
          else if (option == 'Pause')
            player.pauseVideo();
          else {
            player.pauseVideo();
            this.rmClick(idx);
          }
        }
      }
    });
  }
  selectedTime(date: any): void {
    this.playTime = date.value;
  }
  onRemoveVideo(): void {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      if (this.layoutNumber > 0) {
        if (this.playerConfig[this.layoutNumber - 1] !== '') {
          if (this.modeHLS[this.layoutNumber - 1] == 'H264') {
            this.camToPlayOrPause(this.listOfPlayersJS, this.playerConfig[this.layoutNumber - 1], 'Remove', this.layoutNumber - 1);
          } else {
            this.camToPlayOrPause(this.listOfPlayers, this.playerConfig[this.layoutNumber - 1], 'Remove', this.layoutNumber - 1);
          }
        } else
          this.ser.showInfo('Layout không có camera ');
      } else {
        this.playerConfig.forEach((d, idx) => {
          if (this.modeHLS[idx] == 'H264') {
            this.camToPlayOrPause(this.listOfPlayersJS, d, 'Remove', idx);
          } else {
            this.camToPlayOrPause(this.listOfPlayers, d, 'Remove', idx);
          }
        })
      }

    }
    else {
      if (this.chkItemArrEmpty(this.pl)) {
        this.pl.forEach((d, idx) => {
          this.rmClick(idx);
        });
      } else
        this.ser.showInfo("Camera chưa được thêm vào dashboard");
    }
  }
  onDragStart(): void {
  }
  async onFiredata(e) {
    this.currentDatePick = '';
    this.currentTimePick = ''
    this.currentDatePick = e.currentDatePick;
    this.currentTimePick = e.currentTimePick;
    // this.currDate = Date.parse(e.currentDatePick + ' ' + e.currentTimePick + ':00');
    // this.endDate = Date.parse(e.currentDatePick + ' ' + '23:59:00');
    if (!this.isInKillingProcess) {
      this.strAlarm = [];
      this.processNewData(e.khung);

    }
    else {
      this.isInKillingProcess = false;
    }
  }
  async getlayoutNum(e) {
    this.layoutNumber = parseInt(e.khung);
  }
  private async processNewData(layoutCam: number) {
    let oldTimePick = '' + this.currentTimePick;
    let oldDatePick = '' + this.currentDatePick;
    let doneInitializing = 0
    this.isInKillingProcess = true;
    if (this.chkItemArrEmpty(this.playerConfig)) {
      let listOfPlayerToKill = [];
      this.listOfPlayersJS.forEach((player, index) => {
        if (layoutCam == 0) {
          listOfPlayerToKill.push(player.killPlayer());
        } else {
          if (this.playerConfig[layoutCam - 1] !== undefined) {
            if (player['config'].videoID === this.playerConfig[layoutCam - 1].videoID)
              listOfPlayerToKill.push(player.killPlayer());
          }
        }
      });
      if (listOfPlayerToKill.length > 0) {
        Promise.all(listOfPlayerToKill).then(async tes => {
          doneInitializing = await this.onProcessChangePlayer(oldTimePick, oldDatePick, doneInitializing, layoutCam);
          //  this.onShowAlarm();
          if (doneInitializing === 0) {
            this.isInKillingProcess = false;
            if (oldDatePick !== this.currentDatePick || oldTimePick !== this.currentTimePick)
              this.processNewData(layoutCam);
          }
        })
      }
      else {
        this.ser.showInfo('Layout không có camera');
        if (doneInitializing === 0) {
          this.isInKillingProcess = false;
          if (oldDatePick !== this.currentDatePick || oldTimePick !== this.currentTimePick)
            this.processNewData(layoutCam);
        }
      }
    }
    else {
      if (this.chkItemArrEmpty(this.pl)) {
        doneInitializing = this.onProcessChangePlayer(oldTimePick, oldDatePick, doneInitializing, layoutCam);
      }
      if (doneInitializing == 0) {
        this.isInKillingProcess = false;
        if (oldDatePick !== this.currentDatePick || oldTimePick !== this.currentTimePick)
          this.processNewData(layoutCam);
      }
      //  this.onShowAlarm();
    }
  }
  onProcessChangePlayer(oldTimePick: string, oldDatePick: string, doneInitializing: number, layoutCam: number) {
    if (layoutCam > 0) {
      // if (this.pl[layoutCam - 1].videoID !== undefined) {
      doneInitializing++;
      this.getVideoFileChange(this.pl[layoutCam - 1], layoutCam - 1).then(res => {
        // this.onProcessChangePlayer(res, d.videoID, idx);
        this.onShowAlarm();
        if (this.FileCamList !== null)
          this.refreshBtnResize(this.pl[layoutCam - 1].videoID, layoutCam - 1);
        doneInitializing--
        if (doneInitializing == 0) {
          setTimeout(() => {
            this.isInKillingProcess = false;
            if (oldDatePick != this.currentDatePick || oldTimePick != this.currentTimePick)
              this.processNewData(layoutCam);
          }, 500);
        }
      });

    } else {
      this.pl.forEach((d, idx) => {
        if ((d !== null || d !== '') && d.videoID !== undefined) {
          doneInitializing++
          // if(layoutCam - 1 === idx){}
          this.getVideoFileChange(d, idx).then(res => {
            // this.onProcessChangePlayer(res, d.videoID, idx);
            this.onShowAlarm();
            if (this.FileCamList !== null)
              this.refreshBtnResize(d.videoID, idx);
            doneInitializing--
            if (doneInitializing == 0) {
              setTimeout(() => {
                this.isInKillingProcess = false;
                if (oldDatePick != this.currentDatePick || oldTimePick != this.currentTimePick)
                  this.processNewData(layoutCam);
              }, 500);
            }
          });
        }
      })
    }
    return doneInitializing;
  }
  onShowAlarm() {
    if (this.strAlarm.length > 0) {
      if (this.countTheObjects(this.pl) === this.strAlarm.length) {
        this.strAlarm.sort((a, b) => a.index - b.index);
        let result = this.strAlarm.map(a => a.videoID).toString(); // chuyển sang array
        this.ser.showInfo('Không có file camera: ' + result);
      } else {
        if (this.countTheObjects(this.playerConfig) === this.strAlarm.length) {
          this.strAlarm.sort((a, b) => a.index - b.index);
          let result = this.strAlarm.map(a => a.videoID).toString(); // chuyển sang array
          this.ser.showInfo('Không có file camera: ' + result);
        }
      }
    }
  }
  countTheObjects(arr) {
    let count = 0;
    arr.forEach(e => {
      if (typeof e === "object" && e !== null) {
        count++;
      }
    });
    return count;
  }

  padTo2Digits(num): string {
    return num.toString().padStart(2, '0');
  }

  formatDate(date): string {
    return [
      date.getFullYear(),
      this.month2digits(date.getMonth() + 1),
      this.month2digits(date.getDate()),
    ].join('-');
  }
  formatTime(date): string {
    return [
      date.getHours(),
      date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()].join(':')
    //  date.getSeconds() === '' ? '00' : date.getSeconds() == 0 ? '00' : date.getSeconds()].join(':')
  }
  formatDateTime(date): string {
    return [
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate(),
      date.getHours(),
      date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes(),
      date.getSeconds() === '' ? '00' : date.getSeconds() == 0 ? '00' : date.getSeconds()].join(',')
  }
  month2digits(month): string {
    return (month < 10 ? '0' : '') + month;
  }
  getTimeAsNumberOfMinutes(time): number {
    var timeParts = time.split(":");
    var timeInMinutes = (timeParts[0] * 60) + timeParts[1];
    return Number(timeInMinutes);
  }
  getCompareTwoDate(date1: number, date2: number): boolean {
    let t1 = date1;
    let t2 = date2;
    if (t1 === t2)
      return true;
    else
      return false;
  }
  getCompareTwoTimes(time1: any, time2: any): number {
    let t1 = time1.split(":");
    var t2 = time2.split(":");
    let toTalSeconds1 = parseInt(t1[0]) * 3600 + parseInt(t1[1]) * 60;
    let toTalSeconds2 = parseInt(t2[0]) * 3600 + parseInt(t2[1]) * 60;
    if (toTalSeconds1 === toTalSeconds2)
      return 0;
    else if (toTalSeconds1 > toTalSeconds2)
      return 1;
    else
      return -1;
  }
  getCompareTwoTimesStepTime(time1: any, time2: any): number {
    let t1 = time1.split(":");
    var t2 = time2.split(":");
    let toTalSeconds1 = parseInt(t1[0]) * 3600 + parseInt(t1[1]) * 60;
    let toTalSeconds2 = parseInt(t2[0]) * 3600 + parseInt(t2[1]) * 60;
    if (toTalSeconds1 === toTalSeconds2)
      return 0;
    else if (toTalSeconds1 > toTalSeconds2)
      return 1;
    else
      return -1;
  }
  getTimesToNumber(time1: any, step: number): number {
    let t1 = time1.split(":");
    return parseInt(t1[0]) * 3600 + (parseInt(t1[1]) + step) * 60;

  }
  getTimeFromDate(dat: Date): string {
    return dat.toLocaleTimeString('it-IT');
  }
  getDateWithowTimeFromDate(n: number): number {
    let tam = new Date(n);
    let t = new Date(tam.getFullYear(), tam.getMonth(), tam.getDate());
    return Date.parse(this.formatDate(t));

  }
  rmClick(index) {
    if (index > -1) {
      this.playerConfig[index] = '';
      this.pl[index] = '';
      this.indexSpin[index] = '';
      this.serverIdList[index] = '';
      this.arrCacheFileVideo[index] = '';
      this.arrTemp[index] = '';
      this.removeFileVideoCache(index);
      this.arrInterval[index] = false;
      this.dataPlayer.splice(index, 1);
      this.ser.transferData('playersStatus', this.dataPlayer);
    }

  }
  genQrCode(index) {
    if (index > -1) {
      let tam = this.playerConfig[index];

      const dialogRef = this._clrDialogService.open(QrCodeComponent, { data: { content: 'true', data: tam, url: tam.url } });
      dialogRef.afterClosed().subscribe(result => {
        this.dialogResult = result;
      });
    }


  }
  chkItemArrEmpty(arr): boolean {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== '')
        return true;
    }
    return false;

  }
  public async refreshBtnResize(cameraId: string, idx) {
    let camId = cameraId + '_' + idx;
    let t = camId + '-player';
    this.box = this.grdCam.first.nativeElement;
    setTimeout(() => {
      let tam = this.box.getElementsByClassName(t)[0];
      let tam1 = this.box.getElementsByClassName(camId + '-player-zoom-btns');
      let tam2 = this.box.getElementsByClassName(camId + '-player-codec-txt');
      let motion = this.box.getElementsByClassName(camId + '-player-motionBtn');
      // console.log('box', cameraId, tam);
      if (tam !== undefined) {
        // console.log('height', tam.offsetHeight);
        if (tam.offsetHeight < 81) {
          tam1[0].setAttribute('style', 'height:40%; width:20px; top:20%');
          tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
          motion[0].setAttribute('style', 'height:15px; width:15px; top:53% ;padding-top: 5px;padding-bottom: 5px;');
        } else if (tam.offsetHeight < 98 && tam.offsetHeight >= 81) {
          tam1[0].setAttribute('style', 'height:40%; width:20px; top:28%');
          tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
          motion[0].setAttribute('style', 'height:20px; width:20px; top:76% ;padding-top: 5px;padding-bottom: 5px;');
        } else if (tam.offsetHeight < 105 && tam.offsetHeight >= 98) {
          tam1[0].setAttribute('style', 'height:45%; width:20px; top:30%');
          tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
          motion[0].setAttribute('style', 'height:20px; width:20px; top:75% ;padding-top: 5px;padding-bottom: 5px;');
        } else if (tam.offsetHeight < 174 && tam.offsetHeight >= 105) {
          tam1[0].setAttribute('style', 'height:30%; width:20px; top:30%');
          tam2[0].setAttribute('style', 'top: 18%; font-size: 0.9em;');
          motion[0].setAttribute('style', 'height:23px; width:23px; top:72% ;padding-top: 5px;padding-bottom: 5px;');
        } else if (tam.offsetHeight < 262 && tam.offsetHeight >= 174) {
          tam1[0].setAttribute('style', 'height:24%; width:23px; top:20%');
          tam2[0].setAttribute('style', 'top: 12%; font-size: 1em;');
          motion[0].setAttribute('style', 'height:22px; width:22px; top:48%; padding-top: 5px;padding-bottom: 5px;');
        } else if (tam.offsetHeight < 349 && tam.offsetHeight >= 262) {
          tam1[0].setAttribute('style', 'height:22%; width:25px; top: 18%');
          tam2[0].setAttribute('style', 'top: 10%;');
          motion[0].setAttribute('style', 'height:25px; width:25px; top:45%;padding-top: 5px;padding-bottom: 5px; ');
        } else if (tam.offsetHeight < 525 && tam.offsetHeight >= 349) {
          tam1[0].setAttribute('style', 'height:16%; width:25px; top:15%');
          tam2[0].setAttribute('style', 'top:8%');
          motion[0].setAttribute('style', 'height:25px; width:25px; top:35% ;padding-top: 5px;padding-bottom: 5px;');
        } else if (tam.offsetHeight < 650 && tam.offsetHeight >= 525) {
          tam1[0].setAttribute('style', 'height:13%; width:25px; top:15%');
          tam2[0].setAttribute('style', 'top:6%');
          motion[0].setAttribute('style', 'height:25px; width:25px; top:30% ;padding-top: 5px;padding-bottom: 5px;');
        } else if (tam.offsetHeight >= 650) {
          tam1[0].setAttribute('style', 'height:9%; width:25px; top:9%');
          tam2[0].setAttribute('style', 'top:5%;');
          motion[0].setAttribute('style', 'height:25px; width:25px; top:20% ;padding-top: 5px;padding-bottom: 5px;');
        }
      }
    }, 100);
  }
  onfullScreen(e: any) {
    this.refreshBtnResize(e.id.split('_')[0], e.id.split('_')[1]);
  }
  async ondownloadVideo(e: any) {
    let obj = this.pl.find(o => o.videoID === e);
    const link = this.renderer.createElement('a');
    link.setAttribute('target', '_blank');
    link.setAttribute('href', obj.url_download);
    link.setAttribute('download', e + '.mp4');
    link.click();
    link.remove();
    //}
  }
  private convertDateToHours(data: any, id: string, idx: number) {
    let arrTime = [];
    this.uniqueArray = [];
    if (data.length > 0) {
      data.forEach(d => {
        let t = new Date(d.start_time)
        let time = t.getHours();
        arrTime.push(time);
      })
      this.uniqueArray = arrTime.filter(function (item, pos, self) {
        return self.indexOf(item) == pos;
      });
    }
    if (this.layoutNumber === idx + 1 && this.layoutNumber > 0) {
      this.ser.transferData('arrPlayerTime', this.uniqueArray);
    }
    if (this.arrInterval[idx] == false) {
      this.initTimeInterval(this.uniqueArray, id, idx);
    }
  }
  initTimeInterval(arr_Hours: any, Id: string, idx: number) {
    clearInterval(this.intervalTimer);
    let currDate = new Date().getHours();
    let tam = [];
    for (let i = 1; i <= currDate; i++) {
      if (!arr_Hours.includes(i)) {
        tam.push(i);
      }
    }
    this.timeLeft = tam.length;
    this.intervalTimer = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLine = true;
        this.getFileVideoBackend(tam[this.timeLeft - 1], Id, idx);
        this.timeLeft--;
        console.log(tam[this.timeLeft - 1]);
      }
      else {
        this.timeLine = false;
        clearInterval(this.intervalTimer);
        return;
      }
    }, 1500);
    this.arrInterval[idx] = true;
  }
  getFileVideoBackend(hrs: number, id: string, idx: number) {
    this.getFileVideoList(id, (hrs + 1).toString(), hrs.toString(), idx);
  }
  testStatus() {
    this.listOfPlayers.forEach(player => {
      this.playerConfig.forEach(d => {
        if (player['config'].videoID === d.videoID) {
        }
      })
    });
  }
  stopVideo() {
    if (this.listOfPlayersJS.length > 0) {
      this.listOfPlayersJS.forEach(player => {
        // this.playerConfig.forEach((d, idx) => {
        player.killPlayer();
        // })
      })
    }
    if (this.listOfPlayers.length > 0) {
      this.listOfPlayers.forEach(player => {
        // this.playerConfig.forEach((d, idx) => {
        player.killPlayer();
        // })
      })
    }
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getChangeVideoFile(result.index, s, result.data);
      }

    });
  }
  async getChangeVideoFile(index: number, cam: any, videoList: any) {
    this.playerConfig[index] = '';
    await this.refreshFileVideoList(cam.videoName, videoList.video_id);
    if (this.linkVideoCam !== '') {
      this.playerConfig[index] = {
        url: this.linkVideoCam, //this.arrLiveStreams[this.idx], //          //api/cameras/status?orgId=superorg
        videoID: cam.videoName + '_' + index,      //api/cameras/all?orgId=superorg
        videoName: cam.videoName,    //api/cameras/all?orgId=superorg
        isPlayback: true,  //false
        autoPlay: true,    //false
        autoRestart: true, //false
        service: 'FILE',      //hls
        isPTZ: false,
        codec: cam.codec,
        start_time: videoList.start_time,
        end_time: videoList.end_time
      };
      this.pl[index] = { 'videoID': cam.videoName, 'index': index, 'url_download': videoList.url_download_full, 'codec': cam.codec };
    }
    this.getHashCode(cam.videoName, index, videoList.url_download_full, cam.codec);
  }
  addTimesToDay(time: Date, hourAdd: number) {
    return new Date(time).setHours(time.getHours() + hourAdd);
  }
  public getFileVideoList(Id: string, currentTimeEnd: string, currentTimeStart: string, idx: number) {
    return new Promise(async resolve => {
      try {
        let endTime_ = this.addTimesToDay(new Date(this.currentDatePick + ' ' + currentTimeEnd + ':' + '00'), 0);
        let startTime_ = this.addTimesToDay(new Date(this.currentDatePick + ' ' + currentTimeStart + ':' + '00'), - 0);
        const res = await this.apivideolist.searchVideo(Id, null, null, startTime_, endTime_);
        if (res.code === 1 && res.data.length > 0) {
          this.processListCamera(res.data, Id, idx);
        }
        resolve(true);
      } catch (err) {
        this.ser.showError('Lỗi load data cam - ' + Id + ': ' + err);   // this.FileCamList = null;
        resolve(true);
      }
      // this.loading = false;
    });

  }
  removeFileVideoCache(idx: number) {
    if (this.arrTemp[idx] == '') {
      let tam = JSON.parse(localStorage.getItem(CACHE_CAM_LIST));
      tam[idx] = '';
      localStorage.setItem(CACHE_CAM_LIST, JSON.stringify(tam));

    }

  }
  getListFileVideo(idx: number) {
    this.openDialog(ListfilevideoComponent, this.playerConfig[idx]);
  }
}
