import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';

@Component({
  selector: 'app-dieukhoan',
  templateUrl: './dieukhoan.component.html',
  styleUrls: ['./dieukhoan.component.css']
})
export class DieukhoanComponent implements OnInit {
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
  modal: boolean = true;
  ten: string;
  title: string;
  content: any;
  description: string;
  selected: boolean = false;
  signUpForm: FormGroup;
  constructor(@Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<DieukhoanComponent>, private fb: FormBuilder, private ser: ShareDataService) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      chk: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.title = 'Điều khoản khách hàng';
    const temp = this.content;
    console.log('temp', temp);
    // console.log('dsf', this.content.data);
    this.description = "abc";
  }
  submit() {
    console.log(this.signUpForm.controls.chk.value);
    const controls = this.signUpForm.controls;
    this.clrForm.markAsTouched();
    console.log(controls.status);
    if (this.signUpForm.controls.chk.value == undefined || !this.signUpForm.controls.chk.value) {
      this.modal = true;
      this.ser.showInfo("Chưa chọn đồng ý điều khoản!");
      return false;
    } else {
      this.dialogRef.close({ data: true });
      this.modal = false;
    }
    // this.dialogRef.close({ data: false });
    // this.modal = false;
  }
  btnNotOK_Click() {
    this.dialogRef.close({ data: false });
    this.modal = false;
  }
  onChangeCheck() {
    // if( this.selected)
    this.selected = !this.selected;
    console.log(this.signUpForm.controls.chk.value);
  }
  revertAgreement_Click() {
    this.dialogRef.close({ data: true });
    this.modal = false;
  }
}
