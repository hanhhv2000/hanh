import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { CamStatusManagerService } from './services/cam-status-manager.service';
import { AppConfigService } from './services/app-config.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  constructor(
    private router: Router,
    private cammanager: CamStatusManagerService,
    private titleService: Title,
    private appConfig: AppConfigService,
  ) { }

  ngOnInit(): void {
    console.log('App init');
    this.titleService.setTitle(this.appConfig.appTitle);
    this.router.initialNavigation();
    this.cammanager.startSocket();
  }
}
