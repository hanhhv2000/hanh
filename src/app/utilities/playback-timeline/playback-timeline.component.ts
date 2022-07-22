import { Component, ElementRef, EventEmitter, Input, NgZone, OnInit, Output, QueryList, ViewChildren, ViewEncapsulation } from '@angular/core';
import * as moment from 'moment';
import { ShareDataService } from 'src/app/pages/share-data.service';

@Component({
  selector: 'app-playback-timeline',
  templateUrl: './playback-timeline.component.html',
  styleUrls: ['./playback-timeline.component.css'],
  encapsulation: ViewEncapsulation.ShadowDom
})
export class PlaybackTimelineComponent implements OnInit {
  //@ViewChildren('input', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @Input() config: {
    isScrollable: boolean,
    isDisplayTimePickLabel: boolean,
    startTime: number
  } = {
      isScrollable: true,
      isDisplayTimePickLabel: true,
      startTime: 12
    };
  @Output('dataChange') dataChange = new EventEmitter<any>();

  slider
  currentTimePick = 0
  // currentDatePick = moment().format('DD/MM/YYYY');
  currentDatePick = moment().format('YYYY-MM-DD');
  placeholder: string
  displayTimeLabel = ''
  date: Date;
  constructor(private zone: NgZone, private sharedData: ShareDataService) { }
  emitChangeValue() {
    this.dataChange.emit({
      currentTimePick: this.displayTimeLabel,
      currentDatePick: this.currentDatePick
    });
  }
  timePickChange(time: any) {
    console.log(time)
    this.zone.run(() => {
      if (this.currentTimePick > 23.9) {
        this.goDate('next');
        this.currentTimePick = 0;
      }
      else if (this.currentTimePick < 0) {
        this.goDate('previous');
        this.currentTimePick = 23.9;
      }
      this.setTimeLabel()
      this.emitChangeValue()
    });

  }
  datePickChange() {
    // console.log(e);
    this.emitChangeValue()
  }
  ngOnInit(): void {
    this.currentTimePick = this.config.startTime;
    this.setTimeLabel();
    // console.log(this.displayTimeLabel, this.currentDatePick)
    // console.log(this.currentDatePick);
  }
  //ngAfterViewInit
  setTimeLabel() {
    this.displayTimeLabel = this.splitNumber(this.currentTimePick)[0] + ':' + (this.splitNumber(this.currentTimePick)[1] * 10 * 60 / 10 < 10 ? '0' + this.splitNumber(this.currentTimePick)[1] * 10 * 60 / 10 : this.splitNumber(this.currentTimePick)[1] * 10 * 60 / 10)
  }
  // onTimelineHover() {
  //   let container = document.getElementsByClassName("content-area")[0] as HTMLElement;
  //   container.style.overflowY = 'hidden'
  // }
  // onTimelineHoverOut() {
  //   let container = document.getElementsByClassName("content-area")[0] as HTMLElement;
  //   container.style.overflowY = 'auto'
  // }
  slideOnWheel(e) {
    // console.log(e)
    let self = this;
    if (this.config.isScrollable) {
      if (e.deltaY < 0) {
        self.zone.run(() => {
          let res = parseFloat((self.currentTimePick + 0.1).toFixed(1))
          console.log(res)
          if (res <= 23.9)
            self.currentTimePick = res
          else {
            self.goDate('next');
            self.currentTimePick = 0;
          }
          self.setTimeLabel()
          self.emitChangeValue()
        });
      } else {
        self.zone.run(() => {
          let res = parseFloat((self.currentTimePick - 0.1).toFixed(1))
          if (res >= 0)
            self.currentTimePick = res
          else {
            self.goDate('previous');
            self.currentTimePick = 23.9;
          }
          self.setTimeLabel()
          self.emitChangeValue()
        });
      }
    }
  }

  ngAfterViewInit() {
    this.currentTimePick = this.config.startTime;
    this.slider = document.getElementById('timeLine') as HTMLInputElement;
    // const clrVerticalNav = this.verticalNavChildren;
    // console.log(clrVerticalNav)
    setTimeout(() => {
      //   const rangeInput = document.getElementsByTagName("input");
      //   //  console.log(this.slider, rangeInput);
      this.emitChangeValue();
    }, 500);


  }
  splitNumber(num) {
    num = ("" + num).match(/^(-?[0-9]+)([,.][0-9]+)?/) || [];
    return [~~num[1], +(0 + num[2]) || 0];
  }
  goDate(nav) {
    switch (nav) {
      case 'next':
        this.currentDatePick = moment(this.currentDatePick).add(1, "days").format('YYYY-MM-DD');
        break;
      case 'previous':
        this.currentDatePick = moment(this.currentDatePick).subtract(1, "days").format('YYYY-MM-DD');
        break;
      default:
        break;
    }
  }
  onmousemove(e) {
    console.log(e);
  }
  formatDate(date): string {
    return [
      this.month2digits(date.getDate()),
      this.month2digits(date.getMonth() + 1),
      date.getFullYear(),
    ].join('/');
  }
  month2digits(month): string {
    return (month < 10 ? '0' : '') + month;
  }

  onPlay(): void {
    this.sharedData.transferData("eventBtnGroup", "Play");
    // this.isPlayClick = true;
    // this.startTimeThreshold = new Date().getTime() - 1 * 3600 * 1000;
    // if (this.chkItemArrEmpty(this.playerConfig)) {
    //   this.listOfPlayers.forEach(player => {
    //     this.playerConfig.forEach(d => {
    //       if (player['config'].videoID === d.videoID)
    //         player.playVideo();
    //     })
    //   });
    // }
    // else
    //   this.toast.info("Camera chưa được thêm vào dashboard", 'Thông báo', {
    //     tapToDismiss: true
    //   });

  }
  onPause(): void {
    this.sharedData.transferData("eventBtnGroup", "Pause");
    // this.isPlayClick = false;
    // // this.endTimeThreshold = new Date().getTime() + 1 * 3600 * 1000;
    // // console.log(this.playerConfig);
    // if (this.chkItemArrEmpty(this.playerConfig)) {
    //   this.listOfPlayers.forEach(player => {
    //     this.playerConfig.forEach(d => {
    //       if (player['config'].videoID === d.videoID)
    //         player.pauseVideo();
    //     })
    //   })
    // }
    // else
    //   this.toast.info("Camera chưa được thêm vào dashboard", 'Thông báo', {
    //     tapToDismiss: true
    //   });
  }
  onPlayClick(date: number): void {
    console.log(new Date(date));
    // this.canvasHeight = 60;
  }
  selectedTime(date: any): void {
    // this.playTime = date.value;
  }
  onRemoveVideo(): void {
    this.sharedData.transferData("eventBtnGroup", "Remove");
    //   if (this.chkItemArrEmpty(this.playerConfig)) {
    //     this.listOfPlayers.forEach(player => {
    //       this.playerConfig.forEach((d, idx) => {
    //         if (player['config'].videoID === d.videoID) {
    //           player.pauseVideo();
    //           this.rmClick(idx);
    //         }
    //       })
    //     });
    //   }
    //   else
    //     this.toast.info("Camera chưa được thêm vào dashboard", 'Thông báo', {
    //       tapToDismiss: true
    //     });
  }
}
