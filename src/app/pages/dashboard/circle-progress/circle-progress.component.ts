import { Component, Input, OnInit } from '@angular/core';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';

@Component({
  selector: 'app-circle-progress',
  templateUrl: './circle-progress.component.html',
  styleUrls: ['./circle-progress.component.css']
})
export class CircleProgressComponent implements OnInit {
  items = new Array(100).fill(0);
  circleColor: any[];
  numberOfColoredBlocks = 0;
  @Input() id: number;
  circleIDChange: string;
  progress:any;
  constructor(private systemInfo: CamStatusManagerService) { }

  ngOnInit(): void {
    console.log('dfsgdfg')
    this.systemInfo.socketSystemInfo.subscribe(d => {
      console.log('sys', d);
    });
    // this.onUpdatePercentage
  }

  ngAfterViewInit() {
  }

  ngOnChanges(): void {
  }

  onUpdatePercentage(IDChange: string, color: any[], num: number) {
    this.resetBlock();
    setTimeout(() => {
      this.items = new Array(100).fill(0);
      this.changeColor(color);
      this.changenumberOfColoredBlocks(num);
      this.circleIDChange = IDChange;
    }, 10);

    setTimeout(() => {
      this.changeBlockColor(this.circleColor);
      this.animateCounter();
    }, 50);
  }

  animateCounter() {
    const counter = document.getElementById(`counter-${this.circleIDChange}`)
    counter.innerText = "0"
    const target = this.numberOfColoredBlocks;
    const numberCounter = () => {
      const value = parseInt(counter.innerText) + 1;
      if (value <= target) {
        counter.innerText = (value).toString();
        setTimeout(() => {
          numberCounter();
        }, 25);
      }
    }
    numberCounter();
  }

  resetBlock() {
    this.items = null;
    this.changeColor(null);
  }

  changeBlockColor(circleColor: any[]) {
    const blocks = document.querySelectorAll(`[id='block-${this.circleIDChange}']`) as NodeListOf<HTMLElement>;

    for (var i = 0; i < 34; i++) {
      if (i >= this.numberOfColoredBlocks) {
        break;
      }
      blocks[i].style.background = `${circleColor[0]}`;
      blocks[i].style.boxShadow = `0 0 15px ${circleColor[0]}, 0 0 30px ${circleColor[0]} !important`;
    }
    for (var j = 34; j < 67; j++) {
      if (j >= this.numberOfColoredBlocks) {
        break;
      }
      blocks[j].style.background = `${circleColor[1]}`;
      blocks[j].style.boxShadow = `0 0 15px ${circleColor[1]}, 0 0 30px ${circleColor[1]} !important`;
    }
    for (var k = 67; k < this.numberOfColoredBlocks; k++) {
      if (k >= this.numberOfColoredBlocks) {
        break;
      }
      blocks[k].style.background = `${circleColor[2]}`;
      blocks[k].style.boxShadow = `0 0 15px ${circleColor[2]}, 0 0 30px ${circleColor[2]} !important`;
    }
  }

  getBlockStyle(index: number) {
    return {
      'transform': `rotate(${3.6 * index}deg)`,
      'animation-delay': `${index / 37}s  `
    };
  }

  changenumberOfColoredBlocks(newPercentage: number) {
    this.numberOfColoredBlocks = newPercentage;
  }

  changeColor(newColor: any[]) {
    this.circleColor = newColor;
  }

}

