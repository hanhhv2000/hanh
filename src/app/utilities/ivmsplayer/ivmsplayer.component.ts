import { Component, ElementRef, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-ivmsplayer',
  templateUrl: './ivmsplayer.component.html',
  styleUrls: ['./ivmsplayer.component.css']
})
export class IvmsplayerComponent implements OnInit {

  @Input() config: { url: string; videoID: string; };

  canvas
  renderContext
  webChimeraPlayer

  //ELEMENT SELECTORS
  player
  playBtn
  fullscreenBtn
  fullscreen = false;

  constructor(private el: ElementRef) { }

  ngOnInit(): void {
    let style: string = `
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
    }
   `;

    this.createStyle(style);
  }

  ngAfterViewInit() {
    this.canvas = document.getElementById(this.config.videoID);
    this.renderContext = window.nw.require("webgl-video-renderer").setupCanvas(this.canvas);
    this.webChimeraPlayer = window.nw.require("webchimera.js").createPlayer();


    //ELEMENT SELECTORS
    this.player = document.querySelector(`.${this.config.videoID}-player`);
    this.playBtn = document.querySelector(`.${this.config.videoID}-play-btn`);
    this.fullscreenBtn = document.querySelector(`.${this.config.videoID}-fullscreen`);
  }

  //PLAYER FUNCTIONS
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
      this.webChimeraPlayer.onFrameReady =
        function (frame) {
          self.renderContext.render(frame, frame.width, frame.height, frame.uOffset, frame.vOffset);
        }
      this.webChimeraPlayer.onEncounteredError =
        function (error) {
          console.log('vlc error', error)
        }
      this.webChimeraPlayer.play(this.config.url);

    } catch (error) {
      console.log(error)
    }
  };

  pauseVideo() {
    console.log('Stop hit!')

    try {
      this.webChimeraPlayer.stop();
      this.renderContext.fillBlack()

    } catch (error) {
      console.log(error)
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
}
