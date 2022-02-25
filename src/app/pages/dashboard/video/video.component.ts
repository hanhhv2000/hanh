import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-video',
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.css']
})
export class VideoComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  playerConfig=[
    {
      url:'rtsp://admin:12345q@z@ngabatanlap.cameraddns.net:1024/Streaming/Channels/01',
      videoID: 'canvas1'
    },
    {
      url:'rtsp://admin:12345q@z@ngabatanlap.cameraddns.net:1024/Streaming/Channels/01',
      videoID: 'canvas2'
    }
  ] 
  
}
