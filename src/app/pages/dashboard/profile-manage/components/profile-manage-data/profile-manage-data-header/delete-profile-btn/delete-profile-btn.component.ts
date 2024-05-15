import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-delete-profile-btn',
  templateUrl: './delete-profile-btn.component.html',
  styleUrls: [],
})
export class DeleteProfileBtnComponent implements OnInit {
  constructor(private toastr: ToastrService) {}

  ngOnInit(): void {}

  handleRemoveMultiFaceProfile() {
    this.toastr.warning('Bạn chưa chọn hồ sơ để xóa');
  }
}
