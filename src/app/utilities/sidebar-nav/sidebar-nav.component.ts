import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { resize_scr } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { GeneralService } from 'src/app/services/general.service';

@Component({
  selector: 'app-sidebar-nav',
  templateUrl: './sidebar-nav.component.html',
  styleUrls: ['./sidebar-nav.component.css']
})
export class SidebarNavComponent implements OnInit {
  type: any;
  class_: any;
  icon: any;
  arr: [];
  selected: boolean = false;
  opt: any = {};
  subscription: Subscription;
  // subscrption: Subscription;
  khoa: any = [];
  sig: resize_scr;
  collapsed = false;
  collapseNav = false;

  isFavDataAvailable = false;
  constructor(private ser: ShareDataService, private generalService: GeneralService) { }
  //constructor() { }
  ngOnInit(): void {

    this.subscription = this.ser.currenttinhieu.subscribe(message => this.sig = message);
    // this.collapsed = true;
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.refresh_btn();
      this.change_node();
    }, 1000);
    this.subscription = this.ser.subscribe("transferTimer", msg => {
      this.collapsed = msg
    })
  }
  refresh_btn() {
    const el = document.getElementsByTagName("CLR-VERTICAL-NAV")[0];
    const tam = el.getElementsByTagName("BUTTON")[0];
    tam.addEventListener('click', this.on_click.bind(this));
    // tam1.addEventListener('click', this.on_clickIcon.bind(this));
  }
  private change_node() {
    let node = document.getElementsByClassName('clr-treenode-caret-icon');
    let treenode = document.getElementsByClassName('clr-tree-node-content-container');
    let btnnode = document.getElementsByClassName('clr-treenode-caret');
    let divnode = document.getElementsByClassName('clr-treenode-content');

    for (var i = 0; i < node.length; i++) {
      btnnode[i].setAttribute('style', 'height:28px');
      divnode[i].setAttribute('style', 'height:28px');
      treenode[i].setAttribute('style', 'height: 28px');
      btnnode[i].addEventListener('click', this.btn_onclick.bind(this));

    }
  }
  public btn_onclick(event: any) {

    let tree_node = document.getElementsByClassName('node_children');
    for (let i = 0; i < tree_node.length; i++) {
      tree_node[i].setAttribute('style', 'height: 28px');
      const t = tree_node[i].getElementsByTagName("div");
      for (let j = 0; j < t.length - 1; j++) {
        t[j].setAttribute('style', 'height: 28px');
      }
    }


  }

  private trans_sig_button(sig: boolean) {
    let newsig = new resize_scr();
    newsig.tinhieu = sig;
    this.ser.changeTinhieu(newsig);
    // console.log(newsig.tinhieu);
  }
  on_click(e: any) {
    console.log(e.target.className);
    let treenode = document.getElementsByClassName(e.target.className);
    if (e.target.className === 'nav-trigger-icon') {
      this.type = treenode[0].parentElement.getAttribute('aria-expanded');
    }
    else
      this.type = treenode[0].getAttribute('aria-expanded');
    //  console.log(this.type);
    if (this.type === 'true') {
      this.trans_sig_button(true);
    }
    else {
      this.trans_sig_button(false);
    }
  }
  on_clickIcon(e: any) {
    //console.log(e.target.className);
    let node = document.getElementsByClassName('navbar')[0];
    let nod = document.getElementsByClassName('preset')[0];

    // let treenode = document.getElementsByClassName(e.target.className);
    // this.type = treenode[0].getAttribute('aria-expanded');
    //  console.log(this.type);
    // if (this.type === 'true') {
    //tam.className = 'myClass';
    if (nod.classList.contains('preset')) {
      nod.classList.remove('preset');
      nod.classList.add('navbar');
      this.trans_sig_button(true);
    }// tam1.setAttribute('direction', 'up');

    //  node.a('navbar');


    else {
      // tam1.setAttribute('direction', 'down');
      this.trans_sig_button(false);
      if (node.classList.contains('navbar')) {
        node.classList.remove('navbar');
        node.classList.add('preset');
      }
      // node.removeAttribute('navbar');
    }
    //  this.change_node();

  }
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  get_element(e) {
    let tag = e.classList;
    console.log(tag)
  }
  doExpand(e: any) {
    console.log(e);
  }
}
