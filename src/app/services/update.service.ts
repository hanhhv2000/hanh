import { Injectable, NgZone } from "@angular/core";
import { BehaviorSubject } from "rxjs";


@Injectable({ providedIn: 'root' })
export class UpdateService {
 private statusSubject = new BehaviorSubject<string>('');
  status$ = this.statusSubject.asObservable();

  private progressSubject = new BehaviorSubject<number>(0);
  progress$ = this.progressSubject.asObservable();

  constructor(private zone: NgZone) {
     window.electron?.rendererReady(); 
    if (window.electron) {
      window.electron.onUpdateStatus((status: string) => {
         this.zone.run(() => {
          this.statusSubject.next(status);
        });
      });

      window.electron.onUpdateProgress((percent: number) => {
        this.zone.run(() => {
          this.progressSubject.next(percent);
        });
      });
      window.electron.rendererReady();
    }
  }
}