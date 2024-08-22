import { Component, ElementRef, EventEmitter, Input, NgZone, OnInit, Output, QueryList, SimpleChanges, ViewChild, ViewChildren, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { ShareDataService } from 'src/app/pages/share-data.service';

@Component({
  selector: 'app-playback-timeline',
  templateUrl: './playback-timeline.component.html',
  styleUrls: ['./playback-timeline.component.css'],
  encapsulation: ViewEncapsulation.ShadowDom
})
export class PlaybackTimelineComponent implements OnInit {
  @ViewChild('tableBody') table: ElementRef;
  @ViewChildren('tick', { read: ElementRef }) tick !: QueryList<ElementRef>;
  @ViewChild('timeline') time_line: ElementRef;
  @Input() config: {
    isScrollable: boolean,
    isDisplayTimePickLabel: boolean,
    startTime: number
  } = {
      isScrollable: true,
      isDisplayTimePickLabel: true,
      startTime: 12
    };
  @Input() step: string;
  @Input() frame: any;
  @Output('dataChange') dataChange = new EventEmitter<any>();
  @Output('layoutNum') layoutNum = new EventEmitter<any>();
  clrLabelSize = 2;
  clrLayout = 'horizontal';
  defaultDate: any;
  myForm: FormGroup;
  slider
  currentTimePick = 0
  // currentDatePick = moment().format('DD/MM/YYYY');
  currentDatePick = moment().format('YYYY-MM-DD');
  placeholder: string
  displayTimeLabel = ''
  date: Date;
  ele: any;
  timeline = [];
  timeLineStatus = false;
  TIME_DURATION = 1500;
  sig = '';
  unionForm: FormGroup;
  camGrid: any = [];
  khungHinh: number = 0;

  private subscription: Subscription;
  constructor(private fb: FormBuilder, private zone: NgZone, private sharedData: ShareDataService) {
    this.unionForm = this.fb.group({
      datePicker: ['', []],
      displayTimeLabel: ['', []],
      // matKhauMoi2: [''],
    });
  }
  emitChangeValue() {
    this.dataChange.emit({
      currentTimePick: this.displayTimeLabel,
      currentDatePick: this.currentDatePick,
      khung: this.khungHinh
    });
  }
  refreshEmptyPlayer() {
    this.subscription = this.sharedData.subscribe('emptyPlayer', d => {
      this.sig = d;
    })
  }
  timePickChange(e: any) {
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
    this.timeLineStatus = true;

    setTimeout(() => {
      this.timeLineStatus = false;
    }, this.TIME_DURATION);
    //this.sig = '';
    //setTimeout() { this.timeLineStatus = false; }, 2000);
  }
  datePickChange() {
    this.emitChangeValue()
  }
  ngOnInit(): void {
    let today = new Date();
    this.currentTimePick = today.getHours();// this.config.startTime;
    this.setTimeLabel();
    this.getTimeFromplayback();
    this.defaultDate = moment(new Date()).format('YYYY-MM-DD');
    this.refreshEmptyPlayer();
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

    e.preventDefault();

    // console.log(e)
    // let self = this;
    // if (this.config.isScrollable) {
    //   if (e.deltaY < 0) {
    //     self.zone.run(() => {
    //       let res = parseFloat((self.currentTimePick + 0.1).toFixed(1))
    //       //   console.log(res)
    //       if (res <= 23.9)
    //         self.currentTimePick = res
    //       else {
    //         self.goDate('next');
    //         self.currentTimePick = 0;
    //       }
    //       self.setTimeLabel()
    //       self.emitChangeValue()
    //     });
    //   } else {
    //     self.zone.run(() => {
    //       let res = parseFloat((self.currentTimePick - 0.1).toFixed(1))
    //       if (res >= 0)
    //         self.currentTimePick = res
    //       else {
    //         self.goDate('previous');
    //         self.currentTimePick = 23.9;
    //       }
    //       self.setTimeLabel()
    //       self.emitChangeValue()
    //     });
    //   }
    // }
  }
  ngAfterViewInit() {
    let today = new Date();
    this.currentTimePick = today.getHours();//this.config.startTime;
    this.slider = document.getElementById('timeLine') as HTMLInputElement;
    this.ele = this.tick.first.nativeElement;
    setTimeout(() => {
      this.emitChangeValue();
    }, 200);

  }
  getTimeFromplayback() {
    //Hàm dùng tô màu các khung giờ có file ghi.
    this.subscription = this.sharedData.subscribe('arrPlayerTime', d => {
      let arr = [];
      for (let i = 0; i < 24; i++) {
        this.timeline.push(i);
      }
      if (d.length > 0) {
        d.forEach(e => {
          setTimeout(() => {
            let el = this.ele.getElementsByClassName('tick N' + e);
            el[0].setAttribute('style', 'color: #f9ab00; font-size:10px;  border-radius: 50% !important;');
          }, 100);
        })
      }
      arr = this.timeline.filter(x => !d.includes(x));
      // } else
      //   arr = this.timeline;
      arr.forEach(m => {
        setTimeout(() => {
          let el = this.ele.getElementsByClassName('N' + m);
          let tam = el[0].hasAttribute('style');
          if (tam)
            el[0].removeAttribute('style');
        }, 100);
      })
    })
  }
  splitNumber(num) {
    num = ("" + num).match(/^(-?[0-9]+)([,.][0-9]+)?/) || [];
    return [~~num[1], +(0 + num[2]) || 0];
  }
  goDate(nav) {
    switch (nav) {
      case 'next':
        this.currentDatePick = moment(this.currentDatePick).add(1, "days").format('YYYY-MM-DD');
        this
        break;
      case 'previous':
        this.currentDatePick = moment(this.currentDatePick).subtract(1, "days").format('YYYY-MM-DD');
        break;
      default:
        break;
    }
    this.emitChangeValue()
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
  }
  onPause(): void {
    this.sharedData.transferData("eventBtnGroup", "Pause");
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

  }
  onForward(): void {
    this.sharedData.transferData("eventBtnGroup", "Forward");
  }
  onReverse(): void {
    this.sharedData.transferData("eventBtnGroup", "Reverse");
  }
  onClickTimeLine(): void {
    let tam = {
      currentTimePick: this.displayTimeLabel,
      currentDatePick: this.currentDatePick
    }
    this.sharedData.transferData("eventBtnGroup", "TimeLine");
  }
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  clrDateChange(e) {
  }
  ngOnChanges(changes: SimpleChanges) {
    // var tam: any = [];
    for (const propName in changes) {
      if (changes.hasOwnProperty(propName)) {
        if (propName === 'frame') {
          this.camGrid = changes[propName].currentValue;
        }
      }
    }

  }
  selectFrame(e) {
    this.khungHinh = e;
    this.layoutNum.emit({
      currentTimePick: this.displayTimeLabel,
      currentDatePick: this.currentDatePick,
      khung: this.khungHinh
    });
  }
}
