import { Component, ElementRef, Input, OnInit } from '@angular/core';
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
  private panzoom
  style: string = ''
  constructor(private el: ElementRef) { }
  ngOnInit(): void {
    // console.log(this.config)
    this.style=`
    .${this.config.videoID}-subview-${this.config.index}-player-zoom-btns{
      z-index: 9999;
      position: absolute;
      top: 19%;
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
      height:33%;
      font-weight: bold;
      font-size: 1.5rem;
      color: #4deeea;
    }   `
    this.createStyle(this.style);

  }
  private createStyle(style: string): void {
    const styleElement = document.createElement('style');
    styleElement.appendChild(document.createTextNode(style));
    this.el.nativeElement.appendChild(styleElement);
  }
  ngAfterViewInit()
  {
    this.panzoom = Panzoom(document.getElementById(this.config.videoID + '-subview-' + this.config.index), {
      panOnlyWhenZoomed: true,
      contain: "outside"
    })
    this.resetZoom();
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
}
