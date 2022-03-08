import { Component, ElementRef, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-ivmsplayer',
  templateUrl: './ivmsplayer.component.html',
  styleUrls: ['./ivmsplayer.component.css']
})
export class IvmsplayerComponent implements OnInit {

  @Input() config: { url: string; videoID: string; isPlayback: boolean };

  canvas
  renderContext
  webChimeraPlayer

  //ELEMENT SELECTORS
  player
  playBtn
  fullscreenBtn
  fullscreen = false;
  progressSlider
  progressFill
  textCurrent
  textTotal
  speedBtns
  initSetup = false
  fps
  fpsCounter = 0;
  currentTime = 0;

  constructor(private el: ElementRef) { }

  ngOnInit(): void {
    let style: string = `
    .${this.config.videoID}-speed-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      margin-right: 20px;
      text-align: center;
      color: whitesmoke;
    }
    .${this.config.videoID}-speed-list li {
      color: whitesmoke;
      padding: 5px;
      cursor: pointer;
    }
    .${this.config.videoID}-speed-list li:hover,
    .${this.config.videoID}-speed-list li.${this.config.videoID}-active {
      color: whitesmoke;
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
      padding: 40px;
      max-width: 700px;
      margin: auto;
    }
    .${this.config.videoID}-player {
      width: 100%;
      height: 0;
      padding-bottom: 56.25%;
      box-shadow: 0px 10px 0px -3px rgba(0, 0, 0, 0.2);
      position: relative;
      overflow: hidden;
      background: #000000;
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
    
    .${this.config.videoID}-controls {
      padding: 0;
      position: absolute;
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
    
    .${this.config.videoID}-play-btn {
      width: 30px;
      height: 30px;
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
      background: white;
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
    }
   `;

    this.createStyle(style);
  }

  ngAfterViewInit() {
    this.canvas = document.getElementById(this.config.videoID);
    this.renderContext = window.nw.require("webgl-video-renderer").setupCanvas(this.canvas);
    this.webChimeraPlayer = window.nw.require("webchimera.js").createPlayer();

    //ELEMENT SELECTORS
    this.progressSlider = document.querySelector(`.${this.config.videoID}-progress`);
    this.progressFill = document.querySelector(`.${this.config.videoID}-progress-filled`);
    this.textCurrent = document.querySelector(`.${this.config.videoID}-time-current`);
    this.textTotal = document.querySelector(`.${this.config.videoID}-time-total`);
    this.speedBtns = document.querySelectorAll(`.${this.config.videoID}-speed-item`);

    this.player = document.querySelector(`.${this.config.videoID}-player`);
    this.playBtn = document.querySelector(`.${this.config.videoID}-play-btn`);
    this.fullscreenBtn = document.querySelector(`.${this.config.videoID}-fullscreen`);
    document.getElementById(`${this.config.videoID}-speed-item-1`).classList.add(`${this.config.videoID}-active`);
  }

  //PLAYER FUNCTIONS
  setSpeed(e, rate) {
    this.speedBtns.forEach(speedBtn => {
      speedBtn.classList.remove(`${this.config.videoID}-active`)
    }
    );
    document.getElementById(e.srcElement.id).classList.add(`${this.config.videoID}-active`)
    this.webChimeraPlayer.input.rate = rate
  }

  neatTime(time) {
    var minutes = Math.floor(time / 60000);
    var seconds = Number(((time % 60000) / 1000).toFixed(0));
    return (
      seconds == 60 ?
        (minutes + 1) + ":00" :
        minutes + ":" + (seconds < 10 ? "0" : "") + seconds
    );
  }

  updateProgress() {
    this.progressFill.style.width = `${this.currentTime / this.webChimeraPlayer.input.length * 100}%`;
    this.textCurrent.innerHTML = `${this.neatTime(this.currentTime)} / `;
  }

  setProgress(e) {
    const newTime = e.offsetX / this.progressSlider.offsetWidth;
    this.progressFill.style.width = `${newTime * 100}%`;
    console.log(this.webChimeraPlayer.input.length * newTime)
    this.webChimeraPlayer.input.time = newTime * this.webChimeraPlayer.input.length;
    this.currentTime = newTime * this.webChimeraPlayer.input.length;
  }

  togglePlay() {
    console.log(this.renderContext)
    console.log(this.webChimeraPlayer)
    if (!this.webChimeraPlayer.playing) {
      this.playVideo()
    } else {
      this.pauseVideo()
    }
    this.playBtn.classList.toggle(`${this.config.videoID}-paused`);
  }

  launchIntoFullscreen() {
    if (this.player.requestFullscreen) {
      this.player.requestFullscreen();
    } else if (this.player.mozRequestFullScreen) {
      this.player.mozRequestFullScreen();
    } else if (this.player.webkitRequestFullscreen) {
      this.player.webkitRequestFullscreen();
    } else if (this.player.msRequestFullscreen) {
      this.player.msRequestFullscreen();
    }
  }
  exitFullscreen() {
    let self = <any>document;
    if (self.exitFullscreen) {
      self.exitFullscreen();
    } else if (self.mozCancelFullScreen) {
      self.mozCancelFullScreen();
    } else if (self.webkitExitFullscreen) {
      self.webkitExitFullscreen();
    }
  }

  toggleFullscreen() {
    console.log('fullscreen click')
    this.fullscreen ? this.exitFullscreen() : this.launchIntoFullscreen()
    this.fullscreen = !this.fullscreen;
  }

  //EVENT LISTENERS
  playVideo() {
    console.log('Play hit!')
    try {
      let self = this;
      this.webChimeraPlayer.onLogMessage =
        function (level, message, format) {
          // console.log(message);
        }
      this.webChimeraPlayer.onEndReached = function () {
        console.log('End of file');
        self.playBtn.classList.toggle(`${self.config.videoID}-paused`);
        self.progressFill.style.width = `100%`;
        self.currentTime = 0;
        self.fpsCounter = 0;
      }
      this.webChimeraPlayer.onFrameReady =
        function (frame) {
          if (self.config.isPlayback) {
            if (!self.initSetup) {
              self.initSetup = true
              self.textTotal.innerHTML = self.neatTime(self.webChimeraPlayer.input.length);
              self.fps = Math.round(self.webChimeraPlayer.input.fps) + 3
            }
            self.fpsCounter += 1;
            if (self.fpsCounter == self.fps) {
              self.currentTime += 1000;
              self.fpsCounter = 0;
              self.updateProgress();
            }
          }
          self.renderContext.render(frame, frame.width, frame.height, frame.uOffset, frame.vOffset);
        }
      this.webChimeraPlayer.onEncounteredError =
        function (error) {
          console.log('vlc error', error)
        }
      if (this.currentTime > 0) {
        this.webChimeraPlayer.play();
        this.webChimeraPlayer.input.time = this.currentTime
      }
      else {
        this.progressFill.style.width = `0%`;
        this.webChimeraPlayer.play(this.config.url);
      }

    } catch (error) {
      console.log(error)
    }
  };

  pauseVideo() {
    console.log('Stop hit!')
    if (this.config.isPlayback) {
      this.webChimeraPlayer.stop();
    }
    else {
      try {
        this.webChimeraPlayer.stop();
        this.renderContext.fillBlack()

      } catch (error) {
        console.log(error)
      }
    }
  };

  createStyle(style: string): void {
    const styleElement = document.createElement('style');
    styleElement.appendChild(document.createTextNode(style));
    this.el.nativeElement.appendChild(styleElement);
  }

  ngOnDestroy() {
    this.pauseVideo();
  }

  seekTime() {
    this.webChimeraPlayer.input.time = 3000
    this.webChimeraPlayer.input.rate = 0.5
  }
}
