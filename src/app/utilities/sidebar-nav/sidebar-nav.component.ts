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
  // camList: any = []
  // configList: any = [];
  // CamUrlList: any = [];
  // responseData: any = [];

  isFavDataAvailable = false;
  constructor(private ser: ShareDataService, private generalService: GeneralService) { }
  //constructor() { }

  ngOnInit(): void {
    // this.subscription = this.ser.currentDetail.subscribe(data => {

    //   // console.log('sdgf', data)
    //   this.khoa = <any>data;
    //   if (this.khoa.signal) {
    //     //   this.downloadingFile = false;
    //     //this.GridDefault();
    //     // console.log(this.khoa.signal);
    //     // this.change_node();
    //   }
    // });
    this.subscription = this.ser.currenttinhieu.subscribe(message => this.sig = message);
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.refresh_btn();
      this.change_node();
    }, 1000);
    // const el = document.getElementsByTagName("CLR-VERTICAL-NAV")[0];
    // // const tam = document.getElementsByTagName("BUTTON")[0];
    // // let tam1 = document.getElementsByTagName("CDS-ICON")[2];
    // // // let tam2 = document.getElementsByTagName("CDS-ICON")[3];
    // //console.log(el.firstElementChild);
    // const tam = el.firstElementChild.getElementsByTagName("BUTTON");

    // this.type = el.firstElementChild.getAttribute('aria-expanded');
    // // const t = tam.firstElementChild.getElementsByTagName("CDS-ICON")[0];

    // console.log(tam);
    // el.firstElementChild.addEventListener('click', this.on_click.bind(this));
    // tam1.setAttribute('shape', 'rewind');
    // tam1.setAttribute('solid', 'true');
    // this.type = tam.getAttribute('aria-expanded');
    // tam.addEventListener('click', this.onclick.bind(this));
    // tam.className = 'myClass';
    // // console.log(this.type);
    // if (this.type === 'true') {
    //   tam1.setAttribute('direction', 'up');
    // }
    // else {
    //   tam1.setAttribute('direction', 'down');
    // }
    // this.change_node();
    // }
  }
  refresh_btn() {
    const el = document.getElementsByTagName("CLR-VERTICAL-NAV")[0];
    const tam = el.getElementsByTagName("BUTTON")[0];
    const el1 = document.getElementsByTagName("CLR-VERTICAL-NAV-GROUP")[1]
    //console.log(el1);
    // const tam1 = tam.firstElementChild.getElementsByTagName("CDS-ICON")[0];
    tam.addEventListener('click', this.on_click.bind(this));
    // tam1.addEventListener('click', this.on_clickIcon.bind(this));
  }
  private change_node() {
    let node = document.getElementsByClassName('clr-treenode-caret-icon');
    let treenode = document.getElementsByClassName('clr-tree-node-content-container');
    let btnnode = document.getElementsByClassName('clr-treenode-caret');
    let divnode = document.getElementsByClassName('clr-treenode-content');
    // let s = chuoi.indexOf('ng-tns');
    //  let str = chuoi.substring(s);
    // let savenode = document.getElementsByTagName('cds-tag');
    // console.log(savenode);

    for (var i = 0; i < node.length; i++) {
      // let t = treenode[i].getAttribute('aria-expanded');
      // node[i].setAttribute('shape', 'play');
      // node[i].setAttribute('solid', 'true');
      // node[i].setAttribute('size', 'sm');
      // node[i].setAttribute('onmouseover', "this.style.color='#8faebd';")
      // node[i].setAttribute('onmouseout', "this.style.color='#f0f3f5';")
      btnnode[i].setAttribute('style', 'height:28px');
      divnode[i].setAttribute('style', 'height:28px');
      // divnode[i].setAttribute('onmouseover', "this.style.visibility='visible';")

      // divnode[i].addEventListener('mouseover', function (e) {
      //   console.log(e.target)
      // }, false);
      //  divnode[i].setAttribute('onmouseover', 'this.get_element(this)')
      treenode[i].setAttribute('style', 'height: 28px');
      btnnode[i].addEventListener('click', this.btn_onclick.bind(this));
      //   if (t === "true") {
      //     node[i].setAttribute('direction', 'right');
      //     // console.log(node[i].classList);
      //   }
      //   else {
      //     node[i].setAttribute('direction', 'up');
      //   }
      // }
      // let groupnode_icon = document.getElementsByClassName('nav-group-trigger-icon');
      // let groupnode = document.getElementsByClassName('nav-group-trigger');
      // for (let j = 0; j < groupnode.length; j++) {
      //   let h = groupnode[j].getAttribute('aria-expanded');
      //   // console.log(h);
      //   groupnode_icon[j].setAttribute('shape', 'play');
      //   groupnode_icon[j].setAttribute('solid', 'true');
      //   groupnode_icon[j].setAttribute('size', 'sm');
      //   if (h === "true") {
      //     groupnode_icon[j].setAttribute('direction', 'right');
      //   }
      //   else {
      //     groupnode_icon[j].setAttribute('direction', 'up');
      //   }
    }
  }
  public btn_onclick(event: any) {
    let chuoi = event.target.className;
    //  console.log(chuoi);
    let s = chuoi.indexOf('ng-tns');
    let str = chuoi.substring(s);
    //console.log(str);
    //let node = document.getElementsByClassName('clr-treenode-caret-icon' + ' ' + str);
    //let treenode = document.getElementsByClassName('clr-tree-node-content-container' + ' ' + str);
    //let btnnode = document.getElementsByClassName('clr-treenode-caret' + ' ' + str);
    //'clr-treenode-caret-icon ng-tns-c44-15'
    // console.log(treenode[0].textContent);
    let tree_node = document.getElementsByClassName('node_children');
    for (let i = 0; i < tree_node.length; i++) {
      tree_node[i].setAttribute('style', 'height: 28px');
      const t = tree_node[i].getElementsByTagName("div");
      for (let j = 0; j < t.length - 1; j++) {
        t[j].setAttribute('style', 'height: 28px');
      }
    }
    // console.log(t);
    // if (chuoi === 'clr-treenode-caret-icon' + ' ' + str) {
    //   let t = treenode[0].getAttribute('aria-expanded');
    //   if (t === "true") {
    //     node[0].setAttribute('direction', 'right');
    //     if (treenode[0].textContent === ' Layout Templates ') {
    //       this.change_node();
    //     }
    //   }
    //   else {
    //     node[0].setAttribute('direction', 'up');
    //   }
    // }
    // else {
    //   let p_node = btnnode[0].parentElement.getAttribute('aria-expanded');
    //   if (p_node === 'true') {
    //     btnnode[0].firstElementChild.setAttribute('direction', 'right');
    //     if (btnnode[0].parentElement.textContent === ' Layout Templates ') {
    //       this.change_node();
    //     }
    //   }
    //   else
    //     btnnode[0].firstElementChild.setAttribute('direction', 'up');
    // }


  }
  // public onclick(event: any) {
  //   let tam = document.getElementsByTagName("BUTTON")[0];
  //   let tam1 = document.getElementsByTagName("CDS-ICON")[2];
  //   // console.log(event);
  //   this.type = tam.getAttribute('aria-expanded');
  //   // tam.addEventListener('click', this.onclick.bind(this));
  //   //  console.log(this.type);
  //   if (this.type === 'true') {
  //     tam.className = 'myClass';
  //     tam1.setAttribute('direction', 'up');
  //     this.trans_sig_button(true);
  //   }
  //   else {
  //     tam1.setAttribute('direction', 'down');
  //     this.trans_sig_button(false);
  //   }
  //   this.change_node();

  // }
  private trans_sig_button(sig: boolean) {
    let newsig = new resize_scr();
    newsig.tinhieu = sig;
    this.ser.changeTinhieu(newsig);
    // console.log(newsig.tinhieu);
  }
  on_click(e: any) {
    console.log(e.target.className);
    let node = document.getElementsByClassName('navbar')[0];
    let nod = document.getElementsByClassName('preset')[0];
    // const el = document.getElementsByTagName("CLR-VERTICAL-NAV")[0];
    // const tam = el.getElementsByTagName("BUTTON")[0];

    let treenode = document.getElementsByClassName(e.target.className);
    if (e.target.className === 'nav-trigger-icon') {
      this.type = treenode[0].parentElement.getAttribute('aria-expanded');
    }
    else
      this.type = treenode[0].getAttribute('aria-expanded');
    //  console.log(this.type);
    if (this.type === 'true') {
      //tam.className = 'myClass';
      if (nod.classList.contains('preset')) {
        nod.classList.remove('preset');
        nod.classList.add('navbar');
      }// tam1.setAttribute('direction', 'up');
      this.trans_sig_button(true);
      //  node.a('navbar');

    }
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
}
