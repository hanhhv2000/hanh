import { Component, ElementRef, Input, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { GridsterConfig, GridsterItem, GridType } from 'angular-gridster2';
import { Observable, Subscription, throwError } from 'rxjs';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';
import { resize_scr, share_layoutConfigCam, spiner_sig } from '../../share-data';
import { ShareDataService } from '../../share-data.service';
import { VideoCellType } from 'ngx-video-timeline/lib/timeline.component';
import { ApiService } from 'src/app/services/api.service';
//import * as dayjs from 'dayjs';
import { IvmsplayerComponent } from 'src/app/utilities/ivmsplayer/ivmsplayer.component';
import { PlaybackTimelineComponent } from 'src/app/utilities/playback-timeline/playback-timeline.component';
import { isPrefixedOrSuffixedBy } from '@cds/core/internal';
import { IvmsplayerVideoJSComponent } from 'src/app/utilities/ivmsplayer_videojs/ivmsplayer_videojs.component';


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
  spinnerVisible = false
  isInKillingProcess = false;
  // color of canvas backgraound
  // @Input() bgColor: string;
  dashboard: Array<GridsterItem> = [];
  playerConfig: any = [];
  default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  //styles: Style[] = [];
  selectedStyle: string;
  rb_value: number;
  downloadingFile: boolean = true;
  sig_resize: resize_scr;
  camList: any = [];
  idx: any;
  sharedData: share_layoutConfigCam = null;
  private subscription: Subscription;
  resize: resize_scr;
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
  videoCells: VideoCellType[];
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
    private ccid: CamStatusManagerService,
    private video: ShareDataService,
    private apivideolist: ApiService,
    private renderer: Renderer2

  ) {
    this.speed = 1;
    this.isPlayClick = false;
    this.canvasHeight = 80;
    this.startTimeThreshold = new Date();
    this.endTimeThreshold = new Date(new Date().getTime() + (3 * 3600 * 1000));
    this.videoCells = [];
    this.playTime = new Date();
    this.bgColor = 'white';

  }
  ngOnInit() {

  }
  ngAfterViewInit() {
    // this.refresh_size();
    this.ReceiveData();
    this.GridDefault();
    this.GridResize();
    this.EventBtnGroup();
    this.receiveCamDoubleClick();
    this.ser.transferData('playersStatus', '');
    // this.ser.transferData('playback', true);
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
    this.subscription = this.ser.subscribe('sendCamDoubleClick', d => {
      this.chkEmptyLayout(JSON.parse(d));
    })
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
  checkAndAddPlayer(item, index, d) {
    this.modeHLS[index] = d.codec;
    // console.log('Kiem tra codec ----------------------------', item, d, this.modeHLS[index])
    this.addItem(item, index, d);
    this.refreshBtnResize(item.cameraId);
  }
  public refreshFileCamList(Id: string) {
    this.FileCamList = [];
    return new Promise(async resolve => {
      try {
        const res = await this.apivideolist.searchVideo(Id, null, null, Date.parse(this.currentDatePick + ' 00:00:00'), this.endDate);
        //  console.log('Tìm kiếm videos', res)
        if (res.code === 1 && res.data.length > 0) {
          //Chọn ra các khung giờ có file và tô màu timeline.
          this.convertDateToHours(res.data);

          //Thời gian search hiện tại (ko phải chỉ theo ngày)
          let t = Date.parse(this.currentDatePick + ' ' + this.currentTimePick + ':' + '00');
          console.log('t', t)

          //Tạo mảng chứa các h start của các videos tìm thấy trong ngày + h chọn hiện tại và sort theo thời gian tăng dần.
          let s = [];
          res.data.forEach(d => {
            s.push(d.start_time);
          })
          s.push(t);
          s.sort((a, b) => a - b);
          //   console.log('s', s)

          //Tìm index của h chọn trong mảng s, lấy ra video liền trước hoặc liền sau so với h chọn.
          let idx = s.indexOf(t);
          let idxBefore = s[idx - 1];
          let idxAfter = s[idx + 1];
          const arrResult: any = res.data.filter(d => {
            return d.start_time === idxBefore || d.start_time === idxAfter;
            ///Nhã hướng dẫn OK
          });
          //    console.log(arrResult);
          // if (idxBefore !== undefined)
          //   this.FileCamList = idxBefore;
          // else
          //   this.FileCamList = idxAfter;
          if (idxBefore !== undefined && idxAfter !== undefined) {
            let result_ = arrResult.sort((a, b) => Math.abs(a.start_time - t) - Math.abs(b.start_time - t))
              .filter((item, index, array) => item.start_time === array[0].start_time);
            let num = Math.abs(result_[0].start_time - t);
            // if (num <= this.time_step * 60 * 1000)
            //   this.FileCamList = result_[0];
            // else
            //   this.FileCamList = null;

            this.FileCamList = result_[0];
          } else if ((idxBefore !== undefined && idxAfter === undefined) || (idxBefore === undefined && idxAfter !== undefined)) {
            let so = Math.abs(arrResult[0].start_time - t);

            //Nếu file duy nhất tìm được nằm trong khoảng chênh lệch nhỏ hơn timestep (phút) quy định, thì tính là có file
            this.FileCamList = arrResult[0];

            // if (so <= this.time_step * 60 * 1000) {
            //   this.FileCamList = arrResult[0];
            // }
            // else
            //   this.FileCamList = null;
          }
        } else {
          this.FileCamList = null;
        }
        resolve(true);
      } catch (err) {
        this.ser.showError('Lỗi load data cam - ' + Id + ': ' + err);   // this.FileCamList = null;
        resolve(true);
      }
      console.log('fileplayback', this.FileCamList)
    });

  }
  public refreshFileVideoList(cameraId: string, videoId: string) {
    return new Promise(async resolve => {
      this.linkVideoCam = '';
      try {
        const res = await this.apivideolist.getPlaybackLink(cameraId, videoId);
        // console.log('file', res)
        if (res.data.length > 0) {
          this.linkVideoCam = res.data;
        }
        else
          this.linkVideoCam = '';
        resolve(true);
        return true;

      } catch (err) {
        this.ser.showError('Lỗi load data: ' + err);

        resolve(true);
        return false;
      }
    });
  }
  EventBtnGroup() {
    this.subscription = this.ser.subscribe("eventBtnGroup", str => {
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
          //  console.log('abc')
          break;
        // default:
        //   this.onClickTimeLine();
        //   break
      }
    })
  }
  ReceiveData() {
    this.subscription = this.ser.subscribe('Layout', msg => {
      this.sharedData = msg
      this.onClearPreset();
      this.GridData(this.sharedData);
    });
  }
  onClearPreset() {
    this.playerConfig = [];
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.changedOptions();

  }
  GridData(datashare: share_layoutConfigCam) {
    this.playerConfig = [];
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
    }
    // this.playerConfig = datashare.playerConfig;
    this.changedOptions();
  }
  ReceivePreset() {
    this.subscription = this.ser.subscribe("transferDataPreset", msg => {
    });
  }
  GridResize() {
    this.subscription = this.ser.subscribe('resizeSignalPlayBack', d => {
      setTimeout(() => {
        this.refresh_size();
      }, 200);
      // }
    })

  }
  refresh_size() {
    //  console.log(this.options.api);
    if (this.options.api) {
      this.options.api.resize();
    }
    this.changedOptions();
  }
  GridDefault() {
    // this.ser.transferData('Playback', true);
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
    this.ser.transferData('Playback', true);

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
    console.log('checking mode', index, this.modeHLS)
    if (this.modeHLS[index] === 'H264')
      return true;
    else
      return false;
  }

  drop(ev, target) {
    ev.preventDefault();
    let item = JSON.parse(ev.dataTransfer.getData("item"));
    const t = this.selectedService(item);
    if (t.e !== undefined) {
      item = item.input[t.b];
      this.checkAndAddPlayer(item, target.idx, t.e);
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
  async addItem(item, index, dv) {
    this.spinnerVisible = true;
    try {
      let Id = item.cameraId;
      //    console.log('cam-------------------------', item);
      let dv_codec_playback = null;
      item.output.forEach(out => {
        if (out['file'] != null && out['file'].enable == 1)
          dv_codec_playback = out['file'].config.codec;
      });
      if (this.isNewItem(item)) {
        await this.refreshFileCamList(Id);
        if (typeof this.FileCamList !== undefined && this.FileCamList !== null && this.FileCamList.video_id !== undefined) {
          await this.refreshFileVideoList(Id, this.FileCamList.video_id);
          if (this.linkVideoCam !== '') {
            if (this.playerConfig[index] === '') {
              this.playerConfig[index] = {
                url: this.linkVideoCam, //this.arrLiveStreams[this.idx], //          //api/cameras/status?orgId=superorg
                videoID: item.cameraId,      //api/cameras/all?orgId=superorg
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
              this.pl[index] = { 'videoID': item.cameraId, 'index': index, 'url_download': this.FileCamList.url_download_full, codec: dv.codec == undefined ? 'H264' : dv.codec };
            } else
              this.ser.showInfo("Layout đã có camera !");

            this.getHashCode(Id, index, this.FileCamList.url_download_full, dv.codec);
          }
        }
        else {
          if (this.FileCamList === null)
            this.ser.showInfo('Không có file của camera: ' + item.cameraId);
        }
      } else {
        this.ser.showInfo("Camera đã được thêm vào dashboard");
      }
    } catch (error) {
      console.log(error)
    }

    // console.log(this.playerConfig, this.pl)
    this.spinnerVisible = false;

  }
  async getHashCode(cameraId: string, index: number, url: string, codec: string) {
    try {
      const res = await this.apivideolist.getHashKey();
      // console.log('file', res)
      if (res.data) {
        const url_t = url + res.data.data.coreData.extend_link;
        // console.log('res', url_t);
        this.pl[index] = { 'videoID': cameraId, 'index': index, 'url_download': url_t, codec: codec == undefined ? 'H264' : codec };
      }
      else
        this.linkVideoCam = '';

    } catch (err) {
      this.ser.showError('Lỗi load data: ' + err);
    }
  }
  isNewItem(newItem): boolean {
    let isNew = true;
    if (this.chkItemArrEmpty(this.playerConfig)) {
      this.playerConfig.forEach((item: any) => {
        if (isNew == true && item.videoID == newItem.cameraId) {
          isNew = false;
        }
      });
    }
    return isNew;
  }
  private async getVideoFileChange(cam: any, index: number) {
    if (cam.videoID !== undefined) {
      this.playerConfig.splice(index, 1, '');
      //  console.log(this.FileCamList)
      await this.refreshFileCamList(cam.videoID);
      // console.log(this.FileCamList);
      if (this.FileCamList !== null) {
        await this.refreshFileVideoList(cam.videoID, this.FileCamList.video_id);
        if (this.linkVideoCam !== '') {
          let item = {
            url: this.linkVideoCam, //this.arrLiveStreams[this.idx], //          //api/cameras/status?orgId=superorg
            videoID: cam.videoID,      //api/cameras/all?orgId=superorg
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
          this.playerConfig.splice(index, 1, item);
          this.pl[index] = { 'videoID': cam.videoID, 'index': index, 'url_download': this.FileCamList.url_download_full, 'codec': cam.codec };
          // return true;
        }
        this.getHashCode(cam.videoID, index, this.FileCamList.url_download_full, cam.codec);
      }
      else {
        if (this.FileCamList === null) {
          let tam = { 'videoID': cam.videoID, 'index': index };
          this.strAlarm.push(tam);
        }

      }
    }
  }
  allowDrop(ev, idx) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "copy"
    this.idx = '';
    // console.log(index);
    this.idx = idx;
    // console.log(idx)
  }
  allow_Drop(ev) {
    ev.preventDefault();
    // console.log(idx)
  }
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  onPlay(): void {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      this.playerConfig.forEach((d, idx) => {
        if (this.modeHLS[idx] == 'H264') {
          this.listOfPlayersJS.forEach(player => {
            if (player['config'].videoID === d.videoID) {
              if (player.getPlayerStatus())
                player.playVideo();
            }
          })
        }
        else
          this.listOfPlayers.forEach(player => {
            // this.playerConfig.forEach(d => {
            if (player['config'].videoID === d.videoID) {
              if (!player.getPlayerStatus())
                player.playVideo();
            }
          })
      });

    }
    else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
    // this.elementBtn.children[0].shape = 'play'
    //}
  }
  onPause(): void {
    this.isPlayClick = false;
    if (this.chkItemArrEmpty(this.playerConfig)) {
      // this.listOfPlayers.forEach(player => {
      this.playerConfig.forEach((d, idx) => {
        if (this.modeHLS[idx] == 'H264') {
          this.listOfPlayersJS.forEach(player => {
            if (player['config'].videoID === d.videoID) {
              if (!player.getPlayerStatus())
                player.pauseVideo();
            }
          });
        }
        else {
          this.listOfPlayers.forEach(player => {
            // this.playerConfig.forEach(d => {
            if (player['config'].videoID === d.videoID) {
              if (player.getPlayerStatus())
                player.pauseVideo();
            }
          })
        }
      });
    }
    else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
  }
  onForward(): void {
    //  console.log(this.playerConfig);
    if (this.chkItemArrEmpty(this.playerConfig)) {
      this.playerConfig.forEach((d, idx) => {
        if (this.modeHLS[idx] == 'H264') {
          this.listOfPlayersJS.forEach(player => {
            if (player['config'].videoID === d.videoID) {
              if (!player.getPlayerStatus()) {
                let testTime = player.getCurrentTime();
                // console.log('time', testTime, (d.end_time - d.start_time) * 0.001)
                if (this.STEP_TIME + testTime < (d.end_time - d.start_time) * 0.001) {
                  player.seekTime(this.STEP_TIME + testTime);
                } else
                  testTime = 0;

              } else {
                this.ser.showInfo("Camera chưa được kích hoạt!");
              }
            }
          })
        }
        else {
          this.listOfPlayers.forEach(player => {
            if (player['config'].videoID === d.videoID) {
              if (player.getPlayerStatus()) {
                let currentTime = player.getCurrentTime();
                if (this.STEP_TIME + currentTime * 0.001 < (d.end_time - d.start_time) * 0.001) {
                  player.seekTime(this.STEP_TIME + currentTime * 0.001);
                } else
                  currentTime = 0;
              } else {
                this.ser.showInfo("Camera chưa được kích hoạt!");
              }
            }
          })
        }
      })
    }
    else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
  }
  onReverse(): void {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      // this.listOfPlayers.forEach(player => {
      this.playerConfig.forEach((d, idx) => {
        if (this.modeHLS[idx] == 'H264') {
          this.listOfPlayersJS.forEach(player => {
            if (player['config'].videoID === d.videoID) {
              //  console.log(player.getCurrentTime());
              let current_Time = player.getCurrentTime();
              // console.log(player.getCurrentTime(), current_Time - this.STEP_TIME)
              if (!player.getPlayerStatus()) {
                if (current_Time - this.STEP_TIME > this.STEP_TIME) {
                  player.seekTime(current_Time - this.STEP_TIME);
                } else
                  current_Time = 0;
              } else
                this.ser.showInfo("Camera chưa được kích hoạt!");
            }
          })
        }
        else {
          this.listOfPlayers.forEach(player => {
            // this.playerConfig.forEach(d => {
            let timeCurrent = player.getCurrentTime();
            if (player['config'].videoID === d.videoID) {
              //  console.log(d.videoID, d.start_time, new Date(d.start_time), d.end_time, new Date(d.end_time))
              if (player.getPlayerStatus()) {
                if (timeCurrent * 0.001 - this.STEP_TIME > this.STEP_TIME) {
                  // console.log(player.currentTime)
                  player.seekTime(timeCurrent * 0.001 - this.STEP_TIME);
                } else
                  timeCurrent = 0;
              } else
                this.ser.showInfo("Camera chưa được kích hoạt!");
            }
          });
        }
      });
    }
    else
      this.ser.showInfo("Camera chưa được thêm vào dashboard");
  }
  onPlayClick(date: number): void {
    // console.log(new Date(date));
    // this.canvasHeight = 60;
  }
  selectedTime(date: any): void {
    this.playTime = date.value;
  }
  onRemoveVideo(): void {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      // this.listOfPlayers.forEach(player => {
      this.playerConfig.forEach((d, idx) => {
        if (this.modeHLS[idx] == 'H264') {
          this.listOfPlayersJS.forEach(player => {
            if (player['config'].videoID === d.videoID) {
              if (!player.getPlayerStatus())
                player.pauseVideo();
              // player.killPlayer();
              this.rmClick(idx);
            }
          })
        }
        else {
          this.listOfPlayers.forEach(player => {
            if (player['config'].videoID === d.videoID) {
              if (player.getPlayerStatus())
                // player.killPlayer();
                player.pauseVideo();
              this.rmClick(idx);
            }
          });
        }
      });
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
    console.log('on Time Changed', e)
    this.currentDatePick = '';
    this.currentTimePick = ''
    this.currentDatePick = e.currentDatePick;
    this.currentTimePick = e.currentTimePick;
    //  let c = Date.parse('1/1/1999')
    this.currDate = Date.parse(e.currentDatePick + ' ' + e.currentTimePick + ':00');
    this.endDate = Date.parse(e.currentDatePick + ' ' + '23:59:00');

    if (!this.isInKillingProcess) {
      //  console.log('Xử lý')
      this.strAlarm = [];
      this.processNewData();

    }
    else {
      // console.log('Bỏ qua');
      this.isInKillingProcess = false;
    }
  }
  private async processNewData() {
    //console.log('Tiếp nhận')
    let oldTimePick = '' + this.currentTimePick;
    let oldDatePick = '' + this.currentDatePick;
    let doneInitializing = 0
    this.isInKillingProcess = true;
    if (this.chkItemArrEmpty(this.playerConfig)) {
      //  console.log('case1')
      let listOfPlayerToKill = [];
      this.listOfPlayers.forEach(player => {
        listOfPlayerToKill.push(player.killPlayer());
      });
      this.listOfPlayersJS.forEach(player => {
        listOfPlayerToKill.push(player.killPlayer());
      });

      if (listOfPlayerToKill.length > 0) {
        Promise.all(listOfPlayerToKill).then(async tes => {
          doneInitializing = await this.onProcessChangePlayer(oldTimePick, oldDatePick, doneInitializing);
          //  this.onShowAlarm();
          // console.log(doneInitializing);
          if (doneInitializing === 0) {
            this.isInKillingProcess = false;
            if (oldDatePick !== this.currentDatePick || oldTimePick !== this.currentTimePick)
              this.processNewData();
          }
        })
      }
      else {
        if (doneInitializing === 0) {
          this.isInKillingProcess = false;
          if (oldDatePick !== this.currentDatePick || oldTimePick !== this.currentTimePick)
            this.processNewData();
        }
      }
    }
    else {
      //   console.log('case2')
      if (this.chkItemArrEmpty(this.pl)) {
        doneInitializing = this.onProcessChangePlayer(oldTimePick, oldDatePick, doneInitializing);
        // this.onShowAlarm();
      }
      if (doneInitializing == 0) {
        this.isInKillingProcess = false;
        if (oldDatePick !== this.currentDatePick || oldTimePick !== this.currentTimePick)
          this.processNewData();
      }
      //  this.onShowAlarm();
    }
  }
  onProcessChangePlayer(oldTimePick: string, oldDatePick: string, doneInitializing: number) {
    this.pl.forEach((d, idx) => {
      if ((d !== null || d !== '') && d.videoID !== undefined) {
        doneInitializing++
        this.getVideoFileChange(d, idx).then(res => {
          // this.onProcessChangePlayer(res, d.videoID, idx);

          this.onShowAlarm();
          if (this.FileCamList !== null)
            this.refreshBtnResize(d.videoID);
          doneInitializing--
          if (doneInitializing == 0) {
            setTimeout(() => {
              this.isInKillingProcess = false;
              if (oldDatePick != this.currentDatePick || oldTimePick != this.currentTimePick)
                this.processNewData();
            }, 500);
          }
        });
      }
    })
    return doneInitializing;
  }
  onShowAlarm() {
    if (this.strAlarm.length > 0) {
      //  console.log(this.pl, this.strAlarm)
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
  onClickTimeLine() {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      //  console.log(this.playerConfig, this.chkItemArrEmpty(this.playerConfig));
      this.timeLineBlock = true;
      this.pl = Array.from(this.playerConfig);
      let listOfPlayerToKill = []
      this.listOfPlayers.forEach(player => {
        listOfPlayerToKill.push(player.killPlayer());
        // console.log(player);
      });
      //  console.log(listOfPlayerToKill);
      if (listOfPlayerToKill.length > 0)
        Promise.all(listOfPlayerToKill).then(res => {
          // Bắt đầu thay player mới
          this.playerConfig.forEach((d, idx) => {
            // console.log(d);
            this.rmClick(idx);
            if ((d !== null || d !== '') && d.videoID !== undefined) {
              this.getVideoFileChange(d.videoID, idx);
            } //else
            // console.log('abcd');
          })

        })
      if (this.timeLineBlock)
        this.timeLineBlock = !this.timeLineBlock;

    } else {
      if (this.chkItemArrEmpty(this.pl))
        this.playerConfig = Array.from(this.pl);
    }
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
    // console.log(time1, time2, t1, t2)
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
    // console.log(time1, time2, t1, t2)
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
    // var t2 = time2.split(":");
    //console.log(time1, t1)
    return parseInt(t1[0]) * 3600 + (parseInt(t1[1]) + step) * 60;

  }
  getTimeFromDate(dat: Date): string {
    return dat.toLocaleTimeString('it-IT');
  }
  getDateWithowTimeFromDate(n: number): number {
    let tam = new Date(n);
    let t = new Date(tam.getFullYear(), tam.getMonth(), tam.getDate());
    // console.log(this.formatDate(t), Date.parse(this.formatDate(t)), this.currentDatePick, Date.parse(this.currentDatePick));
    return Date.parse(this.formatDate(t));

  }
  rmClick(index) {
    // console.log(this.playerConfig);
    if (index > -1) {
      this.playerConfig[index] = '';
      this.pl[index] = '';
    }

  }
  chkItemArrEmpty(arr): boolean {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== '')
        return true;
    }
    // console.log(arr)
    return false;

  }
  public async refreshBtnResize(cameraId) {
    let t = cameraId + '-player';
    // let tam, tam1, tam2: any;
    this.box = this.grdCam.first.nativeElement;
    setTimeout(() => {
      let tam = this.box.getElementsByClassName(t)[0];
      let tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      let tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      // console.log(tam2);
      //  console.log(tam, tam1, tam2);
      if (tam !== undefined) {
        if (tam.offsetHeight <= 105) {
          tam1[0].setAttribute('style', 'height:60%; width:20px; top:33%');
          tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
        } else if (tam.offsetHeight < 174 && tam.offsetHeight >= 105) {
          tam1[0].setAttribute('style', 'height:50%; width:20px; top:30%');
          tam2[0].setAttribute('style', 'top: 18%; font-size: 0.9em;');
        } else if (tam.offsetHeight < 262 && tam.offsetHeight >= 174) {
          tam1[0].setAttribute('style', 'height:35%; width:25px; top:20%');
          tam2[0].setAttribute('style', 'top: 12%; font-size: 1em;');
        } else if (tam.offsetHeight < 349 && tam.offsetHeight >= 262) {
          tam1[0].setAttribute('style', 'height:25%; width:25px; top: 18%');
          tam2[0].setAttribute('style', 'top: 10%;');
        } else if (tam.offsetHeight < 525 && tam.offsetHeight >= 349) {
          tam1[0].setAttribute('style', 'height:18%; width:25px; top:15%');
          tam2[0].setAttribute('style', 'top:8%');
        } else if (tam.offsetHeight < 650 && tam.offsetHeight >= 525) {
          tam1[0].setAttribute('style', 'height:15%; width:25px; top:10%');
          tam2[0].setAttribute('style', 'top:6%');
        }
        else if (tam.offsetHeight >= 650) {
          tam1[0].setAttribute('style', 'height:9%; width:25px; top:9%');
          tam2[0].setAttribute('style', 'top:5%;');
        }
      }
    }, 400);
  }
  onfullScreen(e: any) {
    //console.log(e);
    this.refreshBtnResize(e.id);
    // this.ser.transferData('onToggleResize', e.status);
  }
  async ondownloadVideo(e: any) {
    // console.log('e', e, this.pl)
    let obj = this.pl.find(o => o.videoID === e);
    const link = this.renderer.createElement('a');
    link.setAttribute('target', '_blank');
    link.setAttribute('href', obj.url_download);
    link.setAttribute('download', e + '.mp4');
    link.click();
    link.remove();
    //}
  }
  private convertDateToHours(data: any) {
    let arrTime = [];
    let uniqueArray = [];
    if (data.length > 0) {
      data.forEach(d => {
        let t = new Date(d.start_time)
        let time = t.getHours();
        arrTime.push(time);
      })
      uniqueArray = arrTime.filter(function (item, pos, self) {
        return self.indexOf(item) == pos;
      }); // remove duplicate
      console.log('time', uniqueArray);
    }

    this.ser.transferData('arrPlayerTime', uniqueArray);
  }
  testStatus() {
    this.listOfPlayers.forEach(player => {
      this.playerConfig.forEach(d => {
        if (player['config'].videoID === d.videoID) {
          // console.log(player.config.videoID, player.getPlayerStatus());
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
}
