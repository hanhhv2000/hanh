/// <reference types="@types/dom-mediacapture-record" />

import { Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import fixWebmDuration from "fix-webm-duration";
import { AppConfigService } from 'src/app/services/app-config.service';

declare var Panzoom

@Component({
  selector: 'app-subview',
  templateUrl: './subview.component.html',
  styleUrls: ['./subview.component.css']
})
export class SubviewComponent implements OnInit {
  @Input() config: {
    index: number,
    videoID: string
  }
  @Output('cutVideo') cutVideo = new EventEmitter<any>();
  private isRecording = false;
  private canvas
  private recordBtn
  private snapshotBtn
  private panzoom
  private videoStream
  private mediaRecorder
  private recordedChunk
  style: string = ''
  controlIconSize = '15px'
  constructor(private el: ElementRef, public appConfig: AppConfigService) { }
  ngOnInit(): void {
    // console.log(this.config)
    this.style = `
    .${this.config.videoID}-subview-${this.config.index}-player-number{
      z-index: 9999;
      position: absolute;
      top: 5px;
      left: 5px;
      height:30px;
      width:30px;
    }
    .${this.config.videoID}-subview-${this.config.index}-player-number div{
      text-align: center;
      cursor: pointer;
      width:100%;
      height:100%;
      font-weight: bold;
      font-size: 1rem;
      color: rgb(255, 153, 0);
    }
    .${this.config.videoID}-subview-${this.config.index}-functional-btns{
      z-index: 9999;
      position: absolute;
      bottom: 5%;
      left: 5px;
      height:15%;
      width:25%;
      padding-top: 5px;
      padding-bottom: 5px;
      border: solid 1px #4deeea;
      border-radius:15px;
      display: flex;
      justify-content: space-between;
    }
    .${this.config.videoID}-subview-${this.config.index}-functional-btns div{
      cursor: pointer;
      width: ${this.controlIconSize};
      height: ${this.controlIconSize};
      margin:auto
    }
    .${this.config.videoID}-subview-${this.config.index}-snapshot-btn-shake {
      animation: ${this.config.videoID}-snapshot-btn-shake-animation 1s infinite;
      -webkit-animation: ${this.config.videoID}-snapshot-btn-shake-animation 1s infinite;
    }
    @keyframes ${this.config.videoID}-subview-${this.config.index}-snapshot-btn-shake-animation {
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
    .${this.config.videoID}-subview-${this.config.index}-record-btn-blink {
      animation: ${this.config.videoID}-subview-${this.config.index}-record-btn-blink-animation 1s steps(5, start) infinite;
      -webkit-animation: ${this.config.videoID}-subview-${this.config.index}-record-btn-blink-animation 1s steps(5, start) infinite;
    }
    @keyframes ${this.config.videoID}-subview-${this.config.index}-record-btn-blink-animation {
      to {
        visibility: hidden;
      }
    }
    @-webkit-keyframes ${this.config.videoID}-subview-${this.config.index}-record-btn-blink-animation {
      to {
        visibility: hidden;
      }
    }
    .${this.config.videoID}-subview-${this.config.index}-player-zoom-btns{
      z-index: 9999;
      position: absolute;
      top: 15%;
      left: 5px;
      height:25%;
      width:40px;
      padding-top: 5px;
      padding-bottom: 5px;
      border: solid 1px #4deeea;
      border-radius:15px;
    }
    .${this.config.videoID}-subview-${this.config.index}-player-zoom-btns div{
      text-align: center;
      cursor: pointer;
      width:100%;
      height:30%;
      font-weight: bold;
      font-size: 0.8rem;
      color: #4deeea;
    }   `
    this.createStyle(this.style);
  }
  private createStyle(style: string): void {
    const styleElement = document.createElement('style');
    styleElement.appendChild(document.createTextNode(style));
    this.el.nativeElement.appendChild(styleElement);
  }
  private coloringSVG(id) {
    try {
      let self = this;
      let svg = document.getElementById(id) as HTMLObjectElement
      svg.addEventListener("load", function () {
        var doc = this.getSVGDocument();
        var rect = doc.querySelector("g"); // suppose our image contains a <rect>
        rect.setAttribute("fill", self.appConfig.primaryColor);
        svg.width=self.controlIconSize;
        svg.height=self.controlIconSize;
      });
    } catch (error) {

    }
  }
  ngAfterViewInit() {
    let listOfSVG = [
      `${this.config.videoID}-subview-${this.config.index}-record-btn-svg`,
      `${this.config.videoID}-subview-${this.config.index}-snapshot-btn-svg`
    ]
    for (let i = 0; i < listOfSVG.length; ++i) {
      this.coloringSVG(listOfSVG[i])
    }
    this.canvas = document.getElementById(this.config.videoID + '-subview-' + this.config.index);
    this.adjustCanvas();

    this.panzoom = Panzoom(this.canvas, {
      panOnlyWhenZoomed: true,
      contain: "outside"
    })
    this.resetZoom();
    // console.log(this.config);
    this.recordBtn = document.querySelector(`.${this.config.videoID}-subview-${this.config.index}-record-btn`);
    this.snapshotBtn = document.querySelector(`.${this.config.videoID}-subview-${this.config.index}-snapshot-btn`);
    console.log('rec',this.recordBtn)
    console.log('snap',this.snapshotBtn)
  }
  adjustCanvas() {
    this.canvas.style.height = '100%';
    this.canvas.style.width = '100%';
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
      this.panzoom.reset();
  }
  rmClick(camId, index) {
    //   console.log(camId, index);
    this.cutVideo.emit({ id: camId, idx: index });
  }
  snapshotTakingFromRecord() {
      this.snapshotBtn.classList.add(`${this.config.videoID}-subview-${this.config.index}-snapshot-btn-shake`);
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
        this.snapshotBtn.classList.remove(`${this.config.videoID}-subview-${this.config.index}-snapshot-btn-shake`);
      }, 500);
    }
  
    recordPlayback() {
      if (!this.isRecording) {
        this.isRecording = true;
        let startTime
  
        this.recordBtn.classList.add(`${this.config.videoID}-subview-${this.config.index}-record-btn-blink`);
  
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
        this.recordBtn.classList.remove(`${this.config.videoID}-subview-${this.config.index}-record-btn-blink`)
      }
    }
}
