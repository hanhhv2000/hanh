import { Component, ElementRef, Inject, OnInit, QueryList, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShareDataService } from 'app/pages/share-data.service';
import { ApiService } from 'app/services/api.service';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';

@Component({
  selector: 'app-listfilevideo',
  templateUrl: './listfilevideo.component.html',
  styleUrls: ['./listfilevideo.component.css']
})
export class ListfilevideoComponent implements OnInit {
  @ViewChildren('Time', { read: ElementRef }) TimePick!: QueryList<ElementRef>;
  basic: boolean = true;
  videoList: any = [];
  loading: boolean = false;
  fileForm: FormGroup;
  content: any;
  FileCamList: any;
  hourAdd_: number = 0;
  currentDatePick: string = '2024-07-29';
  currentTimePick: string = '13:00';
  singleSelected: any;
  time: string = '';
  date: string = '';
  timeEnd: string = '';
  dateEnd: string = '';
  curr_Date_Start: string = '';
  curr_Time_Start: string = '';
  curr_Date_End: string = '';
  curr_Time_End: string = '';
  box: any;


  constructor(@Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private fb: FormBuilder,
    private apivideolist: ApiService, public dialogRef: ClrDialogRef<ListfilevideoComponent>) {
    this.content = data.content;
    this.fileForm = this.fb.group({
      donviCha: ['', [
        Validators.required,
      ]],
    })
  }

  ngOnInit(): void {
    let t = new Date();
    let da = this.month2digits(t.getDate())
    let mon = this.month2digits(t.getMonth() + 1);
    let hour = this.month2digits(t.getHours() - 1);
    let hourEnd = this.month2digits(t.getHours());
    let min = this.month2digits(t.getMinutes());
    let y = t.getFullYear().toString();
    this.time = hour + ':' + min;
    this.date = y + '-' + mon + '-' + da;
    this.timeEnd = hourEnd + ':' + min;
    this.dateEnd = y + '-' + mon + '-' + da;

  }
  month2digits(month): string {
    return (month < 10 ? '0' : '') + month;
  }
  public refreshFileCamList(Id: string, currentDateEnd: string, currentTimeEnd: string, currentDateStart: string, currentTimeStart: string) {
    this.videoList = [];
    return new Promise(async resolve => {
      try {
        this.loading = true;
        let endTime_ = this.addTimesToDay(new Date(currentDateEnd + ' ' + currentTimeEnd + ':' + '00'), this.hourAdd_);
        let startTime_ = this.addTimesToDay(new Date(currentDateStart + ' ' + currentTimeStart + ':' + '00'), - this.hourAdd_);
        // console.log('z----', startTime_, endTime_);
        if (endTime_ - startTime_ > 0 || endTime_ - startTime_ == 0) {
          const res = await this.apivideolist.searchVideo(Id, null, null, startTime_, endTime_);
          console.log('Tìm kiếm videos', res)
          if (res.code === 1 && res.data.length > 0) {
            this.videoList = res.data;
          }
          else if (res.data.length == 0) {
            // this.ser.showWarn('Không có dữ liệu!');
            this.loading = false;
            return;
          }
        }
        else {
          this.ser.showWarn('thời gian bắt đầu lớn hơn thời gian kết thúc!');
          this.loading = false;
          return;
        }
        resolve(true);
      } catch (err) {
        this.ser.showError('Lỗi load data cam - ' + Id + ': ' + err);   // this.FileCamList = null;
        resolve(true);
      }
      // console.log('fileplayback', this.videoList)
      this.loading = false;
    });
  }
  addTimesToDay(time: Date, hourAdd: number) {
    return new Date(time).setHours(time.getHours() + hourAdd);
  }
  selectionChanged(e: any) {
    this.FileCamList = [];
    this.FileCamList = e;
    console.log(this.FileCamList);
  }
  onClose(el: any) {
    if (this.FileCamList) {
      let tam = this.content.videoID.split('_');
      this.dialogRef.close({ data: this.FileCamList, index: tam[1] });
      this.basic = false;
    } else
      this.ser.showInfo('Chưa chọn video');
  }
  setTimeStart(e: any) {
    console.log(e.target.value);
    this.curr_Time_Start = e.target.value;
  }
  setDateStart(e: any) {
    console.log(e.target.value);
    this.curr_Date_Start = e.target.value;
  }
  setTimeEnd(e: any) {
    console.log(e.target.value);
    this.curr_Time_End = e.target.value;
  }
  setDateEnd(e: any) {
    console.log(e.target.value);
    this.curr_Date_End = e.target.value;
  }
  getFile() {
    if (this.curr_Date_End == '')
      this.curr_Date_End = this.dateEnd;
    if (this.curr_Time_End == '')
      this.curr_Time_End = this.timeEnd;
    if (this.curr_Date_Start == '')
      this.curr_Date_Start = this.date;
    if (this.curr_Time_Start == '')
      this.curr_Time_Start = this.time;
    this.refreshFileCamList(this.content.videoName, this.curr_Date_End, this.curr_Time_End, this.curr_Date_Start, this.curr_Time_Start);
  }
  ngAfterViewInit() {
    // this.box = this.TimePick.first.nativeElement();
    setTimeout(() => {
      this.box = document.getElementsByTagName('cds-control-action');
    }, 300);

    // console.log(this.box);
  }

}
