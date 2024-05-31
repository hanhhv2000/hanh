/// <reference types="@types/dom-mediacapture-record" />

import { Component, ElementRef, Input, OnInit, NgZone, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { setupCanvas } from '../../../assets/web-gl-render.js';
import { bind, getFps, rendererClear } from '../../../assets/wcjs-render.js';
import * as moment from 'moment';
import fixWebmDuration from "fix-webm-duration";
import { AppConfigService } from '../../services/app-config.service';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from '../../services/api.service';
//import { ShareDataService } from 'src/app/pages/share-data.service.js';
import axios from 'axios';
// import { reject } from 'lodash';

declare var Panzoom
@Component({
  selector: 'app-ivmsplayer',
  templateUrl: './ivmsplayer.component.html',
  styleUrls: ['./ivmsplayer.component.css']
})
export class IvmsplayerComponent implements OnInit {
  @Output('fullScreen') fullScreen = new EventEmitter<any>();
  @Output('downloadVideo') downloadVideo = new EventEmitter<any>();
  @Output('dichVu') dichVu = new EventEmitter<any>();
  @Output('stream') stream = new EventEmitter<any>();
  @Input() arrSub: any;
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
  // @Input() kieuLuong: any;
  // statusModel: any = [];
  // statusLuong: any = [];
  // kieuDichVu: any = [];
  // lenArrSub: number;
  // a_sub: any = [];
  //Extra Canvas Att for Drawing
  private canvasOverlay1
  private canvasOverlay2
  private canvasCTX1
  private canvasCTX2
  // this flage is true when the user is dragging the mouse
  private isDown = false;
  // these vars will hold the starting mouse position
  private startX;
  private startY;
  private prevStartX = 0;
  private prevStartY = 0;
  private prevWidth = 0;
  private prevHeight = 0;
  private gl_startX;
  private gl_startY;
  private gl_prevStartX = 0;
  private gl_prevStartY = 0;
  private gl_prevWidth = 0;
  private gl_prevHeight = 0;
  public currentRecList = [];



  //LIBRAY SETUP
  private panzoom
  private canvas
  private renderContext
  private webChimeraPlayer
  private renderer
  private rendererOption = {
    fallbackRenderer: true
  }
  //ELEMENT SELECTORS
  private player
  private playBtn
  private resetBtn
  private recordBtn
  private snapshotBtn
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
  private listOfSVG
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
  private isPTZShown = false
  private isPlayerInitialized = null
  private playtimeNumber = 0;
  private playtimeCounter = null;
  private defaultRefreshPlayerTime = 3600;
  // luong = false;

  private hiddenJPEG
  private isTranscoderPlaying = false;
  private isMjpegStreamAlive = false;
  private addPtz: string;
  private userPtz: string;
  private passPtz: string;
  private portPtz: string;
  private stepPanTilt: number = 0.05;
  private isAbsolute: boolean = true;
  private stepZoom: number = 0.05;

  constructor(public appConfig: AppConfigService, private el: ElementRef, private api: ApiService,
    private zone: NgZone, public host: ElementRef<HTMLElement>, private ser: ShareDataService
  ) { }

  //Các hàm dùng riêng cho v2, force player1 sử dụng mjpeg từ client transcoder.

  mjpeg_adjustInputConfig() {
    this.config.service = 'mjpeg';
    this.config.isPlayback = false;
  }
  async initializeMjpegStream() {
    return new Promise((resolve, reject) => {
      try {
        // let url = `http://127.0.0.1:1111/send_mjpeg/${this.config.videoID}/@@@${this.config.url}`;
        if (!this.config.url.startsWith('http://127.0.0.1:1111'))
          this.config.url = `http://127.0.0.1:1111/send_mjpeg/${this.config.videoID}/@@@${this.config.url}`;

        console.log('here', this.config.url);
        axios.post(this.config.url, {}, { headers: { 'Content-Type': 'text/plain' } });

        setTimeout(() => {
          console.log('mjpeg stream is created')
          this.isMjpegStreamAlive = true;
          resolve(true)
        }, 3000);

      } catch (error) {
        console.log('Fail to init mjpeg stream', error)
        reject(false)
      }
    })

  }
  canvasOnMouseDown(e) {
    console.log('Trang thai player' + this.isTranscoderPlaying, 'Trang thai mjpeg' + this.isMjpegStreamAlive, 'Danh sách hiện tại' + this.chkItemOfArrNull(this.currentRecList))
    if (this.config.cutPicture) {
      if (((this.webChimeraPlayer != null && this.webChimeraPlayer.playing) || this.isTranscoderPlaying) && this.chkItemOfArrNull(this.currentRecList)) {
        //  console.log('mousedown')
        e.preventDefault();
        e.stopPropagation();
        // save the starting x/y of the rectangle  
        let canvasOverlayMouse = this.getMousePos(this.canvasOverlay1, e)
        let webGLMouse = this.getMousePos(this.canvas, e)
        this.startX = canvasOverlayMouse.x;
        this.startY = canvasOverlayMouse.y;
        this.gl_startX = webGLMouse.x;
        this.gl_startY = webGLMouse.y;
        // set a flag indicating the drag has begun
        this.isDown = true;
        // console.log('canvasOverlayMouse: ', canvasOverlayMouse)
        // console.log('webGLMouse: ', webGLMouse)
      } else
        this.ser.showInfo('Đã cắt đủ layer!');
    }

  }
  canvasOnMouseUp(e) {
    if (this.config.cutPicture) {
      if ((this.webChimeraPlayer != null && this.webChimeraPlayer.playing) || this.isTranscoderPlaying) {
        // console.log('mouseup') 
        e.preventDefault();
        e.stopPropagation();
        let tam: any;
        // the drag is over, clear the dragging flag 
        this.isDown = false;
        try {
          if (this.diffPercent(this.prevHeight, this.prevWidth) > 20 && this.prevWidth > 5) {
            //  this.canvasCTX2.beginPath();
            // this.canvasCTX2.arc(this.prevStartX + 10, this.prevStartY, 5, 0, 2 * Math.PI);
            this.canvasCTX2.strokeRect(this.prevStartX, this.prevStartY, this.prevWidth, this.prevHeight);
            let t = {
              x: this.prevStartX, y: this.prevStartY, width: this.prevWidth, height: this.prevHeight,
              gl_x: this.gl_prevStartX, gl_y: this.gl_prevStartY, gl_width: this.gl_prevWidth, gl_height: this.gl_prevHeight,
            }

            // if (this.currentRecList.length < 5) {
            //   this.currentRecList.push({
            //     x: this.prevStartX, y: this.prevStartY, width: this.prevWidth, height: this.prevHeight,
            //     gl_x: this.gl_prevStartX, gl_y: this.gl_prevStartY, gl_width: this.gl_prevWidth, gl_height: this.gl_prevHeight,
            //   })
            //   tam = { id: this.config.videoID + '-subview-' + (this.currentRecList.length - 1), idx: this.currentRecList.length - 1 }
            //   setTimeout(() => {
            //     this.ser.transferData('recVideo', tam);
            //   }, 300);
            //   this.canvasCTX2.fillText(this.currentRecList.length, this.prevStartX + 5, this.prevStartY + 2);
            // } else {
            for (let i = 0; i < this.currentRecList.length; ++i) {
              if (this.currentRecList[i] === null) {
                this.currentRecList[i] = t;
                // this.canvasCTX2.scale(1, 1);
                this.canvasCTX2.fillText(i + 1, this.prevStartX + 5, this.prevStartY + 2);
                // this.canvasCTX2.filter = 'none';
                tam = { id: this.config.videoID + '-subview-' + i, idx: i }
                setTimeout(() => {
                  this.ser.transferData('recVideo', tam);
                }, 300);
                return false;
              }
            }
          }
          // }
          // else {
          //   this.canvasCTX1.clearRect(0, 0, this.canvasOverlay1.width, this.canvasOverlay1.height);
          // }
        } catch (error) {
          console.log(error)
        }
      }
    }
  }
  canvasOnMouseMove(e) {
    if (this.config.cutPicture) {
      if ((this.webChimeraPlayer != null && this.webChimeraPlayer.playing) || this.isTranscoderPlaying) {
        // console.log('mousemove') 
        e.preventDefault();
        e.stopPropagation();
        // if we're not dragging, just return 
        if (!this.isDown) {
          return;
        }
        // get the current mouse position 
        let canvasMouse = this.getMousePos(this.canvasOverlay1, e)
        let glMouse = this.getMousePos(this.canvas, e)

        //checkIfMouseReallyMove 
        if (canvasMouse.x != this.startX && canvasMouse.y != this.startY) {
          // console.log(canvasMouse, glMouse) 
          let mouseX = canvasMouse.x;
          let mouseY = canvasMouse.y;
          let gl_mouseX = glMouse.x;
          let gl_mouseY = glMouse.y;
          // Put your mousemove stuff here 
          // calculate the rectangle width/height based 
          // on starting vs current mouse position 
          let width = mouseX - this.startX;
          let height = mouseY - this.startY;
          let gl_width = gl_mouseX - this.gl_startX;
          let gl_height = gl_mouseY - this.gl_startY;
          // console.log(width, height);
          // clear the canvas 
          this.canvasCTX1.clearRect(0, 0, this.canvasOverlay1.width, this.canvasOverlay1.height);

          // draw a new rect from the start position  
          // to the current mouse position 
          this.canvasCTX1.strokeRect(this.startX, this.startY, width, height);

          this.prevStartX = this.startX;
          this.prevStartY = this.startY;

          this.prevWidth = width;
          this.prevHeight = height;

          this.gl_prevStartX = this.gl_startX;
          this.gl_prevStartY = this.gl_startY;

          this.gl_prevWidth = gl_width;
          this.gl_prevHeight = gl_height;
        }
      }
    }

  }
  canvasOnMouseOut(e) {
    if (this.config.cutPicture) {
      if (((this.webChimeraPlayer != null && this.webChimeraPlayer.playing) || this.isTranscoderPlaying) && this.currentRecList.length < 5) {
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
    //Pop the rec from current list. then clear all recs
    this.currentRecList[indexToRemove] = null;
    // this.currentRecList.splice(indexToRemove, 1);
    this.canvasCTX2.clearRect(0, 0, this.canvasOverlay2.width, this.canvasOverlay2.height);
    this.canvasCTX1.clearRect(0, 0, this.canvasOverlay1.width, this.canvasOverlay1.height);
    // Redraw the rest in the list
    for (let i = 0; i < this.currentRecList.length; ++i) {
      if (this.currentRecList[i] !== null) {
        let rec = this.currentRecList[i];
        this.canvasCTX2.strokeRect(rec.x, rec.y, rec.width, rec.height);
        this.canvasCTX2.fillText((i + 1) + '', rec.x + 5, rec.y + 2);
      }
    }
    // const index = .indexOf(5);
    // if (index > -1) { // only splice array when item is found
    // this.a_sub.splice(indexToRemove, 1);
    this.arrSub[indexToRemove] = ''; // 2nd parameter means remove one item only
    console.log(this.currentRecList);
    // }

    //this.a_sub.
  }
  cutFrameToSubview() {
    //  console.log(this.currentRecList);
    let subview: any;
    return new Promise((resolve, reject) => {
      try {
        for (let i = 0; i < this.currentRecList.length; ++i) {
          if (this.currentRecList[i] !== null) {
            let rec = this.currentRecList[i];
            // console.log(rec)
            let cropWidth = rec.gl_width
            let cropHeight = rec.gl_height
            subview = <any>document.getElementById(this.config.videoID + '-subview-' + i);
            subview = <any>document.getElementById(this.config.videoID + '-subview-' + i);
            subview.width = Math.round(this.canvas.width / 3);
            var ctx2 = subview.getContext('2d');
            //preserver the aspect ratio of the original frame cut
            let ratio = cropWidth / cropHeight;
            // console.log(ratio, rec.width/rec.height)
            let height = Math.round(subview.width / ratio);
            subview.height = height;
            // console.log(subview.width, subview.height)
            // console.log(rec.gl_x, rec.gl_y, cropWidth, cropHeight)
            ctx2.drawImage(this.canvas, rec.gl_x, rec.gl_y, cropWidth, cropHeight, 0, 0, subview.width, subview.height);



            // var ctx2 = subview.getContext('2d');
            // let height = subview.height;
            // //preserver the aspect ratio of the original frame cut
            // let ratio = cropHeight / cropWidth;
            // let width = Math.round(subview.height / ratio);
            // ctx2.drawImage(this.canvas, rec.gl_x, rec.gl_y, cropWidth, cropHeight, subview.width / 2 - width / 2, subview.height / 2 - height / 2, width, height);
          }
        }

        resolve(true);
      } catch (error) {
        console.log(error)
      }
    })

  }
  diffPercent(a, b) {
    return 100 * Math.abs((a - b) / ((a + b) / 2));
  }
  resizeCanvasToDisplaySize(canvas) {
    // Lookup the size the browser is displaying the canvas in CSS pixels.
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
  refreshPlayer() {
    console.log('Player has run over ' + this.defaultRefreshPlayerTime)
    this.pauseVideo();
    setTimeout(() => {
      this.togglePlay();
    }, 5000);
  }
  ngOnInit(): void {
    //this.arrSub = [];
    this.setDefaultInput();
    if (this.appConfig.coreVer == 2)
      this.mjpeg_adjustInputConfig();
    if (this.config.isPTZ) {
      this.addPtz = this.config.configPtz.address;
      this.userPtz = this.config.configPtz.user;
      this.passPtz = this.config.configPtz.pass;
      this.portPtz = this.config.configPtz.port;
      // this.isPTZShown = true;
    }

    // if (this.kieu !== undefined) {
    //   this.kieuDichVu = this.kieu;
    //   // console.log('start: ' + this.mode, this.modeLuong);
    //   switch (this.mode) {
    //     case '1': this.statusModel = 1; break;
    //     case '2': this.statusModel = 2; break;
    //     case '3': this.statusModel = 3; break;
    //     default: this.statusModel = 0; break;
    //   }
    //   switch (this.modeLuong) {
    //     case '0':
    //       this.statusLuong = 0;
    //       break;
    //     // case '2': this.statusModel = 2; break;
    //     default: this.statusLuong = 1;
    //       this.kieu.rtsp = false;
    //       this.kieu.mjpeg = false;
    //       this.kieu.ws = false;
    //       this.statusModel = 0;
    //       break;
    //   }
    // }
    // if (this.config.restream !== undefined)
    //   this.config.restream = this.config.restream == 'chinh' ? 'chính' : 'phụ';
    // console.log('dichvu:', this.statusModel);
    // console.log(this.kieu);
  }
  setDefaultInput() {
    if (this.config.autoPlay == null)
      this.config.autoPlay = false;
    if (this.config.autoRestart == null)
      this.config.autoRestart = true
    if (this.config.isPTZ == null)
      this.config.isPTZ = false;
    if (this.config.isPlayback == null || this.config.service.toLowerCase() == 'mjpeg')
      this.config.isPlayback = false;
    if (this.config.codec == null)
      this.config.codec = 'h264';
    if (this.config.cutPicture == null)
      this.config.cutPicture = false;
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
      background-color: ${this.appConfig.primaryColor};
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
      z-index: 9999;
      text-overflow: ellipsis; 
      overflow: hidden; 
      white-space: nowrap;
    }
    .${this.config.videoID}-player-codec-txt{
      z-index: 9999;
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
    }  
    .${this.config.videoID}-player-right-dichvu{
      width: 18px ;
      height: 18px;  
      z-index: 9999;
      position: absolute;
      top: 8%;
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
    
    .${this.config.videoID}-player-zoom-btns{
      z-index: 9999;
      position: absolute;
      top: 19%;
      left: 5px;
      height:20%;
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
    }
    .${this.config.videoID}-ptz-controls-left {
      background-color: whitesmoke;
      opacity: 0.5;
      border-radius: 50%;
      height:100%;
      width:35%;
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
      height:100%;
      width:5%;
      margin: 50px 25px 25px 80px;
    }
    .${this.config.videoID}-ptz-controls-right-top {      
      height:20%;
      display:flex;      
    }
    .${this.config.videoID}-ptz-controls-right-bottom {      
      height:50%;
      width: 100%;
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
      width: 20px;
      height: 20px;  
      margin:auto;
      cursor: pointer;
     }
     .${this.config.videoID}-ptz-controls-right-top>img:active {      
      width: 23px;
      height: 23px;  
      margin:auto;
      cursor: pointer;
      background-color: yellow;
     }
    .${this.config.videoID}-controls {
      padding: 0;
      position: absolute;
      z-index: 2;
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
    if (this.panzoom != null)
      this.panzoom.reset()
  }
  getPlayerStatus() {
    if (!this.webChimeraPlayer.playing) {
      return false
    } else {
      return true
    }
  }
  getCurrentTime() {
    return this.currentTime;
  }
  uiAndLibsBinding() {
    this.listOfSVG = [
      `${this.config.videoID}-record-btn-svg`,
      `${this.config.videoID}-reset-btn-svg`,
      `${this.config.videoID}-snapshot-btn-svg`,
      `${this.config.videoID}-download-btn-svg`,
      `${this.config.videoID}-ptzSwitchBtn-svg`,
      `${this.config.videoID}-fullscreenBtn-svg`,
      // `${this.config.videoID}-player-right-luong-svg`
    ]
    this.canvas = document.getElementById(this.config.videoID);
    if (!this.config.cutPicture)
      this.panzoom = Panzoom(this.canvas, {
        panOnlyWhenZoomed: true,
        contain: "outside"
      })

    if (this.config.service.toLowerCase() == 'mjpeg') {

      this.initializeMjpegStream().then()
      {
        let self = this;
        this.renderContext = this.canvas.getContext('2d');
        this.hiddenJPEG = document.createElement('img') as HTMLImageElement;
        this.hiddenJPEG.onload = function () {
          setTimeout(() => {
            self.playerPlaceholder.style.visibility = "hidden";
          }, 2000);
          self.canvas.width = self.hiddenJPEG.naturalWidth;
          self.canvas.height = self.hiddenJPEG.naturalHeight;
          this.onload = null;
          //Default as 42 frames/second
          setInterval(draw, 42);
        };
        function draw() {
          // draw the img directly on 'direct'
          if (self.isTranscoderPlaying) {
            self.renderContext.drawImage(self.hiddenJPEG, 0, 0);
            if (self.config.cutPicture && self.currentRecList.length > 0)
              self.cutFrameToSubview();
          }
        }
        this.hiddenJPEG.src = `http://127.0.0.1:1111/get_mjpeg/${this.config.videoID}`;
      }
    }
    else {
      // this.renderContext = window.nw.require("webgl-video-renderer").setupCanvas(this.canvas);
      this.renderContext = setupCanvas(this.canvas);
      // console.log(this.renderContext.gl.getSupportedExtensions());
      console.log('Status of renderConetxt', this.renderContext)
      // this.renderer = window.nw.require("wcjs-renderer");
      // console.log('Status of render', this.renderer);
      let vlcOptions = [
        "--no-audio",
        "--http-reconnect",
        // "--width=480",
        // "--height=360"
      ]
      this.webChimeraPlayer = window.nw.require("webchimera.js").createPlayer(vlcOptions);
    }

    //For Drawing Rec
    if (this.config.cutPicture) {
      this.canvasOverlay1 = document.getElementById(this.config.videoID + '_canvasOverlay1') as HTMLCanvasElement;
      this.canvasOverlay2 = document.getElementById(this.config.videoID + '_canvasOverlay2') as HTMLCanvasElement;
      this.canvasOverlay1.width = this.canvas.width;
      this.canvasOverlay1.height = this.canvas.height;
      this.canvasOverlay2.width = this.canvas.width;
      this.canvasOverlay2.height = this.canvas.height;

      this.canvasCTX1 = this.canvasOverlay1.getContext("2d");
      this.canvasCTX2 = this.canvasOverlay2.getContext("2d");
      this.canvasCTX1.strokeStyle = "rgb(255, 153, 0)";
      this.canvasCTX1.setLineDash([6]);
      this.canvasCTX1.lineWidth = 1;
      this.canvasCTX2.strokeStyle = "rgb(255, 153, 0)";
      this.canvasCTX2.fillStyle = "#3ef456";
      this.canvasCTX2.font = "9px sans-serif";
      this.canvasCTX2.textAlign = 'left';
      this.canvasCTX2.setLineDash([6]);
      this.canvasCTX2.lineWidth = 1;
      this.prevStartX = 0;
      this.prevStartY = 0;
      this.prevWidth = 0;
      this.prevHeight = 0;
    }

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
      }, randomNumber * 5000);
    }
  }

  //PLAYER FUNCTIONS
  setSpeed(e, rate) {
    debugger
    this.speedBtns.forEach(speedBtn => {
      console.log(speedBtn)
      speedBtn.classList.remove(`${this.config.videoID}-active`)
    }
    );
    document.getElementById(e.srcElement.id).classList.add(`${this.config.videoID}-active`)
    this.webChimeraPlayer.input.rate = rate
  }
  private neatTime(time) {
    var minutes = Math.floor(time / 60000);
    var seconds = Number(((time % 60000) / 1000).toFixed(0));
    return (
      seconds == 60 ?
        (minutes + 1) + ":00" :
        minutes + ":" + (seconds < 10 ? "0" : "") + seconds
    );
  }
  private updateProgress() {
    this.progressFill.style.width = `${this.currentTime / this.webChimeraPlayer.input.length * 100}%`;
    this.textCurrent.innerHTML = `${this.neatTime(this.currentTime)} / `;
  }
  seekTime(time) {
    //time input is in seconds
    time = time * 1000;
    if (this.webChimeraPlayer != null && time < this.webChimeraPlayer.input.length) {
      let percentage = Math.floor(time * 100 / this.webChimeraPlayer.input.length);
      this.progressFill.style.width = `${percentage}%`;
      this.webChimeraPlayer.input.time = time;
      this.currentTime = time;
    }
  }
  setProgress(e) {
    const newTime = e.offsetX / this.progressSlider.offsetWidth;
    this.progressFill.style.width = `${newTime * 100}%`;
    console.log(this.webChimeraPlayer.input.length * newTime)
    this.webChimeraPlayer.input.time = newTime * this.webChimeraPlayer.input.length;
    this.currentTime = newTime * this.webChimeraPlayer.input.length;
  }
  togglePlay() {
    console.log('Trạng thái play của mjpeg', this.isTranscoderPlaying)
    if ((this.webChimeraPlayer != null && !this.webChimeraPlayer.playing) || !this.isTranscoderPlaying) {
      this.playVideo();
    } else {
      this.pauseVideo();
    }
  }
  private launchIntoFullscreen() {
    let container = document.querySelector(`.${this.config.videoID}-player-container`);
    //  console.log(container);
    this.fullScreen.emit({ id: `${this.config.videoID}`, status: true });
    //  this.ser.transferData('fullScreen', JSON.stringify(`${this.config.videoID}`));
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
      this.ptzControlGroupRight.style.width = '20%';
    }
  }
  private exitFullscreen() {
    // this.ser.transferData('fullScreen', '');
    // let container = document.querySelector(`.${this.config.videoID}-player-container`);
    this.fullScreen.emit({ id: `${this.config.videoID}`, status: false });
    let self = <any>document;
    if (self.exitFullscreen) {
      self.exitFullscreen();
    } else if (self.mozCancelFullScreen) {
      self.mozCancelFullScreen();
    } else if (self.webkitExitFullscreen) {
      self.webkitExitFullscreen();
    }
    if (this.config.isPTZ && this.isPTZShown) {
      this.ptzControlGroupLeft.style.width = '35%';
      this.ptzControlGroupRight.style.width = '35%';
    }
  }
  toggleFullscreen() {
    console.log('fullscreen click');
    this.fullscreen ? this.exitFullscreen() : this.launchIntoFullscreen()
    this.fullscreen = !this.fullscreen;
    setTimeout(() => {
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
      // let currentTime = moment().valueOf();
      // console.log(this.webChimeraPlayer)
      // let diff = currentTime - this.frameRecevingTime
      // console.log(diff)
      // if (diff >= 5000) {
      //   console.log('Chênh lệch giữa thời điểm hiện tại và last frame: ', diff)
      //   //Restart lại player 
      //   this.restartPlayer();
      // }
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
  //EVENT LISTENERS
  playVideo() {
    console.log('Trag thái mjpeg', this.isMjpegStreamAlive)
    if (this.webChimeraPlayer != null && !this.webChimeraPlayer.playing) {

      console.log('Play hit!')
      this.statusTxt = this.statusConfig.loading.text;
      this.changeStatusIconColor('loading')
      try {
        this.playerStopIntentionally = false
        let self = this;
        this.webChimeraPlayer.onLogMessage =
          function (level, message, format) {
            // console.log(message);
          }
        this.webChimeraPlayer.onStopped =
          function () {
            console.log('Player has been stopped ----------------');
            if (self.playtimeCounter != null && !self.config.isPlayback) {
              clearInterval(self.playtimeCounter);
              self.playtimeNumber = 0;
            }

            self.zone.run(() => {
              self.statusTxt = self.statusConfig.end.text
              self.changeStatusIconColor('end')

            });
            self.frameRecevingTime = null
            if (self.frameCheckTimeout != null)
              clearTimeout(self.frameCheckTimeout)

            if (self.config.autoRestart && !self.playerStopIntentionally) {
              setTimeout(() => {
                console.log(`Restart lại player ${self.config.videoID} lúc ${new Date().toString()} do sự cố mất luồng`);
                self.restartPlayer();
              }, 5000);
            }
          }
        this.webChimeraPlayer.onPlaying =
          function () {

            if (self.playtimeCounter != null && !self.config.isPlayback) {
              clearInterval(self.playtimeCounter);
              self.playtimeNumber = 0;
            }
            self.playtimeCounter = setInterval(function () {
              self.playtimeNumber += 1000;
              if (self.playtimeNumber == self.defaultRefreshPlayerTime)
                self.refreshPlayer();
            }, 1000);

            console.log('Start Playing ------------------------------------');
            self.zone.run(() => {
              self.statusTxt = self.statusConfig.running.text
              self.changeStatusIconColor('running')
            });
            self.currentFrame = null;
            self.previousFrame = null;
            if (self.frameCheckTimeout != null)
              clearTimeout(self.frameCheckTimeout)

            setTimeout(() => {
              if (!self.config.isPlayback && self.config.autoRestart)
                self.checkInterval();
            }, 10000);
          }
        this.webChimeraPlayer.onEndReached = function () {
          console.log('End of file');
          if (self.config.isPlayback) {
            self.playBtn.classList.toggle(`${self.config.videoID}-paused`);
            self.progressFill.style.width = `100%`;
            self.currentTime = 0;
            self.fpsCounter = 0;
          }
        }
        this.webChimeraPlayer.onFrameReady =
          function (frame) {
            // console.log(frame)
            // if (self.frameRecevingTime == null)
            if (self.isPlayerInitialized == null) {
              self.playerPlaceholder.style.visibility = "hidden";
              self.isPlayerInitialized = true
            }
            self.currentFrame = frame
            self.frameRecevingTime = moment().valueOf();
            if (self.config.isPlayback) {
              if (!self.initSetup) {
                self.initSetup = true
                self.textTotal.innerHTML = self.neatTime(self.webChimeraPlayer.input.length);
                self.fps = Math.round(self.webChimeraPlayer.input.fps)
              }
              self.fpsCounter += 1;
              if (self.fpsCounter === Math.round(self.webChimeraPlayer.input.fps)) {
                self.currentTime += 1000;
                self.fpsCounter = 0;
                self.updateProgress();
              }
            }
            try {
              if (self.renderContext === null || self.renderContext === undefined) { }
              else {
                if (self.windowHasFocus) {
                  self.renderContext.render(frame, frame.width, frame.height, frame.uOffset, frame.vOffset);
                  //In case we have subview, then display them
                  if (self.currentRecList.length > 0)
                    self.cutFrameToSubview();
                }
              }
            } catch (error) {
              console.log('Render error --------------------------------------')
              console.log(error)
            }
          }
        this.webChimeraPlayer.onPaused =
          function () {
            console.log('Player đã paused do luồng bị ngừng nhưng hls vẫn chạy');
            if (self.playtimeCounter != null && !self.config.isPlayback) {
              clearInterval(self.playtimeCounter);
              self.playtimeNumber = 0;
            }
          }
        this.webChimeraPlayer.onEncounteredError =
          function (error) {
            console.log('vlc error', error)
          }
        if (this.renderContext === null || this.renderContext === undefined) {
          bind(this.canvas, this.webChimeraPlayer, this.rendererOption);
        }
        if (this.config.isPlayback) {
          if (this.currentTime > 0) {
            this.webChimeraPlayer.play();
            this.webChimeraPlayer.input.time = this.currentTime
          }
          else {
            this.progressFill.style.width = `0%`;
            this.webChimeraPlayer.play(this.config.url);
          }
        }
        else
          this.webChimeraPlayer.play(this.config.url)
        if (!this.config.cutPicture)
          this.playBtn.classList.toggle(`${this.config.videoID}-paused`);

      } catch (error) {
        console.log(error)
      }
    }
    else if (this.config.service.toLowerCase() == 'mjpeg' && this.isMjpegStreamAlive) {
      try {
        this.statusTxt = this.statusConfig.loading.text;
        this.changeStatusIconColor('loading')
        this.statusTxt = this.statusConfig.running.text
        this.changeStatusIconColor('running')
        this.isTranscoderPlaying = true;
        this.playBtn.classList.toggle(`${this.config.videoID}-paused`);
      } catch (error) {
        console.log(error)
      }
    }
  };
  killPlayer() {
    return new Promise((resolve, reject) => {
      console.log('Kill player chủ động');
      try {
        this.pauseVideo();
        this.renderContext.gl.getExtension('WEBGL_lose_context').loseContext();
        resolve(true)
      } catch (error) {
        console.log(error);
        reject(false);
        // resolve(true);
      }
    })

  };
  pauseVideo() {
    if (this.webChimeraPlayer != null && this.webChimeraPlayer.playing) {
      this.statusTxt = this.statusConfig.stop.text
      this.changeStatusIconColor('stop')

      if (this.frameCheckTimeout != null)
        clearTimeout(this.frameCheckTimeout);
      if (this.webChimeraPlayer.playing) {
        console.log('Stop hit!')
        this.playerStopIntentionally = true;
        if (this.config.isPlayback) {
          this.webChimeraPlayer.stop();
        }
        else {
          try {
            this.webChimeraPlayer.stop();
            if (this.renderContext === null || this.renderContext === undefined) {
              rendererClear(this.canvas)
            }
            else
              this.renderContext.fillBlack()
          } catch (error) {
            console.log(error)
          }
        }
      }
      if (!this.config.cutPicture)
        this.playBtn.classList.toggle(`${this.config.videoID}-paused`);
    }
    else if (this.config.service.toLowerCase() == 'mjpeg') {
      this.isTranscoderPlaying = false;
      this.statusTxt = this.statusConfig.stop.text;
      this.changeStatusIconColor('stop');
      this.playBtn.classList.toggle(`${this.config.videoID}-paused`);
    }
  };
  private createStyle(style: string): void {
    const styleElement = document.createElement('style');
    styleElement.appendChild(document.createTextNode(style));
    this.el.nativeElement.appendChild(styleElement);
  }
  ngOnDestroy() {
    console.log('Player is about to be removed');
    try {
      // this.renderContext.gl.getExtension('WEBGL_lose_context').loseContext();
      if (this.config.service.toLowerCase() == 'mjpeg')
        axios.get(`http://127.0.0.1:1111/remove_mjpeg/${this.config.videoID}`);
    } catch (error) {
      console.log(error)
    }
    this.pauseVideo();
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
    if ((this.webChimeraPlayer != null && this.webChimeraPlayer.playing) || this.isTranscoderPlaying) {
      this.isRecording = true;
      let startTime

      this.recordBtn.classList.add(`${this.config.videoID}-record-btn-blink`);

      this.videoStream = this.canvas.captureStream(30);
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
  snapshotTakingFromRecord() {
    if ((this.webChimeraPlayer != null && this.webChimeraPlayer.playing) || this.isTranscoderPlaying) {
      this.snapshotBtn.classList.add(`${this.config.videoID}-snapshot-btn-shake`);
      console.log('Taking SnapShot ------------------------------');
      let videoStream = this.canvas.captureStream(24);
      let mediaRecorder = new MediaRecorder(videoStream);
      let self = this;
      let recordedChunk = [];
      mediaRecorder.ondataavailable = function (e) {
        recordedChunk.push(e.data);
      };

      mediaRecorder.onstop = function (e) {
        let video = document.createElement("video") as HTMLVideoElement;
        video.autoplay = false;
        video.loop = false;
        video.setAttribute('style', 'display: none;');
        video.addEventListener("loadeddata", function () {
          // Let's wait another 100ms just in case?
          setTimeout(function () {
            // Create a canvas element, this is what user sees.
            let canvas = document.createElement("canvas") as HTMLCanvasElement;
            // Set it to same dimensions as video.
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            // Get the drawing context for canvas.
            var ctx = canvas.getContext("2d");

            // Draw the current frame of video onto canvas.
            ctx.drawImage(video, 0, 0);
            canvas.toBlob((blob) => {
              let a = document.createElement("a") as HTMLAnchorElement;
              a.setAttribute('style', 'display: none;');
              a.href = URL.createObjectURL(blob);
              a.download = new Date().toLocaleTimeString();
              a.click();
              window.URL.revokeObjectURL(videoURL);
              a.remove();
            });
          });
        }, false);

        let blob = new Blob(recordedChunk, { 'type': 'video/mp4' });
        let videoURL = URL.createObjectURL(blob);
        video.src = videoURL;
        recordedChunk = [];
      };
      mediaRecorder.start();
      setTimeout(() => {
        mediaRecorder.stop();
        this.snapshotBtn.classList.remove(`${this.config.videoID}-snapshot-btn-shake`);
      }, 500);
    }
  }
  onDownloadVideo() {
    this.downloadVideo.emit(`${this.config.videoID}`);
  }
  changeImgSource(event, newSrc) {
    event.target.src = newSrc;
  }
  changeStatusIconColor(status) {
    setTimeout(() => {
      if (this.statusIcon == null) {
        this.statusIcon = document.querySelector(`.${this.config.videoID}-player-status-icon`);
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
    if (this.isPTZShown) {
      this.isPTZShown = false;
      this.ptzControlGroup.style.visibility = "hidden";
    }
    else {
      this.isPTZShown = true;
      this.ptzControlGroup.style.visibility = "visible";
    }
  }
  // onClickLuong() {
  //   this.luong = !this.luong;
  //   console.log(this.luong);
  // }
  // changeMode() {
  //   // console.log(this.statusModel);
  //   let tam: any;
  //   switch (this.statusModel) {
  //     case 1:
  //       tam = 'rtsp';
  //       break;
  //     case 2:
  //       tam = 'mjpeg';
  //       break;
  //     case 3:
  //       tam = 'ws';
  //       break;
  //     default:
  //       tam = 'hls'
  //   }
  //   this.dichVu.emit(tam);

  // }
  // changeStream() {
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
  // }

  // ngOnChanges(changes: SimpleChanges) {
  //   for (let property in changes) {
  //     if (property === 'modeLuong') {
  //       console.log('Previous:', changes[property].previousValue);
  //       console.log('Current:', changes[property].currentValue);
  //       console.log('FirstChange:', changes[property].firstChange);
  //       // this.checked = changes[property].currentValue == 'mở' ? true : false;
  //       this.modeLuong = changes[property].currentValue;
  //       // if (this.setRole.length > 0)
  //       //   setTimeout(() => {
  //       this.changeLuong(this.modeLuong);
  //       //   }, 200);

  //     }
  //   }
  // }
  // changeLuong(luong) {
  //   switch (luong) {
  //     case '0':
  //       this.statusLuong = 0;
  //       break;
  //     // case '2': this.statusModel = 2; break;
  //     default: this.statusLuong = 1;
  //       this.kieu.rtsp = false;
  //       this.kieu.mjpeg = false;
  //       this.statusModel = 0;
  //       break;
  //   }
  // }
  chkItemOfArrNull(arr): boolean {
    console.log(arr)
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === null)
        return true;
    }
    // console.log(arr)
    return false;
  }
  async getTestConnect() {
    const res = await this.api.getTest_Connection(this.addPtz, this.userPtz, this.passPtz, this.portPtz.toString());
    // console.log('r', res)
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
      const resStatus = await this.api.getStatusPtz(this.addPtz, this.userPtz, this.passPtz, this.portPtz.toString());
      if (resStatus.code == 1) {
        let tam = resStatus.data.ptzstatus.position;
        let newX = tam.x + x;
        let newY = tam.y + y;
        let newZ = tam.zoom + z;
        switch (opt) {
          case 'UP':
            if (newX >= 1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera!');
              return false;
            }
            break;
          case 'DOWN':
            if (newX <= -1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera!');
              return false;
            }
            break;
          case 'LEFT':
            if (newY >= 1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera!');
              return false;
            }
            break;
          case 'RIGHT':
            if (newY <= -1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera!');
              return false;
            }
            break;
          case 'IN':
            if (newZ >= 1) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera!');
              return false;
            }
            break;
          case 'OUT':
            if (newZ <= 0) {
              this.ser.showWarn('Lỗi, tới hạn góc xoay camera!');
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
  async getZoomIn() {
    if (this.getTestConnect()) {
      this.move(0, 0, this.stepZoom, 'IN');
    } else
      this.ser.showWarn('lỗi, không phóng lớn được');
  }
  async getZoomOut() {
    if (this.getTestConnect()) {
      this.move(0, 0, -this.stepZoom, 'OUT');
    } else
      this.ser.showWarn('lỗi, không phóng lớn được');
  }
}
