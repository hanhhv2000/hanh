import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DieuKhoanService {

  constructor() { }
  private openSubject = new Subject<any>();

  // Component khác sẽ subscribe vào đây
  open$ = this.openSubject.asObservable();

  // Header gọi hàm này
  open(data?: any) {
    this.openSubject.next(data);
  }
}
