import { Component, EventEmitter, Inject, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { Preset, User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';

@Component({
  selector: 'app-listpreset',
  templateUrl: './listpreset.component.html',
  styleUrls: ['./../preset/preset.component.css', './listpreset.component.css']
})
export class ListpresetComponent implements OnInit {
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  @Output() dataFromListPreset: EventEmitter<any> = new EventEmitter<any>();
  selectedPresetList: string[] = [];  // Danh sách ID Preset đã chọn (dùng để truyền cho child)
  lst = null;
  username: any = [];
  item: string[];
  time: any;
  ten: string;
  max: number = 3600;
  min: number = 5
  subscription: Subscription;
  shape: string;
  title: string;
  chuoi = 'Preset sẽ được cấu hình';
  btn_title: string;
  show = false;
  selected = [];
  prt: Preset;
  message = '';
  items: any;
  shapeTitle: string;
  note: string;
  seqForm: FormGroup;
  content: any;
  modalseq: boolean = false;

  constructor(
    private api: ApiService,
    private cvTen: ShareDataService,
    private fb: FormBuilder,

  ) {
    // this.content = data.content;
    this.seqForm = this.fb.group({
      ten: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(32),
      ]],
      time: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(3600),
      ]],
      note: ['', [
        Validators.maxLength(30),
      ]],
    })
  }
  ngOnInit(): void {
    // setTimeout(() => {
    //   // this.modalseq = true;
    //   // this.open(this.content);
    // }, 200);
    // this.open(this.content);
  }
  // open(prt: any) {
  //   console.log('listPreset', prt)
  //   this.modalseq = true;
  //   this.lst = true;
  //   this.title = prt.title;
  //   this.btn_title = prt.btn_title;
  //   this.shape = prt.shape;
  //   this.shapeTitle = prt.shapeTitle;
  //   if (prt.data.length !== 0) {
  //     this.items = prt;
  //     this.seqForm.controls.ten.setValue(prt.data.sequenceName);
  //     this.seqForm.controls.time.setValue(prt.time);
  //     this.seqForm.controls.note.setValue(prt.data.note);
  //   }
  //   else {
  //     this.seqForm.controls.time.setValue(10);
  //     this.seqForm.controls.ten.setValue('');
  //     this.items = '';
  //     this.seqForm.controls.note.setValue('');
  //   }
  //   setTimeout(() => {
  //     if (this.autofocus) {
  //       this.autofocus.setFocus();
  //     }
  //   }, 0.1);
  //   // console.log('this.items',this.items)
  // }
  open(prt: any) {
    console.log('listPreset open:', prt);
    this.modalseq = true;
    this.lst = true;
    this.title = prt.title;
    this.btn_title = prt.btn_title;
    this.shape = prt.shape;
    this.shapeTitle = prt.shapeTitle;

    if (prt.data && prt.data._id) {
      // Trường hợp SỬA
      this.items = prt;
      this.seqForm.patchValue({
        ten: prt.data.sequenceName || '',
        time: prt.time || 10,
        note: prt.data.note || ''
      });

      // TRUYỀN ĐÚNG presetList HIỆN TẠI vào child để mark selected
      this.selectedPresetList = prt.data.presetList || [];  // ← Thêm biến này
    } else {
      // Trường hợp THÊM MỚI
      this.seqForm.reset();
      this.seqForm.patchValue({ time: 10 });
      this.items = '';
      this.selectedPresetList = [];  // Reset selected
    }

    setTimeout(() => {
      if (this.autofocus) this.autofocus.setFocus();
    }, 100);
  }
  onClose() {
    this.modalseq = false;
  }

  // async savedataSequence() {
  //   if (this.item.length > 0) {
  //     let str = '';
  //     if (this.items === '')
  //       str = this.cvTen.convertViToEn(this.seqForm.controls.ten.value, false);
  //     else
  //       str = this.items.data._id
  //     console.log('this.items.data._id', this.items.data);
  //     try {
  //       // str = this.cvTen.replaceSpace(str.toString());//.replaceAll(' ','');
  //       let ten = this.seqForm.controls.ten.value.toString().trimEnd().trimStart();
  //       let note = this.seqForm.controls.note.value.trimEnd().trimStart();

  //       const res = this.items === '' ? await this.api.createSequence(ten, this.item, parseInt(this.seqForm.controls.time.value), note) :
  //         await this.api.updateSequence(str, ten, this.item, parseInt(this.seqForm.controls.time.value), note);
  //       if (res.status === 'OK') {
  //         this.cvTen.showSuccess(this.items === '' ? 'Thêm mới thành công!' : 'cập nhật thành công !');
  //         this.modalseq = false;
  //         console.log('res.data===========', res.data);
  //         this.dataFromListPreset.emit(res.data);
  //       }
  //     }
  //     catch (err) {
  //       this.cvTen.showError('Lỗi :' + err);
  //       this.lst = null;
  //       this.modalseq = true;
  //     }
  //   } else {
  //     this.cvTen.showInfo('Chưa chọn Preset');
  //     this.modalseq = true;
  //   }
  // }

  async savedataSequence() {
    if (this.item.length === 0) {
      this.cvTen.showInfo('Vui lòng chọn ít nhất một Preset');
      return;
    }

    if (this.seqForm.invalid) {
      return;
    }

    const ten = this.seqForm.controls['ten'].value.toString().trim();
    const note = this.seqForm.controls['note'].value?.toString().trim() || '';
    const time = parseInt(this.seqForm.controls['time'].value, 10);

    try {
      let res: any;

      if (this.items === '' || !this.items.data?._id) {
        // Thêm mới
        res = await this.api.createSequence(ten, this.item, time, note);
      } else {
        // Cập nhật - BÂY GIỜ DÙNG METHOD ĐÃ FIX
        res = await this.api.updateSequence(
          this.items.data._id,
          ten,
          this.item,
          time,
          note
        );
      }

      // Thành công (cả thêm và sửa) - cấu trúc res giống nhau
      this.cvTen.showSuccess(this.items === '' ? 'Thêm mới thành công!' : 'Cập nhật thành công!');
      this.modalseq = false;
      this.dataFromListPreset.emit(true);

    } catch (err: any) {
      console.error('Lỗi lưu Sequence:', err);
      this.cvTen.showError('Lỗi lưu Sequence: ' + (err.message || JSON.stringify(err)));
    }
  }

  onMessageChange(item: any) {
    console.log('itempresetchoose', item);
    this.item = [];
    this.item = item;
  }


}

