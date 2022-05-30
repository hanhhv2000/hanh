import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent implements OnInit {
  modalTitle: string = 'afdsgdg';
  modalContent = 'aaaaaaaaaaaa';
  constructor() { }

  ngOnInit(): void {
  }
  closeModal(u, e) {

  }

}
