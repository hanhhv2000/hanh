import { Component, NgZone } from '@angular/core';
import { UpdateService } from '../../../services/update.service';


@Component({
  selector: 'app-update-modal',
  standalone: false,
  templateUrl: './update-modal.component.html',
  styleUrls: ['./update-modal.component.scss']
})
export class UpdateModalComponent {
  open = false;
  status = '';
  progress = 0;

  constructor(private updateSvc: UpdateService, private zone: NgZone) {

  }
  ngOnInit() {

    this.updateSvc.status$.subscribe(status => {
      if (!status) return;
      this.status = status;
      this.open = true;
    });

    this.updateSvc.progress$.subscribe(percent => {
      this.progress = percent;
    });

  }
  showModal(status: string) {
    this.status = status;
    this.open = true;
  }
  download() {
    window.electron.downloadUpdate();
  }
  restart() {
    window.electron.restartApp();
  }
}
