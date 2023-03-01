import { Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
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
  private panzoom
  style: string = ''
  constructor(private el: ElementRef) { }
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
  ngAfterViewInit() {
    this.adjustCanvas();
    this.panzoom = Panzoom(document.getElementById(this.config.videoID + '-subview-' + this.config.index), {
      panOnlyWhenZoomed: true,
      contain: "outside"
    })
    this.resetZoom();
    // console.log(this.config);
  }
  adjustCanvas() {
    let canvas = document.getElementById(this.config.videoID + '-subview-' + this.config.index);
    canvas.style.height = '100%';
    canvas.style.width = '100%';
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
}
