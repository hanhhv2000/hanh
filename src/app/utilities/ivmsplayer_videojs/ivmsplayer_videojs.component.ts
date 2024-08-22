/// <reference types="@types/dom-mediacapture-record" />

import { Component, ElementRef, Input, OnInit, NgZone, Output, EventEmitter, SimpleChanges, ViewChildren, QueryList } from '@angular/core';
import * as moment from 'moment';
import fixWebmDuration from "fix-webm-duration";
declare var Hls: any;
declare var videojs: any;
declare var Panzoom: any;
declare var cv: any;
import { AppConfigService } from '../../services/app-config.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { timestamp } from 'rxjs';
import { ClrDialogService } from 'clr-dialog';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-ivmsplayer-videojs',
  templateUrl: './ivmsplayer_videojs.component.html',
  styleUrls: ['./ivmsplayer_videojs.component.css']
})
export class IvmsplayerVideoJSComponent implements OnInit {
  @Output('downloadVideo') downloadVideo = new EventEmitter<any>();
  @Output('fullScreen') fullScreen = new EventEmitter<any>();
  @Output('dichVu') dichVu = new EventEmitter<any>();
  @Output('stream') stream = new EventEmitter<any>();
  @Output('motion-alert') motionAlert = new EventEmitter<any>();

  @ViewChildren('divPtz', { read: ElementRef }) divPtzChildren!: QueryList<ElementRef>;
  @Input() arrSub: any = [];
  @Input() config: {
    url: string,
    videoID: string,
    videoName: string,
    isPlayback: boolean,
    autoPlay: boolean,
    autoRestart: boolean,
    service: string,
    isPTZ: boolean,
    codec: string,
    restream: string,
    cutPicture: boolean,
    configPtz: any
  };
  // @Input() mode: string;
  // @Input() modeLuong: any;
  // @Input() kieu: any;
  // @Input() kieuLuong: boolean;
  // statusModel: any = [];
  // statusLuong: any = [];
  // kieuDichVu: any = [];
  // lenArrSub: number;
  option: number;
  //LIBRAY SETUP
  private canvas
  private html5Video
  private canvasAfterReady

  //ELEMENT SELECTORS
  private panzoom
  private player
  private playBtn
  private resetBtn
  private recordBtn
  private snapshotBtn
  private ptzSwitchBtn
  private fullscreenBtn
  private fullscreen = false;
  private progressSlider
  private progressFill
  private textCurrent
  private textTotal
  private speedBtns
  private videoStream
  private mediaRecorder
  private recordedChunk
  private statusIcon
  public statusTxt = ''
  private statusConfig = {
    "loading": {
      iconColor: "yellow",
      text: "Đang tải dữ liệu..."
    },
    "end": {
      iconColor: "red",
      text: "Luồng đã kết thúc..."
    },
    "running": {
      iconColor: "green",
      text: "Luồng đang chạy..."
    },
    "stop": {
      iconColor: "red",
      text: "Luồng đang tạm dừng ..."
    },
    "restarting": {
      iconColor: "blue",
      text: "Luồng đang khởi động lại ..."
    }
  }
  private ptzControlGroup
  private playerPlaceholder
  private ptzControlGroupLeft
  private ptzControlGroupRight
  private currentTimeUpdateInterval
  //STATUS CONTROLLERS
  private initSetup = false
  private fps
  private fpsCounter = 0;
  private currentTime = 0;
  private cssStringVar = null
  private isRecording = false
  private frameRecevingTime = null
  private frameCheckTimeout = null
  private currentFrame = null
  private previousFrame = null
  private currentSnapshot = null
  private playerStopIntentionally = false
  private windowHasFocus = true
  private controlIconSize = '15px';
  private controlIconSizeActive = '16px';
  private isPTZShown = false;
  private isPlayerInitialized = null
  private playtimeNumber = 0;
  private playtimeCounter = null;
  private defaultRefreshPlayerTime = 3600;
  listOfSVG: string[];
  isPlayback265 = false;
  srcType = 'video/mp4'
  //PLAYER WRAPPER
  timeoutForReDrawing = null
  //Wrapper for motion
  private motion_canvas
  private motion_canvas_ctx
  //Extra Canvas Att for Drawing
  private canvas_display;
  private canvasDisplaylayCTX;
  private canvas_overlay1
  private canvas_overlay2
  private canvasOverlayCTX1
  private canvasOverlayCTX2
  // this flage is true when the user is dragging the mouse
  private isDown = false;
  // these vars will hold the starting mouse position
  private startX;
  private startY;
  private prevStartX = 0;
  private prevStartY = 0;
  private prevWidth = 0;
  private prevHeight = 0;
  public currentRecList = []
  private addPtz: string;
  private userPtz: string;
  private passPtz: string;
  private portPtz: string;
  private stepPanTilt: number = 0.05;
  private isAbsolute: boolean = true;
  private stepZoom: number = 0.05;
  fileForm: FormGroup;
  FileCamList: any = [];
  hourAdd_: number = 2;
  data: any = [];
  loading: boolean = false;

  //MOTION
  public motionObj = {
    motionDetection: false,
    msrc: null,
    mdst: null,
    mgray: null,
    mcap: null,
    mprevGray: null,
    mdiff: null,
  }
  private lastMotionAlert = null

  constructor(private fb: FormBuilder, public appConfig: AppConfigService, private el: ElementRef, private zone: NgZone
    , public host: ElementRef<HTMLElement>, private ser: ShareDataService, private api: ApiService,
    private _clrDialogService: ClrDialogService) {
    this.fileForm = this.fb.group({
      ngay: ['', []],
      gio: ['', []],
    })
  }

  refreshPlayer() {
    console.log('Player has run over ' + this.defaultRefreshPlayerTime)
    setTimeout(() => {
      this.togglePlay();
    }, 3000);
  }
  ngOnInit(): void {
    this.setDefaultInput();
    if (this.config.isPTZ) {
      this.addPtz = this.config.configPtz.address;
      this.userPtz = this.config.configPtz.user;
      this.passPtz = this.config.configPtz.pass;
      this.portPtz = this.config.configPtz.port;
      // this.isPTZShown = true;
    }

  }
  setDefaultInput() {
    // console.log('OriginalConfig', this.config)
    if (this.config.autoPlay == null)
      this.config.autoPlay = false;
    // if (this.config.autoRestart == null)
    this.config.autoRestart = false
    if (this.config.isPTZ == null)
      this.config.isPTZ = false;
    if (this.config.isPlayback == null)
      this.config.isPlayback = false;
    if (this.config.codec == null)
      this.config.codec = 'h264';
    if (this.config.cutPicture == null)
      this.config.cutPicture = false;
    //if playback hls 265 or live hls 265, convert to webm
    if (this.config.service.toLowerCase() == 'file' || this.config.service.toLowerCase() == 'webm') {
      this.config.service = 'hls';
      if (this.config.codec.toLowerCase() == 'h265') {
        this.isPlayback265 = true;
        this.srcType = 'video/webm'
        this.config.url = `http://127.0.0.1:1111/webm_stream/${this.config.videoID}/@@@${this.config.url}`
      }
    }
    console.log('Config----', this.config)
  }

  styleSetup() {
    let self = this
    document.addEventListener("visibilitychange", function (this) {
      if (document.visibilityState === 'visible') {
        console.log('has focus');
        self.windowHasFocus = true
      } else {
        console.log('lost focus');
        self.windowHasFocus = false
      }
    });

    let style: string = `
    .${this.config.videoID}-player-status-icon {
      width:${this.controlIconSize};
      height:${this.controlIconSize};
      background-color:red;
      border-radius: 50%;
      border: whitesmoke 2px solid;
      display:inline-block;
      vertical-align : middle;
      margin-right: 5px;
    }
    .${this.config.videoID}-speed-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      margin-right: 20px;
      text-align: center;
      color: ${this.appConfig.primaryColor};
    }
    .${this.config.videoID}-speed-list li {
      color: ${this.appConfig.primaryColor};
      padding: 5px;
      cursor: pointer;
    }
    .${this.config.videoID}-speed-list li:hover,
    .${this.config.videoID}-speed-list li.${this.config.videoID}-active {
      color: ${this.appConfig.primaryColor};
      font-weight: bold;
    }
    .${this.config.videoID}-time {
      position: absolute;
      right: 30px;
      bottom: 100%;
      padding-bottom: 14px;
      color: whitesmoke;
    }
    .${this.config.videoID}-progress {
      height: 8px;
      width: calc(100% - 40px);
      background: rgba(60, 60, 60, 0.6);
      margin: auto;
      border-radius: 6px;
      position: absolute;
      left: 20px;
      bottom: 100%;
      transition: height 0.1s ease-in-out;
      cursor: pointer;
    }
    .${this.config.videoID}-progress:hover {
      height: 10px;
    }
    .${this.config.videoID}-progress-filled {
      background-color: #a8dab5;
      width: 0%;
      height: 100%;
      border-radius: 6px;
      transition: all 0.1s; 
    }
    .${this.config.videoID}-player-container {
      padding: 0px;
      width: 100%;
      height: 100%;
      margin: auto;
    }    
    .${this.config.videoID}-player {
      width: 100%;
      height: 100%;
      box-shadow: 0px 10px 0px -3px rgba(0, 0, 0, 0.2);
      position: relative;
      overflow: hidden;
      background: #000000;
    }
    .${this.config.videoID}-player-placeholder{
      width:100%;
      height:100%;
      position: absolute;
      z-index:2;
     }
     #${this.config.videoID}-canvas-wraper{
      width:100%;
      height:100%;
      position: absolute;
      z-index:0;
     }
     #${this.config.videoID}-canvas-wraper-display{
      width:100%;
      height:100%;
      position: absolute;
      z-index:2
     }
     #${this.config.videoID}-canvas-wraper-overlay1{
      width:100%;
      height:100%;
      position: absolute;
      z-index:3
     }
     #${this.config.videoID}-canvas-wraper-overlay2{
      width:100%;
      height:100%;
      position: absolute;
      z-index:3
     }
     #${this.config.videoID}{
      width:100%;
      height:100%;
      position: absolute;
      z-index:1;
     }
    .${this.config.videoID}-player-placeholder>img{
      width:100%;
      height:100%;
      opacity:0.5;
      object-fit: cover;
    }
    .${this.config.videoID}-player-status-txt{
      max-width:60%;
      position: absolute;
      top: 2%;
      left: 10px;
      color: whitesmoke;
      font-weight:bold;
      font-size: 1.2em;
      vertical-align : middle;
      text-overflow: ellipsis; 
      overflow: hidden; 
      white-space: nowrap;
      z-index: 3;
    }
    .${this.config.videoID}-player-codec-txt{
      max-width:60%;
      position: absolute;
      top: 10%;
      left: 10px;
      color: whitesmoke;
      font-weight:bold;
      font-size: 1em;
      vertical-align : middle;
      text-overflow: ellipsis; 
      overflow: hidden; 
      white-space: nowrap;
      z-index: 3
    }  
  .${this.config.videoID}-player-right-dichvu{
      width: 18px ;
      height: 18px;  
      z-index: 9999;
      position: absolute;
      top: 9%;
      right: 5px;
      color: whitesmoke;
      cursor: pointer; 
      color_fill: #000;
      font-size:1em;
  }  

  .${this.config.videoID}-player:hover .${this.config.videoID}-player-right-dichvu 
     {
        height: auto;
        color:yellow;
        right: 5px;
        transition: all 0.2s ease-out;
      
    }
    .${this.config.videoID}-player-right-dichvu-main {
        top: 10px;
        width: 300px;
        margin: auto;
        height: 100%;
        display: flex;
        justify-content: space-between;
        transition: all 0.2s ease-in 5s;
    }
    .${this.config.videoID}-player-right-luong{
      width: 18px ;
      height: 18px;  
      z-index: 9999;
      position: absolute;
      top: 18%;
      right: 5px;
      color: whitesmoke;
      cursor: pointer; 
      color_fill: #000;
      font-size:1em;
    }      
    .${this.config.videoID}-player-motionBtn{
      text-align: center;
      z-index: 9999;
      position: absolute;
      top: 50%;
      left: 5px;
      height:25px;
      width:25px;
      padding-top: 5px;
      padding-bottom: 5px;
      border: solid 1px ${this.appConfig.primaryColor};
      border-radius:15px;
      font-weight: bold;
      font-size: 0.8rem;
      cursor: pointer;
      color: ${this.appConfig.primaryColor};
    }
    .${this.config.videoID}-player-zoom-btns{
      z-index: 9999;
      position: absolute;
      top: 19%;
      left: 5px;
      height:25%;
      width:25px;
      padding-top: 5px;
      padding-bottom: 5px;
      border: solid 1px ${this.appConfig.primaryColor};
      border-radius:15px;
    }
    .${this.config.videoID}-player-zoom-btns div{
      text-align: center;
      cursor: pointer;
      width:100%;
      height:33%;
      font-weight: bold;
      font-size: 0.8rem;
      color: ${this.appConfig.primaryColor};
    }  
    .${this.config.videoID}-player:fullscreen {
      padding-bottom: 100vh;
    }
    .${this.config.videoID}-player:-webkit-full-screen {
      padding-bottom: 100vh;
    }
    .${this.config.videoID}-player:-moz-full-screen {
      padding-bottom: 100vh;
    }
    .${this.config.videoID}-player:-ms-fullscreen  {
      padding-bottom: 100vh;
    }
    .${this.config.videoID}-ptz-controls {
      padding: 0 10px 0 10px;
      position: absolute;
      bottom: 62px;
      width: 100%;
      height: 35%;
      box-sizing: border-box;
      background: none;
      opacity: 0.8;
      display:flex;
      flex-direction: row; 
      justify-content: space-between; 
      visibility: hidden; 
      z-index:1000     
    }
    .${this.config.videoID}-ptz-controls-left {
      background-color: whitesmoke;
      opacity: 0.5;
      border-radius: 50%;
      height:100%;
      width:20%;
    }
    .${this.config.videoID}-ptz-controls-left-top {      
      height:30%;
      width: 100%;
      display:flex;      
    }
    .${this.config.videoID}-ptz-controls-left-top>img {      
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
      margin:auto;
      cursor: pointer;
     }
     .${this.config.videoID}-ptz-controls-left-top>img:active {      
      width: ${this.controlIconSizeActive};
      height: ${this.controlIconSizeActive};  
      margin:auto;
      cursor: pointer;
      font-weight:bold;
      background-color: yellow;
     }
    .${this.config.videoID}-ptz-controls-left-middle {
      height:40%;
      width: 100%;
      display:flex;
      flex-direction:row;
    }
    .${this.config.videoID}-ptz-controls-left-middle>img {      
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
      margin:auto;
      cursor: pointer;
     }
     .${this.config.videoID}-ptz-controls-left-middle>img:active {      
      width: ${this.controlIconSizeActive};
      height: ${this.controlIconSizeActive};  
      margin:auto;
      cursor: pointer;
      background-color: yellow;
     }
    .${this.config.videoID}-ptz-controls-left-bottom {
      height:30%;
      width: 100%;
      display:flex;   
    }
    .${this.config.videoID}-ptz-controls-left-bottom>img {      
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};
      margin:auto;
      cursor: pointer;
     }
     .${this.config.videoID}-ptz-controls-left-bottom>img:active {      
      width: ${this.controlIconSizeActive};
      height: ${this.controlIconSizeActive};
      margin:auto;
      cursor: pointer;
      background-color: yellow;
     }
    .${this.config.videoID}-ptz-controls-right {
      background-color: whitesmoke;
      opacity: 0.5;
      border-radius: 5%;
      margin: 45px 25px;
      height:40%;
      width:20%;
     
    }
    .${this.config.videoID}-ptz-controls-right-top {      
      width:20%;
      margin: 5px 20px 10px;
      display:flex;      
    }
    .${this.config.videoID}-ptz-controls-right-bottom {      
      height:50%;
      width: 30%;
    }
    .${this.config.videoID}-ptz-controls-right-bottom>label {      
      font-weight:bold;
    }
    .${this.config.videoID}-ptz-controls-right-bottom>div {      
      text-align: center;
    }
    .${this.config.videoID}-ptz-controls-right-bottom>div>input {      
      cursor: pointer;
    }
    .${this.config.videoID}-ptz-controls-right-top>img {      
      
      height: 20px;  
      margin-right: 20px;
      cursor: pointer;

     }
     .${this.config.videoID}-ptz-controls-right-top>img:active {      
      
      height: 20px;  
      margin-right: 20px;
      cursor: pointer;
      background-color: yellow;
     }
    .${this.config.videoID}-controls {
      padding: 0;
      position: absolute;
      z-index: 4;
      bottom: -80px;
      width: 100%;
      height: 48px;
      box-sizing: border-box;
      background: linear-gradient(
        180deg,
        rgba(37, 37, 37, 0) 10%,
        rgba(37, 37, 37, 0.6) 80%
      );
      transition: all 0.2s ease-in 5s;
    }

    .${this.config.videoID}-player:hover .${this.config.videoID}-controls {
      bottom: 0;
      transition: all 0.2s ease-out;
    }

    .${this.config.videoID}-controlsRight {
      padding: 0;
      position: absolute;
      z-index: 100;
      top : 10px;
      right: 3px;
      width: 20px;
      height: 50%;
      overflow : hidden;
      box-sizing: border-box;
      background: transparent;
      
    }
    .${this.config.videoID}-player:hover .${this.config.videoID}-controlsRight {
      bottom: 0;
      transition: all 0.2s ease-out;
    }
   
    .${this.config.videoID}-controlsRight-main {
      top: 10px;
      width: 20px;
      margin: auto;
      height: 100%;
      display: flex;
      justify-content: space-between;
      transition: all 0.2s ease-in 5s;
    }
    
    .${this.config.videoID}-controls-main {
      width: calc(100% - 40px);
      margin: auto;
      height: 100%;
      display: flex;
      justify-content: space-between;
    }
    .${this.config.videoID}-controls-left,
    .${this.config.videoID}-controls-right {
      flex: 1;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    .${this.config.videoID}-controls-left {
      margin-left: 10px;
    }
    .${this.config.videoID}-controls-right {
      margin-right: 10px;
      justify-content: flex-end;
    }
    .${this.config.videoID}-ptzSwitchBtn{
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
      cursor: pointer; 
      margin-right:15px;
      display: flex;
      justify-content: center;
      
     }
    .${this.config.videoID}-snapshot-btn
    {
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
      cursor: pointer; 
      margin-left: 15px;  
    }
    .${this.config.videoID}-download-btn
    {
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
      cursor: pointer; 
      margin-left: 15px;  
    }
    .${this.config.videoID}-snapshot-btn-shake {
      animation: ${this.config.videoID}-snapshot-btn-shake-animation 1s infinite;
      -webkit-animation: ${this.config.videoID}-snapshot-btn-shake-animation 1s infinite;
    }
    @keyframes ${this.config.videoID}-snapshot-btn-shake-animation {
      0% { transform: translate(1px, 1px) rotate(0deg); }
      10% { transform: translate(-1px, -2px) rotate(-1deg); }
      20% { transform: translate(-3px, 0px) rotate(1deg); }
      30% { transform: translate(3px, 2px) rotate(0deg); }
      40% { transform: translate(1px, -1px) rotate(1deg); }
      50% { transform: translate(-1px, 2px) rotate(-1deg); }
      60% { transform: translate(-3px, 1px) rotate(0deg); }
      70% { transform: translate(3px, 1px) rotate(-1deg); }
      80% { transform: translate(-1px, -1px) rotate(1deg); }
      90% { transform: translate(1px, 2px) rotate(0deg); }
      100% { transform: translate(1px, -2px) rotate(-1deg); }
    }
    .${this.config.videoID}-reset-btn
    {
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
      cursor: pointer; 
      margin-left: 15px;  
    }
    .${this.config.videoID}-reset-btn-rotation {
      animation: ${this.config.videoID}-reset-btn-rotation-animation 2s infinite linear;
      -webkit-animation: ${this.config.videoID}-reset-btn-rotation-animation 2s infinite linear;
    }
    @keyframes ${this.config.videoID}-reset-btn-rotation-animation {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(359deg);
      }
    }
    .${this.config.videoID}-record-btn
    {
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
      cursor: pointer;
    }
    #${this.config.videoID}-record-btn-svg
    {
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};  
    }
    .${this.config.videoID}-record-btn-blink {
      animation: ${this.config.videoID}-record-btn-blink-animation 1s steps(5, start) infinite;
      -webkit-animation: ${this.config.videoID}-record-btn-blink-animation 1s steps(5, start) infinite;
    }
    @keyframes ${this.config.videoID}-record-btn-blink-animation {
      to {
        visibility: hidden;
      }
    }
    @-webkit-keyframes ${this.config.videoID}-record-btn-blink-animation {
      to {
        visibility: hidden;
      }
    }
    .${this.config.videoID}-play-btn {
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};
      position: relative;
      margin: auto;
      transform: rotate(-90deg) scale(0.8);
      transition: -webkit-clip-path 0.3s ease-in 0.1s, shape-inside 0.3s ease-in 0.1s,
        transform 0.8s cubic-bezier(0.85, -0.25, 0.25, 1.425);
        cursor: pointer;
    }
    .${this.config.videoID}-play-btn.${this.config.videoID}-paused {
      transform: rotate(0deg);
    }
    .${this.config.videoID}-play-btn:before,
    .${this.config.videoID}-play-btn:after {
      content: "";
      position: absolute;
      background: ${this.appConfig.primaryColor};
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      transition: inherit;
    }
    .${this.config.videoID}-play-btn:before {
      -webkit-clip-path: polygon(0 10%, 100% 10%, 100% 40%, 0 40%);
      shape-inside: polygon(0 10%, 100% 10%, 100% 40%, 0 40%);
    }
    .${this.config.videoID}-play-btn:after {
      -webkit-clip-path: polygon(0 60%, 100% 60%, 100% 90%, 0 90%);
      shape-inside: polygon(0 60%, 100% 60%, 100% 90%, 0 90%);
    }
    .${this.config.videoID}-play-btn.${this.config.videoID}-paused:before {
      -webkit-clip-path: polygon(10% 0, 90% 51%, 90% 51%, 10% 51%);
      shape-inside: polygon(0 0, 100% 51%, 100% 51%, 0 51%);
    }
    .${this.config.videoID}-play-btn.${this.config.videoID}-paused:after {
      -webkit-clip-path: polygon(10% 49.5%, 80% 49.5%, 90% 49.5%, 10% 100%);
      shape-inside: polygon(10% 49.5%, 80% 49.5%, 90% 49.5%, 10% 100%);
    }
    ${this.config.videoID}-button:focus {
      outline: none;
    }
    .${this.config.videoID}-fullscreen {
      display: flex;
      justify-content: center;
      cursor: pointer;
      padding-bottom: 0px;
      height:${this.controlIconSize};
      width:${this.controlIconSize};
    }
   `;
    this.createStyle(style);
  }
  zoomin() {
    if (this.panzoom != null)
      this.panzoom.zoomIn()
  }
  zoomout() {
    if (this.panzoom != null)
      this.panzoom.zoomOut()
  }
  resetZoom() {
    // console.log('reset zoom')
    try {
      this.panzoom.reset();
    } catch (error) {
      console.log(error)
    }
  }
  uiAndLibsBinding() {
    this.listOfSVG = [
      `${this.config.videoID}-record-btn-svg`,
      `${this.config.videoID}-reset-btn-svg`,
      `${this.config.videoID}-snapshot-btn-svg`,
      `${this.config.videoID}-download-btn-svg`,
      `${this.config.videoID}-ptzSwitchBtn-svg`,
      `${this.config.videoID}-fullscreenBtn-svg`
    ]
    let self = this
    this.html5Video = document.getElementById(`${this.config.videoID}`);
    this.motion_canvas = document.getElementById(`${this.config.videoID}-canvas-wraper`);
    this.motion_canvas_ctx = this.motion_canvas.getContext('2d');
    this.canvas_display = document.getElementById(`${this.config.videoID}-canvas-wraper-display`);
    if (!this.config.cutPicture)
      this.panzoom = Panzoom(this.html5Video, {
        panOnlyWhenZoomed: true,
        contain: "outside"
      })
    console.log(this.config.service.toLowerCase())

    if (this.config.service.toLowerCase() != 'hls' || this.isPlayback265) {
      console.log('dùng video.js')

      this.canvas = videojs(`${this.config.videoID}`);
      this.canvas.ready(function () {
        self.canvasAfterReady = this;
      });
    }
    else {
      console.log('dùng hls.js')
      if (Hls.isSupported()) {
        this.canvas = new Hls();
        this.canvas.on(Hls.Events.MEDIA_ATTACHED, function () {
          console.log('video and hls.js are now bound together !');
        });
        this.canvas.on(Hls.Events.MANIFEST_PARSED, function (event, data) {
          console.log(
            'manifest loaded, found ' + data.levels.length + ' quality level',
          );
        });
        this.canvas.on(Hls.Events.ERROR, function (event, data) {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.MEDIA_ERROR:
                console.log('fatal media error encountered, try to recover');
                self.canvas.recoverMediaError();
                break;
              case Hls.ErrorTypes.NETWORK_ERROR:
                console.error('fatal network error encountered, try to recover', data);
                if (data.details === Hls.ErrorDetails.MANIFEST_LOAD_ERROR || data.details === Hls.ErrorDetails.MANIFEST_LOAD_TIMEOUT || data.details === Hls.ErrorDetails.MANIFEST_PARSING_ERROR) {
                  self.canvas.loadSource(self.config.url)
                }
                else {
                  self.canvas.startLoad()
                }

                console.log(self.html5Video.duration)
                if (self.config.isPlayback) {
                  if (self.config.service.toLowerCase() === 'hls')
                    self.textTotal.innerHTML = ' / ' + self.neatTime(Math.round(self.html5Video.duration) * 1000);
                }
                break;
              default:
                // cannot recover
                self.canvas.destroy();
                break;
            }
          }
        });
        this.canvas.loadSource(this.config.url);
        // bind them together
        this.canvas.attachMedia(this.html5Video);
      }
    }

    // Start processing motion when the video is playing
    this.html5Video.addEventListener('play', () => {
      console.log('----------------------------------', self.html5Video.videoHeight, self.html5Video.videoWidth)
      self.html5Video.height = self.html5Video.videoHeight;
      self.html5Video.width = self.html5Video.videoWidth;
      self.motionObj.msrc = new cv.Mat(self.html5Video.videoHeight, self.html5Video.videoWidth, cv.CV_8UC4);
      self.motionObj.mdst = new cv.Mat(self.html5Video.videoHeight, self.html5Video.videoWidth, cv.CV_8UC1);
      self.motionObj.mgray = new cv.Mat();
      self.motionObj.mcap = new cv.VideoCapture(self.html5Video);
      self.motionObj.mprevGray = new cv.Mat(self.html5Video.videoHeight, self.html5Video.videoWidth, cv.CV_8UC1);
      self.motionObj.mdiff = new cv.Mat(self.html5Video.videoHeight, self.html5Video.videoWidth, cv.CV_8UC1);
      requestAnimationFrame(function () {
        self.motionDectionFn(self.motionObj, self.html5Video);
      });
    });
    //For Drawing Rec
    try {
      this.canvasDisplaylayCTX = this.canvas_display.getContext("2d");
      this.canvas_overlay1 = document.getElementById(`${this.config.videoID}-canvas-wraper-overlay1`) as HTMLCanvasElement
      this.canvas_overlay1.width = this.canvas_display.clientWidth;
      this.canvas_overlay1.height = this.canvas_display.clientHeight;
      this.canvas_overlay2 = document.getElementById(`${this.config.videoID}-canvas-wraper-overlay2`) as HTMLCanvasElement
      this.canvas_overlay2.width = this.canvas_display.clientWidth;
      this.canvas_overlay2.height = this.canvas_display.clientHeight;
      this.canvasOverlayCTX1 = this.canvas_overlay1.getContext("2d");
      this.canvasOverlayCTX2 = this.canvas_overlay2.getContext("2d");
    } catch (error) {
      console.log(error)
    }


    this.prevStartX = 0;
    this.prevStartY = 0;
    this.prevWidth = 0;
    this.prevHeight = 0;



    //ELEMENT SELECTORS

    this.progressSlider = document.querySelector(`.${this.config.videoID}-progress`);
    this.progressFill = document.querySelector(`.${this.config.videoID}-progress-filled`);
    this.textCurrent = document.querySelector(`.${this.config.videoID}-time-current`);
    this.textTotal = document.querySelector(`.${this.config.videoID}-time-total`);
    this.player = document.querySelector(`.${this.config.videoID}-player`);
    this.playBtn = document.querySelector(`.${this.config.videoID}-play-btn`);
    this.resetBtn = document.querySelector(`.${this.config.videoID}-reset-btn`);
    this.recordBtn = document.querySelector(`.${this.config.videoID}-record-btn`);
    this.snapshotBtn = document.querySelector(`.${this.config.videoID}-snapshot-btn`);
    this.fullscreenBtn = document.querySelector(`.${this.config.videoID}-fullscreen`);
    this.ptzSwitchBtn = document.querySelector(`.${this.config.videoID}-ptzSwitchBtn`);
    if (this.config.isPTZ) {
      this.ptzControlGroup = document.querySelector(`.${this.config.videoID}-ptz-controls`);
      this.ptzControlGroupLeft = document.querySelector(`.${this.config.videoID}-ptz-controls-left`);
      this.ptzControlGroupRight = document.querySelector(`.${this.config.videoID}-ptz-controls-right`);
    }
    this.playerPlaceholder = document.querySelector(`.${this.config.videoID}-player-placeholder`);
    this.cssStringVar = this.config.videoID + '-speed-item' + " " + this.config.videoID + '-active';
    setTimeout(() => {
      this.speedBtns = document.querySelectorAll(`.${this.config.videoID}-speed-item`);
    }, 1000);
    for (let i = 0; i < this.listOfSVG.length; ++i) {
      this.coloringSVG(this.listOfSVG[i])
    }
  }

  coloringSVG(id) {
    try {
      let self = this;
      let svg = document.getElementById(id) as HTMLObjectElement
      svg.addEventListener("load", function () {
        var doc = this.getSVGDocument();
        var rect = doc.querySelector("g"); // suppose our image contains a <rect>
        rect.setAttribute("fill", self.appConfig.primaryColor);
      });
    } catch (error) {

    }
  }
  ngAfterViewInit() {
    this.styleSetup();
    this.uiAndLibsBinding();
    if (this.config.autoPlay) {
      let randomNumber = Math.floor(Math.random() * 5) + 1;
      setTimeout(() => {
        this.togglePlay();
      }, randomNumber * 1000);
    }
    //  console.log(this.arrSub)
    // this.lenArrSub = this.arrSub.length - 1;
    if (this.arrSub.length > 0) {
      for (let i = 0; i < this.arrSub.length - 1; ++i) {
        this.currentRecList[i] = null;
      }
    }

  }

  //PLAYER FUNCTIONS
  setSpeed(e, rate) {
    // console.log(rate)
    this.speedBtns.forEach(speedBtn => {
      speedBtn.classList.remove(`${this.config.videoID}-active`)
    }
    );
    document.getElementById(e.srcElement.id).classList.add(`${this.config.videoID}-active`)
    if (this.config.service.toLowerCase() === 'hls')
      this.html5Video.playbackRate = rate
    else
      this.canvasAfterReady.playbackRate(rate)
  }
  private neatTime(time) {
    console.log('neatTime', this.config.service)

    var minutes = Math.floor(time / 60000);
    var seconds = Number(((time % 60000) / 1000).toFixed(0));
    return (
      seconds == 60 ?
        (minutes + 1) + ":00" :
        minutes + ":" + (seconds < 10 ? "0" : "") + seconds
    );
  }
  private updateProgress() {
    try {
      // console.log('updateProgress', this.config.service)
      if (this.config.service.toLowerCase() === 'hls') {
        let currenTime = this.html5Video.currentTime
        this.progressFill.style.width = `${currenTime / this.html5Video.duration * 100}%`;
      }
      else {
        let currenTime_ = this.canvasAfterReady.currentTime()
        this.progressFill.style.width = `${currenTime_ / this.canvasAfterReady.duration() * 100}%`;
      }
    } catch (error) {
      console.log(error)
    }
  }
  seekTime(time) {
    console.log('seekTime', this.config.service)
    if (this.config.service.toLowerCase() === 'hls') {
      if (this.html5Video != null && time <= this.html5Video.duration) {
        let percentage = Math.floor(time * 100 / this.html5Video.duration);
        this.progressFill.style.width = `${percentage}%`;
        this.html5Video.currentTime = time;
      }
    }
    else {
      if (this.canvasAfterReady != null && time <= this.canvasAfterReady.duration()) {
        let percentage = Math.floor(time * 100 / this.canvasAfterReady.duration());
        this.progressFill.style.width = `${percentage}%`;
        this.canvasAfterReady.currentTime(time);
      }
    }
  }
  setProgress(e) {
    console.log('setProgress', this.config.service)

    if (this.config.service.toLowerCase() === 'hls') {
      const newTime_ = e.offsetX / this.progressSlider.offsetWidth;
      console.log('newTime ', Math.round(newTime_ * this.html5Video.duration))
      this.progressFill.style.width = `${newTime_ * 100}%`;
      this.html5Video.currentTime = Math.round(newTime_ * this.html5Video.duration);
    }
    else {
      const newTime = e.offsetX / this.progressSlider.offsetWidth;
      console.log('newTime ', Math.round(newTime * this.canvasAfterReady.duration()))
      this.progressFill.style.width = `${newTime * 100}%`;
      this.canvasAfterReady.currentTime(Math.round(newTime * this.canvasAfterReady.duration()));
    }
  }
  getPlayerStatus() {
    if (this.config.service.toLowerCase() === 'hls') {
      if (!this.html5Video.paused) {
        return false
      } else {
        return true
      }
    }
    else {
      if (!this.canvas.paused()) {
        return false
      } else {
        return true
      }
    }
  }
  togglePlay() {
    if (this.config.service.toLowerCase() == 'hls') {
      if (!this.html5Video.paused) {
        this.pauseVideo()
      } else {
        this.playVideo()
      }
    }
    else {
      if (!this.canvas.paused()) {
        this.pauseVideo()
      } else {
        this.playVideo()
      }
    }
  }
  private launchIntoFullscreen() {
    let container = document.querySelector(`.${this.config.videoID}-player-container`);

    if (container.requestFullscreen) {
      container.requestFullscreen();
    } else if ((container as any).mozRequestFullScreen) {
      (container as any).mozRequestFullScreen();
    } else if ((container as any).webkitRequestFullscreen) {
      (container as any).webkitRequestFullscreen();
    } else if ((container as any).msRequestFullscreen) {
      (container as any).msRequestFullscreen();
    }
    if (this.config.isPTZ && this.isPTZShown) {
      this.ptzControlGroupLeft.style.width = '20%';
      this.ptzControlGroupLeft.style.height = '100%';
      this.ptzControlGroupRight.style.width = '20%';
    }
  }
  private exitFullscreen() {
    let self = <any>document;
    if (self.exitFullscreen) {
      self.exitFullscreen();
    } else if (self.mozCancelFullScreen) {
      self.mozCancelFullScreen();
    } else if (self.webkitExitFullscreen) {
      self.webkitExitFullscreen();
    }
    if (this.config.isPTZ && this.isPTZShown) {
      this.ptzControlGroupLeft.style.width = '20%';
      this.ptzControlGroupLeft.style.height = '100%';
      this.ptzControlGroupRight.style.width = '20%';
    }
  }
  toggleFullscreen() {
    console.log('fullscreen click')
    this.fullscreen ? this.exitFullscreen() : this.launchIntoFullscreen()
    this.fullscreen = !this.fullscreen;
    setTimeout(() => {
      console.log('reset')
      this.resetZoom()
    }, 300);
  }
  private checkInterval() {
    console.log('Chạy Timeout check luồng')
    if (this.previousFrame == null && this.currentFrame != null) {
      //Lần đầu tiên, nếu chưa lưu previous frame thì skip phần check
      this.previousFrame = new Uint8ClampedArray(this.currentFrame);
      this.frameCheckTimeout = setTimeout(this.checkInterval.bind(this), 10000);
    }
    else {
      if (this.currentFrame != null && this.previousFrame != null) {
        if (!this.typedArraysAreEqual(this.previousFrame, this.currentFrame)) {
          this.previousFrame = new Uint8ClampedArray(this.currentFrame);
          this.frameCheckTimeout = setTimeout(this.checkInterval.bind(this), 10000);
        }
        else {
          console.log('Frame cuối đã lưu và lastest giống nhau --> Player đã stop nhận frame. ' + `Restart lại player ${this.config.videoID} lúc ${new Date().toString()}`)
          this.restartPlayer()
        }
      }
    }
  }
  private typedArraysAreEqual(a, b) {
    if (a.byteLength !== b.byteLength) return false;
    return a.every((val, i) => val === b[i]);
  }
  getCurrentTime() {
    console.log(this.config.service.toLowerCase())
    if (this.config.service.toLowerCase() === 'hls')
      return this.html5Video.currentTime
    else if (this.canvasAfterReady != null)
      return this.canvasAfterReady.currentTime();
    else
      return 0;
  }
  //EVENT LISTENERS
  videoEnded() {
    let self = this;
    console.log('End of file');
    if (self.config.isPlayback) {
      self.playBtn.classList.toggle(`${self.config.videoID}-paused`);
      self.progressFill.style.width = `100%`;
      self.currentTime = 0;
      self.fpsCounter = 0;
    }
    else if (!this.playerStopIntentionally) {
      //Video ended event without being a playback
      this.restartPlayer();
    }
  }
  videoPaused() {
    let self = this;
    console.log('Player đã paused do luồng bị ngừng nhưng hls vẫn chạy');
    if (self.playtimeCounter != null && !self.config.isPlayback) {
      clearInterval(self.playtimeCounter);
      self.playtimeNumber = 0;
    }
    if (this.currentTimeUpdateInterval != null)
      clearInterval(this.currentTimeUpdateInterval)
  }
  videoIsPlaying() {
    let self = this;
    this.currentTimeUpdateInterval = setInterval(function () {
      try {
        if (self.config.isPlayback) {
          let whereYouAt
          if (self.config.service.toLowerCase() === 'hls')
            whereYouAt = self.html5Video.currentTime;
          else
            whereYouAt = self.canvasAfterReady.currentTime();
          let minutes = Math.floor(whereYouAt / 60);
          let seconds = Math.round(whereYouAt - (minutes * 60))

          if (seconds < 10)
            self.textCurrent.innerHTML = `${minutes}:0${seconds}`
          else
            self.textCurrent.innerHTML = `${minutes}:${seconds}`
        }
      } catch (error) {

      }

      self.frameRecevingTime = moment().valueOf();
      if (self.config.isPlayback) {
        if (!self.initSetup) {
          self.initSetup = true
          if (self.config.service.toLowerCase() === 'hls')
            self.textTotal.innerHTML = ' / ' + self.neatTime(Math.round(self.html5Video.duration) * 1000);
          else
            self.textTotal.innerHTML = ' / ' + self.neatTime(Math.round(self.canvasAfterReady.duration()) * 1000);
          self.fps = 24
        }
        self.fpsCounter += 1;
        if (self.fpsCounter == self.fps) {
          self.currentTime += 1000;
          self.fpsCounter = 0;
        }
        self.updateProgress();
      }

    }, 1000);
  }
  videoStarted() {
    if (this.config.cutPicture)
      this.initCanvasDisplay();

    let self = this;
    if (this.currentTimeUpdateInterval != null)
      clearInterval(this.currentTimeUpdateInterval);

    if (self.isPlayerInitialized == null) {
      self.playerPlaceholder.style.visibility = "hidden";
      self.isPlayerInitialized = true
    }

    if (self.playtimeCounter != null && !self.config.isPlayback) {
      clearInterval(self.playtimeCounter);
      self.playtimeNumber = 0;
    }

    self.playtimeCounter = setInterval(function () {
      // console.log('here')
      self.playtimeNumber += 1000;
      if (self.playtimeNumber == self.defaultRefreshPlayerTime)
        self.refreshPlayer();
    }, 1000);

    if (self.frameCheckTimeout != null)
      clearTimeout(self.frameCheckTimeout)


    self.zone.run(() => {
      self.statusTxt = self.statusConfig.running.text
      self.changeStatusIconColor('running')
    });

  }
  videoDoneLoadingMeta() {
    console.log('Meta')
    // console.log(this.canvasAfterReady.duration())
  }
  videoError() {
    setTimeout(() => {
      this.restartPlayer();
    }, 1500);
  }
  playVideo() {
    if (this.config.service.toLowerCase() === 'hls') {
      if (this.html5Video.paused) {
        if (this.config.isPlayback) {
          if (this.currentTime > 0) {
            this.html5Video.currentTime = this.currentTime;
            this.html5Video.play();
          }
          else {
            this.progressFill.style.width = `0%`;
            this.html5Video.play();
          }
        }
        else
          this.html5Video.play();
        //    console.log(this.playBtn);
        if (!this.config.cutPicture)
          this.playBtn.classList.toggle(`${this.config.videoID}-paused`);
      }
    }
    else {
      if (this.canvas.paused()) {
        if (this.config.isPlayback) {
          if (this.currentTime > 0) {
            this.html5Video.currentTime = this.currentTime;
            this.canvas.play();
          }
          else {
            this.progressFill.style.width = `0%`;
            this.canvas.play();
          }
        }
        else
          this.canvas.play();
        //    console.log(this.playBtn);
        if (!this.config.cutPicture)
          this.playBtn.classList.toggle(`${this.config.videoID}-paused`);
      }
    }

  }
  killPlayer() {
    return new Promise((resolve, reject) => {
      console.log('Kill player chủ động');
      try {
        this.pauseVideo();
        // this.canvas.dispose();
        resolve(true)
      } catch (error) {
        console.log(error);
        reject(false);
        // resolve(true);
      }
    })

  }
  pauseVideo() {
    if (this.config.service.toLowerCase() === 'hls') {
      console.log('pause hls')
      if (!this.html5Video.paused) {
        this.statusTxt = this.statusConfig.stop.text
        this.changeStatusIconColor('stop')

        if (this.frameCheckTimeout != null)
          clearTimeout(this.frameCheckTimeout);

        if (!this.html5Video.paused) {
          console.log('Stop hit!')
          this.playerStopIntentionally = true;
          this.html5Video.pause()
        }
        this.playBtn.classList.toggle(`${this.config.videoID}-paused`);

        if (this.config.cutPicture)
          clearTimeout(this.timeoutForReDrawing);
      }
    }
    else {
      console.log('pause videojs')
      if (!this.canvas.paused()) {
        this.statusTxt = this.statusConfig.stop.text
        this.changeStatusIconColor('stop')

        if (this.frameCheckTimeout != null)
          clearTimeout(this.frameCheckTimeout);

        if (!this.canvas.paused()) {
          console.log('Stop hit!')
          this.playerStopIntentionally = true;
          this.canvas.pause()
        }
        this.playBtn.classList.toggle(`${this.config.videoID}-paused`);

        if (this.config.cutPicture)
          clearTimeout(this.timeoutForReDrawing);
      }
    }

  };

  private createStyle(style: string): void {
    const styleElement = document.createElement('style');
    styleElement.appendChild(document.createTextNode(style));
    this.el.nativeElement.appendChild(styleElement);
  }
  ngOnDestroy() {
    console.log('Player is about to be removed');
    // this.canvas.dispose();
  }
  restartPlayer() {
    this.statusTxt = this.statusConfig.restarting.text
    this.changeStatusIconColor('restarting')

    this.frameRecevingTime = null
    if (this.frameCheckTimeout != null)
      clearTimeout(this.frameCheckTimeout)

    console.log('Restart Hit --------------')
    this.resetBtn.classList.add(`${this.config.videoID}-reset-btn-rotation`);
    // if (!this.playBtn.classList.contains(`${this.config.videoID}-paused`))
    //   this.playBtn.classList.add(`${this.config.videoID}-paused`)

    if (this.config.isPlayback) {
      this.progressFill.style.width = `100%`;
      this.currentTime = 0;
      this.fpsCounter = 0;
    }

    this.pauseVideo();
    setTimeout(() => {
      this.playVideo();
    }, 1000);
    setTimeout(() => {
      this.resetBtn.classList.remove(`${this.config.videoID}-reset-btn-rotation`);
    }, 3000);
  }
  recordPlayback() {
    let isHLS = this.config.service.toLowerCase() == 'hls' ? true : false;
    if ((isHLS && !this.isRecording && !this.html5Video.paused)
      || (!this.isRecording && !this.canvas.paused())) {
      this.isRecording = true;
      let startTime

      this.recordBtn.classList.add(`${this.config.videoID}-record-btn-blink`);
      let videosrc = isHLS ? this.html5Video : document.querySelector(`#${this.config.videoID} video`);
      this.videoStream = (videosrc as any).captureStream ? (videosrc as any).captureStream(30) : (videosrc as any).mozCaptureStream(30);
      this.mediaRecorder = new MediaRecorder(this.videoStream);

      let self = this;
      this.recordedChunk = [];
      this.mediaRecorder.ondataavailable = function (e) {
        self.recordedChunk.push(e.data);
      };

      this.mediaRecorder.onstop = function (e) {
        let duration = Date.now() - startTime;

        let a = document.createElement("a") as HTMLAnchorElement;
        document.body.appendChild(a);
        a.setAttribute('style', 'display: none;');

        let blobHasNoTime = new Blob(self.recordedChunk, { 'type': 'video/webm' });

        fixWebmDuration(blobHasNoTime, duration, { logger: false })
          .then(function (fixedBlob) {
            let videoURL = URL.createObjectURL(fixedBlob);
            a.href = videoURL;
            a.download = new Date().toLocaleTimeString();
            a.click();
            window.URL.revokeObjectURL(videoURL);
            self.recordedChunk = [];
          });
      };
      this.mediaRecorder.start();
      startTime = Date.now();
    }
    else {
      if (this.mediaRecorder != null) {
        this.mediaRecorder.stop();
        this.mediaRecorder = null;
        this.videoStream = null;
      }
      this.isRecording = false;
      this.recordBtn.classList.remove(`${this.config.videoID}-record-btn-blink`)
    }

  }

  public snapshotTaking() {
    let isHLS = false;
    if (this.config.service.toLowerCase() === 'hls')
      isHLS = true;

    if (!isHLS)
      this.canvasAfterReady.pause()
    else
      this.html5Video.pause()

    let canvas = document.getElementById(this.config.videoID + '-canvas-wraper') as HTMLCanvasElement;
    let videosrc
    if (!isHLS)
      videosrc = document.querySelector(`#${this.config.videoID} video`) as HTMLVideoElement;
    else
      videosrc = this.html5Video
    canvas.width = videosrc.videoWidth;
    canvas.height = videosrc.videoHeight;
    let context = canvas.getContext('2d');
    context.drawImage(videosrc, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      let a = document.createElement("a") as HTMLAnchorElement;
      a.setAttribute('style', 'display: none;');
      a.href = URL.createObjectURL(blob);
      a.download = new Date().toLocaleTimeString();
      a.click();
      a.remove();
      setTimeout(() => {
        if (!isHLS)
          this.canvasAfterReady.play()
        else
          this.html5Video.play()
      }, 2000);
    });
  }

  changeImgSource(event, newSrc) {
    // console.log(event, newSrc);
    event.target.src = newSrc;
  }
  changeStatusIconColor(status) {
    setTimeout(() => {
      if (this.statusIcon == null) {
        this.statusIcon = document.querySelector(`.${this.config.videoID}-player-status-icon`);
        //  console.log(this.statusIcon)
      }
      try {
        if (this.statusIcon != null)
          switch (status) {
            case "loading":
              this.statusIcon.style.backgroundColor = this.statusConfig.loading.iconColor
              break;
            case "end":
              this.statusIcon.style.backgroundColor = this.statusConfig.end.iconColor
              break;
            case "running":
              this.statusIcon.style.backgroundColor = this.statusConfig.running.iconColor
              break;
            case "stop":
              this.statusIcon.style.backgroundColor = this.statusConfig.stop.iconColor
              break;
            case "restarting":
              this.statusIcon.style.backgroundColor = this.statusConfig.restarting.iconColor
              break;
            default:
              this.statusIcon.style.backgroundColor = "red"
          }
      } catch (error) {
        console.log(error)
      }

    }, 500);

  }
  togglePTZMode() {
    console.log('Clicked PTZ', this.isPTZShown);
    if (this.isPTZShown) {
      this.isPTZShown = false;
      this.ptzControlGroup.style.visibility = "hidden";
    }
    else {
      this.isPTZShown = true;
      this.ptzControlGroup.style.visibility = "visible";
      // const divPtz = this.divPtzChildren.first.nativeElement;
      //   console.log('divPtz', this.ptzControlGroupRight);
      // this.ptzControlGroupLeft.style.width = '20%';
      // this.ptzControlGroupLeft.style.height = '100%';
      // this.ptzControlGroupRight.style.width = '20%';
      // setTimeout(() => {
      //   const clrRow = divPtz.getElementsByClassName(this.config.videoID + '-ptz-controls-left');
      //   console.log('clrRow', clrRow);
      //   if (clrRow.length > 0) {
      //     for (let i = 0; i < clrRow.length; i++) {
      //       //     const btn0 = clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[0];
      //       //     const dBtn0 = btn0.getElementsByTagName("cds-icon")[0];
      //       // const b = window.getComputedStyle(clrRow[i]);
      //       clrRow[i].setAttribute("style", "width:20%;");
      //       const b = clrRow[i].getAttribute('style');
      //       // console.log('b', clrRow, b);
      //     }
      //   }
      // }, 300);
    }
  }
  onDownloadVideo() {
    this.downloadVideo.emit(`${this.config.videoID}`);
  }

  // changeMode() {
  //   let tam: any;
  //   // console.log('statusModel:', this.option, e.target.value);
  //   // let status = this.onMode(this.mode);
  //   // console.log('statusModel:', status);
  //   switch (this.statusModel) {
  //     case '1':
  //       tam = 'rtsp';
  //       break;
  //     case '2':
  //       tam = 'mjpeg';
  //       break;
  //     case '3':
  //       tam = 'ws';
  //       break;
  //     default:
  //       tam = 'hls'
  //   }
  //   // console.log('tam:', tam);
  //   this.dichVu.emit(tam);
  // }
  // changeStream() {
  // let tam: any;
  // switch (this.statusLuong) {
  //   case 0:
  //     tam = 'chinh';
  //     break;
  //   case 1:
  //     tam = 'phu';
  //     break;
  // }
  //   let tam: any;
  //   // console.log(this.statusLuong);
  //   switch (this.statusLuong) {
  //     case 0:
  //       tam = 'chinh';
  //       this.kieu.mjpeg = this.kieuDichVu.mjpeg;
  //       this.kieu.rtsp = this.kieuDichVu.rtsp;
  //       break;
  //     case 1:
  //       tam = 'phu';
  //       this.kieu.rtsp = false;
  //       this.kieu.mjpeg = false;
  //       this.statusModel = 0;
  //       break;
  //   }
  //   //   console.log(tam);
  //   this.stream.emit(tam);
  //   // this.stream.emit(tam);
  // }
  videoFrameUpdate() {
    let tam
    if (this.config.service.toLowerCase() == 'hls')
      tam = this.html5Video
    else
      tam = document.getElementById(this.config.videoID + '_html5_api');
    // console.log('Frame Updated:' + tam)
    if (tam !== null) {
      this.canvasDisplaylayCTX.drawImage(
        tam,
        0,
        0,
        this.canvas_display.width,
        this.canvas_display.height
      );
      this.cutFrameToSubview();
      //wait approximately 16ms and run again
      this.timeoutForReDrawing = setTimeout(() => {
        this.videoFrameUpdate();
      }, 160);
    }
  }
  initCanvasDisplay() {
    let video
    if (this.config.service.toLowerCase() == 'hls')
      video = this.html5Video
    else
      video = <any>document.getElementById(this.config.videoID + '_html5_api')
    // console.log(video);
    this.canvas_display.width = video.videoWidth;
    this.canvas_display.height = video.videoHeight;
    this.resizeCanvasToDisplaySize(this.canvas_display);
    // console.log(this.canvas_display.width);
    this.canvas_overlay1.width = this.canvas_display.videoWidth;
    this.canvas_overlay1.height = this.canvas_display.videoHeight;
    this.resizeCanvasToDisplaySize(this.canvas_overlay1);
    // console.log(this.canvas_overlay1);
    this.canvas_overlay2.width = this.canvas_display.videoWidth;
    this.canvas_overlay2.height = this.canvas_display.videoHeight;
    this.resizeCanvasToDisplaySize(this.canvas_overlay2);

    this.canvasOverlayCTX1.font = "bold 20px verdana, sans-serif";
    this.canvasOverlayCTX1.fillStyle = "#00F000";
    this.canvasOverlayCTX1.strokeStyle = "#00F000";
    this.canvasOverlayCTX1.setLineDash([6]);
    this.canvasOverlayCTX1.lineWidth = 4;

    // this.canvasOverlayCTX2.font = "bold 20px verdana, sans-serif";
    // this.canvasOverlayCTX2.fillStyle = "#00F000";
    this.canvasOverlayCTX2.strokeStyle = "#00F000";
    this.canvasOverlayCTX2.fillStyle = "#00F000";
    this.canvasOverlayCTX2.font = "bold 20px verdana, sans-serif";
    // this.canvasOverlayCTX2.font = "9px sans-serif";
    this.canvasOverlayCTX2.textAlign = 'left';
    this.canvasOverlayCTX2.setLineDash([6]);
    this.canvasOverlayCTX2.lineWidth = 4;

    this.videoFrameUpdate()
  }
  canvasOnMouseDown(e) {
    if (this.config.cutPicture) {
      if (!this.html5Video.paused && this.chkItemOfArrNull(this.currentRecList)) {
        // console.log('mousedown')
        e.preventDefault();
        e.stopPropagation();
        // save the starting x/y of the rectangle  
        let canvasOverlayMouse = this.getMousePos(this.canvas_overlay2, e)
        this.startX = canvasOverlayMouse.x;
        this.startY = canvasOverlayMouse.y;
        // set a flag indicating the drag has begun
        this.isDown = true;
        // console.log('canvasOverlayMouse: ', canvasOverlayMouse)    }
        // }
      } else
        this.ser.showInfo('Đã cắt đủ layer!');
    }
  }
  canvasOnMouseUp(e) {
    if (this.config.cutPicture) {
      if (!this.html5Video.paused) {
        // console.log('mouseup')
        e.preventDefault();
        e.stopPropagation();
        // the drag is over, clear the dragging flag
        this.isDown = false;
        let tam;
        try {
          this.canvasOverlayCTX1.clearRect(0, 0, this.canvas_overlay1.width, this.canvas_overlay1.height);
          this.canvasOverlayCTX2.strokeRect(this.prevStartX, this.prevStartY, this.prevWidth, this.prevHeight);
          let t = {
            x: this.prevStartX, y: this.prevStartY, width: this.prevWidth, height: this.prevHeight,
            // gl_x: this.gl_prevStartX, gl_y: this.gl_prevStartY, gl_width: this.gl_prevWidth, gl_height: this.gl_prevHeight,
          }
          // console.log(this.currentRecList);
          for (let i = 0; i < this.currentRecList.length; ++i) {
            if (this.currentRecList[i] === null) {
              this.currentRecList[i] = t;
              // this.canvasCTX2.scale(1, 1);
              this.canvasOverlayCTX2.fillText(i + 1, this.prevStartX + 5, this.prevStartY + 2);
              // this.canvasCTX2.filter = 'none';
              tam = { id: this.config.videoID + '-subview-' + i, idx: i }
              setTimeout(() => {
                this.ser.transferData('recVideo', tam);
              }, 300);
              return false;
            }
          }
          // this.currentRecList.push({
          //   x: this.prevStartX, y: this.prevStartY, width: this.prevWidth, height: this.prevHeight
          // })
          // this.canvasOverlayCTX2.fillText(this.currentRecList.length, this.prevStartX + 5, this.prevStartY + 5);
        } catch (error) {
          console.log(error)
        }
      }
    }

  }
  canvasOnMouseMove(e) {
    if (this.config.cutPicture) {
      if (!this.html5Video.paused) {
        // console.log('mousemove')

        e.preventDefault();
        e.stopPropagation();
        // if we're not dragging, just return
        if (!this.isDown) {
          return;
        }
        // get the current mouse position
        let canvasMouse = this.getMousePos(this.canvas_overlay1, e)

        // console.log(canvasMouse, glMouse)
        let mouseX = canvasMouse.x;
        let mouseY = canvasMouse.y;

        // calculate the rectangle width/height based
        // on starting vs current mouse position
        let width = mouseX - this.startX;
        let height = mouseY - this.startY;
        //  console.log(width, height);
        // clear the canvas
        this.canvasOverlayCTX1.clearRect(0, 0, this.canvas_overlay1.width, this.canvas_overlay1.height);
        // draw a new rect from the start position 
        // to the current mouse position
        this.canvasOverlayCTX1.strokeRect(this.startX, this.startY, width, height);

        this.prevStartX = this.startX;
        this.prevStartY = this.startY;

        this.prevWidth = width;
        this.prevHeight = height;
      }
    }
  }
  canvasOnMouseOut(e) {
    if (this.config.cutPicture) {
      if (!this.html5Video.paused) {
        // console.log('mouseout')

        e.preventDefault();
        e.stopPropagation();
        // the drag is over, clear the dragging flag
        this.isDown = false;
      }
    }

  }
  getMousePos(canvas, evt) {
    var rect = canvas.getBoundingClientRect(), // abs. size of element
      scaleX = canvas.width / rect.width,    // relationship bitmap vs. element for x
      scaleY = canvas.height / rect.height;  // relationship bitmap vs. element for y

    return {
      x: (evt.clientX - rect.left) * scaleX,   // scale mouse coordinates after they have
      y: (evt.clientY - rect.top) * scaleY     // been adjusted to be relative to element
    }
  }
  clearRec(indexToRemove) {
    //Pop the rec from current list. then clear all recs;
    this.currentRecList[indexToRemove] = null;
    // this.currentRecList.splice(indexToRemove, 1);
    this.canvasOverlayCTX1.clearRect(0, 0, this.canvas_overlay1.width, this.canvas_overlay1.height);
    this.canvasOverlayCTX2.clearRect(0, 0, this.canvas_overlay2.width, this.canvas_overlay2.height);

    // Redraw the rest in the list
    for (let i = 0; i < this.currentRecList.length; ++i) {
      if (this.currentRecList[i] !== null) {
        let rec = this.currentRecList[i];
        this.canvasOverlayCTX2.strokeRect(rec.x, rec.y, rec.width, rec.height);
        this.canvasOverlayCTX2.fillText((i + 1) + '', rec.x + 5, rec.y + 2);
      }
    }
  }
  cutFrameToSubview() {
    let subview: any;
    return new Promise((resolve, reject) => {
      try {
        for (let i = 0; i < this.currentRecList.length; ++i) {
          if (this.currentRecList[i] !== null) {
            let rec = this.currentRecList[i];
            // console.log(rec)
            let cropWidth = rec.width
            let cropHeight = rec.height
            subview = <any>document.getElementById(this.config.videoID + '-subview-' + i);
            let height = subview.height;
            var ctxSub = subview.getContext('2d');
            //preserver the aspect ratio of the original frame cut
            let ratio = cropHeight / cropWidth;
            let width = Math.round(subview.height / ratio);
            ctxSub.drawImage(this.canvas_display, rec.x, rec.y, cropWidth, cropHeight, subview.width / 2 - width / 2, subview.height / 2 - height / 2, width, height);
          }

        }
        resolve(true)
      } catch (error) {
        console.log(error)
      }
    })

  }
  resizeCanvasToDisplaySize(canvas) {
    // Lookup the size the browser is displaying the canvas in CSS pixels.
    //  console.log(canvas);
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    // Check if the canvas is not the same size.
    const needResize = canvas.width !== displayWidth ||
      canvas.height !== displayHeight;

    if (needResize) {
      // Make the canvas the same size
      canvas.width = displayWidth;
      canvas.height = displayHeight;
    }

    return needResize;
  }
  chkItemOfArrNull(arr): boolean {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === null)
        return true;
    }
    // console.log(arr)
    return false;
  }
  ngOnChanges(changes: SimpleChanges) {
    for (let property in changes) {
      if (property === 'mode') {
        console.log('Previous:', changes[property].previousValue);
        console.log('Current:', changes[property].currentValue);
        console.log('FirstChange:', changes[property].firstChange);
        // this.checked = changes[property].currentValue == 'mở' ? true : false;
        // let tam = changes[property].currentValue;
        // console.log('Previous:', tam);
        // if (this.setRole.length > 0)
        //   setTimeout(() => {
        //     this.setcheckedTable(this.setRole);
        //   }, 200);

      }
    }
  }
  onMode(mode) {
    switch (mode) {
      case '1': return 1;
      case '2': return 2;
      case '3': return 3;
      case '0': return 0;
      // default: this.statusModel = 0; break;
    }
    // return this.statusModel;
  }

  async getTestConnect() {
    const res = await this.api.getTest_Connection(this.addPtz, this.userPtz, this.passPtz, this.portPtz.toString());
    console.log('r', res)
    if (res.code == 1) {
      return true
    }
    else
      return false;
  }
  getMoveUpPtz() {
    // console.log('Up');
    if (this.getTestConnect()) {
      this.move(0, this.stepPanTilt, 0, 'UP');
    } else
      this.ser.showWarn('lỗi, camera không xoay lên được');
  }
  getMoveLeftPtz() {
    if (this.getTestConnect()) {
      this.move(-this.stepPanTilt, 0, 0, 'LEFT');
    } else
      this.ser.showWarn('lỗi, camera không xoay trái được');

  }
  getMoveRightPtz() {
    if (this.getTestConnect()) {
      this.move(this.stepPanTilt, 0, 0, 'RIGHT');
    } else
      this.ser.showWarn('lỗi, camera không xoay phải được');

  }
  getMoveDownPtz() {
    // console.log('Down');
    if (this.getTestConnect()) {
      this.move(0, -this.stepPanTilt, 0, 'DOWN');
    } else
      this.ser.showWarn('lỗi, camera không xoay xuống được');

  }
  async getMoveHomePtz() {
    // console.log('Home')
    const res = await this.api.getMoveHomePtz(this.addPtz, this.userPtz, this.passPtz, this.portPtz.toString());
    if (res.code !== 1)
      this.ser.showWarn('camera không xoay được! Vui lòng kiểm tra chương trình!');
  }
  async move(x: number, y: number, z: number, opt: string) {
    return new Promise(async resolve => {
      // console.log(resolve)
      const resStatus = await this.api.getStatusPtz(this.addPtz, this.userPtz, this.passPtz, this.portPtz.toString());
      //  console.log('res', resStatus);
      if (resStatus.code == 1) {
        let tam = resStatus.data.ptzstatus.position;
        let newX = tam.x + x;
        let newY = tam.y + y;
        let newZ = tam.zoom + z;
        console.log(newX, newY, newZ, opt);
        switch (opt) {
          case 'UP':
            if (newX >= 1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera lên!');
              return false;
            }
            break;
          case 'DOWN':
            if (newX <= -1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera xuống!');
              return false;
            }
            break;
          case 'LEFT':
            if (newY >= 1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay trái camera !');
              return false;
            }
            break;
          case 'RIGHT':
            if (newY <= -1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay phải camera!');
              return false;
            }
            break;
          case 'IN':
            if (newZ >= 1) {
              this.ser.showWarn('Lỗi, tới hạn góc zoomin camera!');
              return false;
            }
            break;
          case 'OUT':
            if (newZ <= 0) {
              this.ser.showWarn('Lỗi, tới hạn góc zoomout camera!');
              return false;
            }
            break;
        }
        // console.log(resStatus.data.ptzstatus, newZ)
        const res = await this.api.getMovePtz(this.addPtz, this.userPtz, this.passPtz, this.portPtz.toString(), newX, newY, newZ, this.isAbsolute);
        if (res.code !== 1)
          this.ser.showWarn('Lỗi! Vui lòng kiểm tra chương trình!')
      }
    })
  }
  getZoomIn() {
    // console.log('IN')
    if (this.getTestConnect()) {
      this.move(0, 0, this.stepZoom, 'IN');
    } else
      this.ser.showWarn('lỗi, không phóng lớn được');
  }
  getZoomOut() {
    //  console.log('OUT')
    if (this.getTestConnect()) {
      this.move(0, 0, -this.stepZoom, 'OUT');
    } else
      this.ser.showWarn('lỗi, không phóng lớn được');
  }
  motionClick() {
    if (this.motionObj.motionDetection)
      this.motionObj.motionDetection = false
    else {
      this.motionObj.motionDetection = true;
      let self = this;
      requestAnimationFrame(() => {
        self.motionDectionFn(self.motionObj, self.html5Video)
      });
    }
  }

  motionDectionFn(motionObj, html5Video) {
    let self = this;
    if (motionObj.motionDetection) {
      try {
        if (!html5Video.paused && !html5Video.ended) {
          // console.log(html5Video)
          motionObj.mcap.read(motionObj.msrc);
          cv.cvtColor(motionObj.msrc, motionObj.mgray, cv.COLOR_RGBA2GRAY);
          cv.GaussianBlur(motionObj.mgray, motionObj.mgray, new cv.Size(21, 21), 0, 0, cv.BORDER_DEFAULT);
          cv.absdiff(motionObj.mgray, motionObj.mprevGray, motionObj.mdiff);
          cv.threshold(motionObj.mdiff, motionObj.mdiff, 25, 255, cv.THRESH_BINARY);
          cv.dilate(motionObj.mdiff, motionObj.mdiff, cv.Mat.ones(5, 5, cv.CV_8U), new cv.Point(-1, -1), 1);
          let contours = new cv.MatVector();
          let hierarchy = new cv.Mat();
          cv.findContours(motionObj.mdiff, contours, hierarchy, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE);

          let motionDetected = false;
          for (let i = 0; i < contours.size(); ++i) {
            let cnt = contours.get(i);
            let rect = cv.boundingRect(cnt);
            if (rect.width > 10 && rect.height > 10) {
              let color = new cv.Scalar(255, 0, 0, 255);
              cv.rectangle(motionObj.msrc, new cv.Point(rect.x, rect.y), new cv.Point(rect.x + rect.width, rect.y + rect.height), color, 2);
              // Set motion detected to true
              motionDetected = true;
            }
            cnt.delete();
          }

          // If motion is detected, trigger the notification
          if (motionDetected) {
            // console.log('Motion detected!');
            if (self.lastMotionAlert == null) {
              self.lastMotionAlert = moment().valueOf();
            }
            else {
              let current = moment().valueOf();
              let diff = current - self.lastMotionAlert;
              if (diff >= 5000) {
                //kiểm tra trong khoảng 5s gần nhất có chuyển động hay không, nếu có thì bỏ qua cảnh báo này.
                self.lastMotionAlert = current;
                self.motionAlert.emit({
                  timestamp: self.lastMotionAlert
                })
                console.log(self.lastMotionAlert)
              }
            }
          }

          // Show the processed frame on the canvas
          let id = self.config.videoID + '-canvas-wraper';
          cv.imshow(id, motionObj.msrc);
          // Store the current grayscale image as the previous one for the next iteration
          motionObj.mprevGray = motionObj.mgray.clone();

          // Clean up
          contours.delete(); hierarchy.delete();
          requestAnimationFrame(() => {
            self.motionDectionFn(motionObj, html5Video)
          });
        }
      } catch (err) {
        console.error(err);
      }
    }
  }
  getListFileVideo() {
    this.dichVu.emit(this.config);
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      console.log(result)

    });
  }

}
