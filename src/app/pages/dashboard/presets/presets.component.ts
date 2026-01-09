import { ChangeDetectorRef, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { GridsterConfig, GridsterItem, GridType } from 'angular-gridster2';
import { ShareDataService } from '../../../services/share-data.service';
import { AuthService } from '../../../services/auth.service';
import { ApiService } from '../../../services/api.service';
import { Subscription } from 'rxjs';
// import { Style } from 'util';
import { resize_scr, share_layoutConfigCam, User } from '../../../services/share-data';
import { IvmsplayerVideoJSComponent } from '../../../utilities/ivmsplayer_videojs/ivmsplayer_videojs.component';
const CACHE_ITEM_NAME = 'userInfo';
@Component({
  selector: 'app-presets',
  templateUrl: './presets.component.html',
  styleUrls: ['./presets.component.css']
})
export class PresetsComponent implements OnInit {
  @ViewChildren(IvmsplayerVideoJSComponent) listOfPlayersJS!: QueryList<IvmsplayerVideoJSComponent>;
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;

  user: User = { firstName: "", lastName: "" };
  public browserRefresh?: boolean;
  dashboard: Array<GridsterItem> = [];
  playerConfig: any = [];
  col: number = 4;
  row: number = 4;
  // styles: Style[] = [];
  selectedStyle?: string;
  rb_value?: number;
  sig_resize?: resize_scr;
  idx: any;
  box: any;
  option: any = [];
  data = [];
  modeHLS: any = [];
  dataPlayer: any = [];
  cameraArr: any = [];
  timer = '';
  timeLeft: number = 0;
  NamePreset?: string;
  interval: any;
  time: boolean = true;
  config: any;
  spinnerVisible: boolean = false;
  options!: GridsterConfig;

  userInfo: any = [];
  subscription: Subscription[] = [];
  sharedData!: share_layoutConfigCam;

  constructor(private ser: ShareDataService, private api: ApiService, private cache: AuthService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.options = {
      gridType: GridType.Fit,
      margin: 2,
      setGridSize: true,
      enableEmptyCellDrop: true,
      dropOverItems: false,
      enableEmptyCellClick: true,
      useTransformPositioning: true,
      displayGrid: 'none',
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
    };
    const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);
    this.userInfo = JSON.parse(cachedUserInfo ?? '');
  }
  ngAfterViewInit() {
    this.ReceiveData();
    // this.ReceivePreset();
    this.GridDefault();
    this.GridResize();
    this.UpdateFavoriteLayout();
    this.DeleteFavoriteLayout();
    this.ser.transferData('playersStatus', '');
    if (this.interval) {
      this.stopTimer();
    }
    this.box = this.grdCam.first.nativeElement;
  }

  onfullScreen(e: any) {
    // this.refreshBtnResize(e.id, e.index);
  }

  DeleteFavoriteLayout() {
    this.subscription.push(this.ser.subscribe("DeleteFavoriteSuccess", msg => {
      if (msg) {
        this.GridDefault();
      }
    }));
  }
  UpdateFavoriteLayout() {
    this.subscription.push(this.ser.subscribe("UpdatePresetLayout", msg => {
      if (msg !== null || msg !== undefined) {
        let data = msg;
        this.saveFavorite(data);
      }
    }));
  }
  async saveFavorite(prst: any) {
    this.spinnerVisible = true;
    let isUpdate = false;
    let id = '';
    let str = '';
    if (prst.Id === '') {
      str = 'Tạo mới ';
    }
    else {
      id = prst.Id;
      str = 'Cập nhật Preset ';
      isUpdate = true;
    }
    try {
      let res = null;
      if (!isUpdate) {
        res = await this.api.createPreset(prst.Name, this.dashboard, this.playerConfig, this.options.maxCols ?? this.col, this.options.maxRows ?? this.row);
      } else {
        res = await this.api.updatePreset(id, prst.Name, this.dashboard, this.playerConfig, prst.cols, prst.rows);

      }
      if (res.status === 'OK') {
        this.ser.showSuccess(str + 'thành công!');
        this.ser.transferData('UpdatePresetLayoutComplete', true);
      }
    }
    catch (err) {
      this.ser.showError('Lỗi : ' + err);
      this.spinnerVisible = false;
    }
    this.spinnerVisible = false;
  }
  ReceiveData() {
    this.subscription.push(this.ser.subscribe('Layout', (msg:any) => {
      this.sharedData = msg ;
      if (this.interval) {
        this.ser.showInfo('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !');
      } else {
        this.onClearPreset();
        this.GridData(this.sharedData);
      }
    }));
  }
  // ReceivePreset() {
  //   this.subscription.push(this.ser.subscribe("transferDataPreset", (msg:any) => {
  //     if (this.interval) {
  //       this.ser.showInfo('Đang chạy tuần tự, vui lòng tắt thao tác này !');
  //     } else {

  //       if (msg == null) return
  //         if (msg.preset.length > 0) {
  //           this.time = false;
  //           this.ser.transferData('transferTimer', true);
  //           setTimeout(() => {
  //             this.refresh_size();
  //           }, 300);
  //           this.startTimer(msg.time, msg.preset);
  //         }
  //         else {
  //           this.ser.showInfo('Sequence không có Preset!');
  //           this.time = true;
  //           if (this.interval) {
  //             this.stopTimer();
  //           }
  //           return false;
  //         }
  //       // }
        
  //     }
  //   }));

  // }
  startTimer(time: any, preset: any) {
    clearInterval(this.interval);
    this.interval = false;
    this.timeLeft = parseInt(time);
    let i = 0;
    this.onClearPreset();
    this.onShowPreset(preset[i]);
    i++;

    this.interval = setInterval(() => {
      if (this.timeLeft > 1) {
        this.timeLeft--;
      } else {
        if (i < preset.length) {
          this.timeLeft = parseInt(time);
          this.onClearPreset();
          this.onShowPreset(preset[i]);
          i++;
          if (i > preset.length - 1)
            i = 0;
        }
      }
    }, 1000);
  }
  stopTimer() {
    this.removeAllCamera();
    clearInterval(this.interval);
    this.interval = false;
    this.onClearPreset();
    this.GridDefault();
    this.ser.transferData('transferTimer', false);
    setTimeout(() => {
      this.refresh_size();
    }, 300);
    this.time = true;

  }
  pauseTimer() {
    clearInterval(this.interval);
  }
  GridResize() {
    this.subscription.push(this.ser.subscribe('resizeSignalLive', d => {
      if (d) {
        setTimeout(() => {
          this.refresh_size();
        }, 200);
      }
    }))

  }
  refresh_size() {
    if (this.options.api)
      // this.options.api.resize();
      this.changedOptions();
  }
  GridDefault() {
    if (this.interval) {
      this.ser.showInfo('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !');
    } else {
      this.options.maxCols = 2;
      this.options.maxRows = 2;
      this.dashboard = [
        { cols: 1, rows: 1, y: 0, x: 0, id: 0 },
        { cols: 1, rows: 1, y: 0, x: 1, id: 1 },
        { cols: 1, rows: 1, y: 1, x: 0, id: 2 },
        { cols: 1, rows: 1, y: 1, x: 1, id: 3 }
      ];

      this.playerConfig = Array(this.dashboard.length).fill('');
      this.option = Array(this.dashboard.length).fill('');
      this.modeHLS = Array(this.dashboard.length).fill('');
      this.changedOptions();
      this.ser.transferData('statusT', false);
    }
  }
  GridData(datashare: share_layoutConfigCam) {
    // this.playerConfig = [];
    // let tam;
    // return new Promise((resolve, reject) => {
    //   try {
    //     this.options.maxCols = datashare.cols;
    //     this.options.maxRows = datashare.rows;
    //     this.dashboard = Array.from(datashare.dashboard);
    //     for (let i = 0; i < this.dashboard.length; i++) {
    //       if (!('id' in this.dashboard[i]))
    //         this.dashboard[i].id = i;
    //     }
    //     this.playerConfig = Array(datashare.dashboard.length).fill('');
    //     this.option = Array(this.dashboard.length).fill('');
    //     this.modeHLS = Array(this.dashboard.length).fill('');
    //     this.changedOptions();
    //     for (let j = 0; j < datashare.playerConfig.length; j++) {
    //       if (datashare.playerConfig[j] !== '') {
    //         this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
    //           this.addItem(data, j, 'hls', { link: data.live_stream_hls_ivms })
    //         })
    //            }
    //     }
    //     resolve(true);
    //   } catch (error) {
    //     console.log(error);
    //     reject(false);

    //   }
    // })
    this.playerConfig = [];
    this.options = {
      ...this.options,
      maxCols: datashare.cols,
      maxRows: datashare.rows
    };
    this.dashboard = datashare.dashboard.map((item, i) => ({
      ...item,
      id: item.id ?? i
    }));
    const len = this.dashboard.length;
    this.playerConfig = Array(len).fill('');
    this.option = Array(len).fill('');
    this.modeHLS = Array(len).fill('');
    this.changedOptions();
    this.cdr.detectChanges();
  }
  drop(ev: DragEvent, target: any) {
    ev.preventDefault();
    if (this.interval) {
      this.ser.showInfo('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !');
    } else {
      const data = ev.dataTransfer?.getData("item");
      if (!data) return;
      const item = JSON.parse(data);
      this.getCameraById(item._id).then(data => {
        this.addItem(data, target.idx, 'hls', { link: data.live_stream_hls_ivms })
      });

    }
  }
  addItem(item: any, index: number, model: any, s: any) {
    if (this.isNewItem(item, index)) {
      if (this.playerConfig[index] === '') {
        this.playerConfig[index] = this.inputConfigCamera(item, index);
        this.dataPlayer[index] = item;
        this.ser.transferData('playersStatus', this.dataPlayer);
        if (this.ser.currentPlayingPreset != null) {
          this.autoSavePreset();
        }
      } else
        this.ser.showInfo("Layout đã có camera !");
    } else {
      this.ser.showInfo("Camera đã được thêm vào dashboard");
    }
    // }
    // else {
    //   this.ser.showInfo(optionsCam.infor);
    // }
  }
  autoSavePreset() {
    let favlist: share_layoutConfigCam = new share_layoutConfigCam();
    favlist.Id = this.ser.currentPlayingPreset.Id;
    favlist.Name = this.ser.currentPlayingPreset.ten;
    favlist.dashboard = this.ser.currentPlayingPreset.dashboard;
    favlist.playerConfig = this.ser.currentPlayingPreset.playerConfig;
    favlist.cols = this.ser.currentPlayingPreset.cols;
    favlist.rows = this.ser.currentPlayingPreset.rows;
    this.ser.transferData('UpdateFavoriteLayout', favlist);
  }

  inputConfigCamera(item:any, index:number) {
    return {
      url: item.live_stream_hls_ivms,
      videoID: 'cam_' + item._id + '_' + index,      //api/cameras/all?orgId=superorg
      videoName: item.name,    //api/cameras/all?orgId=superorg
      isPlayback: false,  //false
      autoPlay: true,    //false
      autoRestart: false, //false
      service: 'HLS',      //hls
      isPTZ: false,
      codec: 'H264',
      restream: item.live_stream_hls,
      cutPicture: false,
      isTrueOut: null,
      configPtz: null
    };
  }
  isNewItem(newItem: any, idx: number): boolean {
    let isNew = true;
    this.playerConfig.forEach((item: any) => {
      const idCam = this.getIdCamera(item.videoID);
      if (isNew && idCam == newItem._id) {
        isNew = false;
      }
    });
    return isNew;
  }
  allowDrop(ev:any, idx:number) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "copy"
    this.idx = '';
    this.idx = idx;

  }
  checkMode(mode:any, d: any) {
    let tam = '';
    switch (mode) {
      case 'hls':
        tam = d.codec;
        break;
    }
    return tam;

  }
  allow_Drop(ev:any) {
    ev.preventDefault();

  }
  ListOutHover(index:any) {
console.log(index)
  }
  async getCameraById(Id: string) {
    try {
      const IdCam = this.getIdCamera(Id);
      const res = await this.api.getCameraById_aicam(IdCam);
      if (res.status === 'OK') {
        return this.cameraArr = res.data;
      }
    }
    catch (err) {
      console.log(err);
    }
  }
  getIdCamera(str: string) {
    if (typeof str === 'string' && str.startsWith('cam'))
      return str.split('_')[1];
    else
      return str;
  }

  rmClick(index:number) {
    if (index > -1) {
      this.stopliveCamera(index);
      this.playerConfig[index] = '';
      this.option[index] = '';
      this.dataPlayer.splice(index, 1);
      this.ser.transferData('playersStatus', this.playerConfig);
    }
    if (this.ser.currentPlayingPreset != null) {
      try {
        this.api.createUpdateFavorite(this.ser.currentPlayingPreset.Id, this.ser.currentPlayingPreset.Name, JSON.stringify(this.dashboard), JSON.stringify(this.playerConfig), this.options.maxCols?? this.col, this.options.maxRows ?? this.row, 1)
          .then(res => {
            if (res.code === 1) {
              this.ser.showSuccess('Cập nhật Preset thành công!');
              this.ser.transferData('UpdatePresetLayoutComplete', true);
            } else
              this.ser.showWarn('Cập nhật Preset không thành công!');
          })
      }
      catch (err) {
        console.log('Lỗi', err)
      }
    }
  }
  stopliveCamera(index: number) {
    if (this.listOfPlayersJS.length > 0) {
      this.listOfPlayersJS.forEach(player => {
        if (player['config'].videoID == this.playerConfig[index].videoID) {
          player.stopAndRemoveVideo();
        }
      })
    }
  }
  removeAllCamera() {
    if (this.listOfPlayersJS.length > 0) {
      this.listOfPlayersJS.forEach(player => {
        player.stopAndRemoveVideo();
      })

    }
    // this.listOfPlayersJS.length = 0;
  }
  onClearPreset() {
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.dashboard = [];
    this.playerConfig = [];
    this.changedOptions();
  }
  onShowPreset(datashare: share_layoutConfigCam) {
    this.playerConfig = [];
    this.NamePreset = datashare.Name;
    this.options.maxCols = datashare.cols;
    this.options.maxRows = datashare.rows;
    this.dashboard = datashare.dashboard;
    this.playerConfig = Array(datashare.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.option = Array(this.dashboard.length).fill('');
    for (let j = 0; j < datashare.playerConfig.length; j++) {
      this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
        setTimeout(() => {
          this.addItem(data, j, 'hls', { link: data.live_stream_hls_ivms });
        }, 300);
      })
      // this.refreshBtnResize(datashare.playerConfig[j].videoID, j);
    }
    this.changedOptions();
  }
  changedOptions() {
    // if (this.options.api) {
    //  const api = this.options?.api;
    //   api?.optionsChanged();
    // }
    (this.options.api as any).optionsChanged();
  }
  refreshBtnResize(cameraId: string, index: number): void {
    const temp = this.getIdCamera(cameraId);
    let t = 'cam_' + temp + '_' + index + '-player';
    setTimeout(() => {
      let tam = this.box.getElementsByClassName(t)[0];
      let tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      let tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      let motion = this.box.getElementsByClassName(cameraId + '-player-motionBtn');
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
    }, 100);
  }
  // stopVideoPlayer() {
  //   if (this.chkItemArrEmpty(this.playerConfig)) {
  //     this.listOfPlayers.forEach(player => {
  //       this.playerConfig.forEach((d, idx) => {
  //         if (player['config'].videoID === d.videoID) {
  //           player.pauseVideo();
  //           this.rmClick(idx);
  //         }
  //       })
  //     });

  //   }
  // }
  stopVideoPlayerJS() {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      this.listOfPlayersJS.forEach(player => {
        this.playerConfig.forEach((d:any, idx:number) => {
          if (player['config'].videoID === d.videoID) {
            player.pauseVideo();
            this.rmClick(idx);
          }
        })
      });

    }
  }
  chkItemArrEmpty(arr:any): boolean {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== '')
        return true;
    }
    return false;

  }
  ngOnDestroy() {
    try {
      if (this.subscription) {
        this.subscription.forEach(subscription => { subscription.unsubscribe() });
      }
    } catch (error) {
    }
  }

}
