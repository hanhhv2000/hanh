import { Component, OnInit, ViewChild } from '@angular/core';

declare const videojs: any;

@Component({
  selector: 'app-playvideo',
  templateUrl: './playvideo.component.html',
  styleUrls: ['./playvideo.component.css']
})
export class PlayvideoComponent  {
  videoSource = 'http://10.70.123.100:87/1/demo3/1696576028/1/129/demo3.m3u8';

  // @ViewChild('videoPlayer') videoplayer: any;
  public startedPlay: boolean = false;
  public show: boolean = false;
  private player: any;

  // closebutton(videoplayer) {
  //   this.show = !this.show;
  //   videoplayer.nativeElement.play();
  // }
  // constructor() { }

  ngOnInit(): void {
    const self = this;
    this.player = videojs(document.getElementById('sxmvideo'));
    console.log(this.player);
  }
  play() {

    if (this.player.paused()) {
      this.player.play();
    }
    else {
      this.player.pause();
    }
  }
  // pauseVideo(videoplayer) {
  //   console.log('play',videoplayer)
  //   videoplayer.nativeElement.play();
  //   this.startedPlay = true;
  //   if(this.startedPlay == true)
  //   {
  //   setTimeout(() => {
  //     videoplayer.nativeElement.pause();
  //     if (videoplayer.nativeElement.paused) {
  //       this.show = !this.show;
  //     }
  //   }, 5000);
  //   }
  // }

}
