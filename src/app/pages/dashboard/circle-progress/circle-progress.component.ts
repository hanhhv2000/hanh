import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';

@Component({
  selector: 'app-circle-progress',
  templateUrl: './circle-progress.component.html',
  styleUrls: ['./circle-progress.component.css']
})
export class CircleProgressComponent implements OnInit {
  // @Output() showData = new EventEmitter<any>();
  @Input() showData: any;
  items = new Array(100).fill(0);
  circleColor: any[];
  numberOfColoredBlocks = 0;
  @Input() id: number;
  circleIDChange: string;
  value: number = 0;
  value1: string = '0';
  value2: number = 0;
  cssprop = 'circular-chart nill';
  strokes = '0 ,100';
  cssprop1 = 'circular-chart nill';
  strokes1 = '0 ,100';
  cssprop2 = 'circular-chart nill';
  strokes2 = '0 ,100';
  diskTotal: string = '0';
  diskUsed: string = '0';
  ramTotal: string = '0';
  ramUsed: string = '0';
  cpuNumber: number = 0;
  cpuPercentage: number = 0;
  nameServer: string;
  ipAdrr: string;

  constructor(private systemInfo: CamStatusManagerService) { }

  ngOnInit(): void {

    this.systemInfo.socketSystemInfo.subscribe((d: any) => {
      console.log('sys', d);
      if (d.ip === this.ipAdrr)
        this.showResource(d.info);

    });
  }
  showResource(d: any) {
    console.log(d)
    this.value = parseFloat(d.cpuPercentage);
    this.value1 = parseFloat(d.ramPercentage).toFixed(2);
    this.value2 = parseFloat(d.diskPercentage);
    this.diskTotal = Number(parseFloat(d.diskTotal) / 1024 / 1024 / 1024).toLocaleString('vi');
    this.diskUsed = Number(parseFloat(d.diskUsed) / 1024 / 1024 / 1024).toLocaleString('vi');
    this.ramTotal = Number(parseFloat(d.ramTotal) / 1024 / 1024 / 1024).toLocaleString('vi');
    this.ramUsed = Number(parseFloat(d.ramUsed) / 1024 / 1024 / 1024).toLocaleString('vi');
    this.cpuNumber = d.cpuNumber;
    this.cpuPercentage = d.cpuPercentage;
    setTimeout(() => {
      this.taomau(this.value, 'CPU');
      this.taomau(this.value1, 'RAM');
      this.taomau(this.value2, 'DISK');
    }, 200);
  }

  taomau(value: any, loai: string) {
    let a: string;
    let b: string;
    if (Number(value) > 0 && Number(value) <= 50) {
      a = 'circular-chart green';
      b = value + ' ,' + 100;
    }
    else if (Number(value) > 50 && Number(value) < 80) {
      a = 'circular-chart yellow';
      b = value + ' ,' + 100;
    }
    else if (Number(value) > 80 && Number(value) < 100) {
      a = 'circular-chart red';
      b = value + ' ,' + 100;
    }
    switch (loai) {
      case 'CPU':
        this.cssprop = a;
        this.strokes = b;
        break;
      case 'RAM':
        this.cssprop1 = a;
        this.strokes1 = b;
        break;
      case 'DISK':
        this.cssprop2 = a;
        this.strokes2 = b;
        break;
    }


  }

  ngAfterViewInit() {
    // setTimeout(() => {
    //   const d = JSON.parse(this.showData);
    //   console.log('mau:', d);
    //   this.nameServer = d.id.serverId;
    //   this.ipAdrr = d.id.ipAddress;
    //   this.showResource(d.data);
    // }, 200);

  }


  ngOnChanges(changes: SimpleChanges) {
    // console.log('disk:', JSON.parse(changes.showData.currentValue))
    const d = JSON.parse(changes.showData.currentValue);
    this.nameServer = d.id.serverId;
    this.ipAdrr = d.id.ipAddress;
    this.showResource(d.data);
    // this.rateData = changes.data.currentValue;
  }

  onUpdatePercentage(IDChange: string, color: any[], num: number) {
    console.log('afasaaaaaaaaaaaaa', IDChange, color);
    this.resetBlock();
    setTimeout(() => {
      this.items = new Array(100).fill(0);
      this.changeColor(color);
      this.changenumberOfColoredBlocks(num);
      this.circleIDChange = IDChange;
    }, 10);
    // console.log('fffff', this.items);
    setTimeout(() => {
      this.changeBlockColor(this.circleColor);
      this.animateCounter();
    }, 50);
  }

  animateCounter() {
    const counter = document.getElementById(`counter-${this.circleIDChange}`);
    console.log('bbbbbb:', counter);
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
    console.log('a', circleColor, `[id='block-${this.circleIDChange}']`);
    const blocks = document.querySelectorAll(`[id='block-${this.circleIDChange}']`) as NodeListOf<HTMLElement>;
    console.log('wwwwwwww', blocks);
    for (var i = 0; i < 34; i++) {
      if (i >= this.numberOfColoredBlocks) {
        break;
      }
      blocks[i].style.background = `${circleColor[0]}`;
      blocks[i].style.boxShadow = `0 0 15px ${circleColor[0]}, 0 0 30px ${circleColor[0]} !important`;
    }
    console.log('wwwwwwww1', `${circleColor[0]}`)
    for (var j = 34; j < 67; j++) {
      if (j >= this.numberOfColoredBlocks) {
        break;
      }
      blocks[j].style.background = `${circleColor[1]}`;
      blocks[j].style.boxShadow = `0 0 15px ${circleColor[1]}, 0 0 30px ${circleColor[1]} !important`;
    }
    console.log('wwwwwwww', `${circleColor[1]}`)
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

