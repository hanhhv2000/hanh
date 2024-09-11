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
  myForm: FormGroup;
  currentMin = 0;
  currentTimePick = 0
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

  private subscription: Subscription[] = [];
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
    this.subscription.push(this.sharedData.subscribe('emptyPlayer', d => {
      this.sig = d;
    }))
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
    this.currentMin = today.getMinutes();
    let phut = Math.floor(this.currentMin / 6);
    this.currentTimePick = today.getHours() + phut / 10;
    this.setTimeLabel();
    this.getTimeFromplayback();
    this.refreshEmptyPlayer();
    console.log('time', this.currentTimePick, phut)
  }
  //ngAfterViewInit
  setTimeLabel() {
    this.displayTimeLabel = this.splitNumber(this.currentTimePick)[0] + ':' + (this.splitNumber(this.currentTimePick)[1] * 10 * 60 / 10 < 10 ? '0' + this.splitNumber(this.currentTimePick)[1] * 10 * 60 / 10 : this.splitNumber(this.currentTimePick)[1] * 10 * 60 / 10)
    // this.displayTimeLabel = this.splitNumber(this.currentHour)[0] + ':' + (this.splitNumber(this.currentMin)[0] < 10 ? '0' + this.splitNumber(this.currentMin)[0] : this.splitNumber(this.currentMin)[0])

  }

  slideOnWheel(e) {
    e.preventDefault();
  }
  ngAfterViewInit() {
    this.ele = this.tick.first.nativeElement;
    setTimeout(() => {
      this.emitChangeValue();
    }, 200);

  }
  getTimeFromplayback() {
    //Hàm dùng tô màu các khung giờ có file ghi.
    this.subscription.push(this.sharedData.subscribe('arrPlayerTime', d => {
      let arr = [];
      if (d.length > 0) {
        d.forEach(e => {
          setTimeout(() => {
            let el = this.ele.getElementsByClassName('tick N' + e);
            el[0].setAttribute('style', 'color: #f9ab00; font-size:10px;  border-radius: 50% !important;');
          }, 100);
        })
      }
      arr = this.timeline.filter(x => !d.includes(x));

      arr.forEach(m => {
        setTimeout(() => {
          let el = this.ele.getElementsByClassName('N' + m);
          let tam = el[0].hasAttribute('style');
          if (tam)
            el[0].removeAttribute('style');
        }, 100);
      })
    }))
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
    this.subscription.forEach(subscription => subscription.unsubscribe());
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
    this.clearTimeLine();
  }
  clearTimeLine() {
    for (let i = 0; i <= 23; i++) {
      let el = this.ele.getElementsByClassName('N' + i);
      setTimeout(() => {
        let tam = el[0].hasAttribute('style');
        if (tam)
          el[0].removeAttribute('style');
      }, 100);
    }
  }
}
