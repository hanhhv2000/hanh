import { Component, OnInit, Output, EventEmitter, ElementRef, Renderer2 } from '@angular/core';
import { Button } from 'protractor';
import { GeneralService } from 'src/app/services/general.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  type: any;
  class_: any;
  icon: any;
  arr: [];
  constructor(private generalService: GeneralService, private elementRef: ElementRef, private renderer2: Renderer2) { }

  ngOnInit() {
    // const btn = document.getElementsByClassName('nav-trigger ng-star-inserted'); //document.getElementsByTagName("BUTTON");
    //btn[0].classList
    //  var queryResult = Button[0].querySelector('.nav-trigger');
    // var wrappedQueryResult = angular.element(queryResult);
    // var btn = document.getElementsByClassName('nav-trigger ng-star-inserted');
    // const tam = Array.from(document.getElementsByClassName('nav-trigger ng-star-inserted'));
    // var arr = Array.prototype.slice.call(btn);
    // for (let i of <any>tam) {
    //   // if (tam[i].className === "nav-group-trigger ng-tns-c51-13") {
    // console.log(queryResult);
    //   // console.log(i);
    // }
    // this.class_ = tam.getAttribute('class');
    // this.icon = tam1.getAttribute('shape');
    // btn.setAttribute('shape', 'rewind');
    // tam1.setAttribute('solid', 'true');
    // this.type = tam.getAttribute('aria-expanded');
    // this.type = tam.getAttribute('aria-expanded');
    //console.log(tam);
    // console.log(btn[0]);
    // if (this.type === 'true') {
    //   // this.renderer2.removeClass(this.elementRef.nativeElement, 'myClass');
    //   console.log('abc');
    //   tam.className = 'myClass';
    //   tam1.setAttribute('direction', 'up');
    // }
    // else {
    //   tam1.setAttribute('direction', 'down');
    // }
  }

  logout() {
    this.generalService.logout();
  }
  ngAfterViewInit() {
    const tam = document.getElementsByTagName("BUTTON")[0];
    let tam1 = document.getElementsByTagName("CDS-ICON")[2];
    // console.log(tam);
    // console.log(tam1);
    tam1.setAttribute('shape', 'rewind');
    tam1.setAttribute('solid', 'true');
    this.type = tam.getAttribute('aria-expanded');
    tam.addEventListener('click', this.onclick.bind(this));
    tam.className = 'myClass';
    // console.log(this.type);
    if (this.type === 'true') {

      tam1.setAttribute('direction', 'up');
    }
    else {
      tam1.setAttribute('direction', 'down');
    }
    this.change_node();
    // let node = document.getElementsByClassName('clr-treenode-caret-icon');
    // let treenode = document.getElementsByClassName('clr-tree-node-content-container');
    // let btnnode = document.getElementsByClassName('clr-treenode-caret');
    // // console.log(node);

    // // console.log(tam2[4]);
    // for (var i = 0; i < node.length; i++) {
    //   let t = treenode[i].getAttribute('aria-expanded');
    //   // btnnode[i].setAttribute('style', 'width:10px;height:10px');
    //   // console.log(t);
    //   node[i].setAttribute('shape', 'play');
    //   node[i].setAttribute('solid', 'true');
    //   btnnode[i].addEventListener('click', this.btn_onclick.bind(this));
    //   if (t === "true") {
    //     node[i].setAttribute('direction', 'right');
    //   }
    //   else {
    //     node[i].setAttribute('direction', 'up');
    //     // console.log(tam[i].className);
    //     // console.log(i);
    //     //   }

    //     //   else {
    //     //     console.log(tam[i].className);
    //     //     console.log(tam.length);
    //   }
    // }
  }
  private change_node() {
    let node = document.getElementsByClassName('clr-treenode-caret-icon');
    let treenode = document.getElementsByClassName('clr-tree-node-content-container');
    let btnnode = document.getElementsByClassName('clr-treenode-caret');


    // console.log(tam2[4]);
    for (var i = 0; i < node.length; i++) {
      let t = treenode[i].getAttribute('aria-expanded');
      // let svg = node[i].shadowRoot.querySelector("svg");
      // console.log(svg);
      //  svg[i].setAttribute('style', 'width:13px;height:13px');
      // console.log(t);
      node[i].setAttribute('shape', 'play');
      node[i].setAttribute('solid', 'true');
      btnnode[i].addEventListener('click', this.btn_onclick.bind(this));
      if (t === "true") {
        node[i].setAttribute('direction', 'right');
      }
      else {
        node[i].setAttribute('direction', 'up');
      }
    }
  }
  public btn_onclick(event: any) {
    let str = event.target.className;
    let s = str.indexOf('ng-tns');
    str = str.substring(s);
    //  let ch = 'clr-treenode-caret-icon' + ' ' + str;
    let node = document.getElementsByClassName('clr-treenode-caret-icon' + ' ' + str);
    let treenode = document.getElementsByClassName('clr-tree-node-content-container' + ' ' + str);
    //'clr-treenode-caret-icon ng-tns-c44-15'
    let t = treenode[0].getAttribute('aria-expanded');
    if (t === "true") {
      node[0].setAttribute('direction', 'right');
      if (str = 'ng-tns-c44-14') {
        this.change_node();
      }
    }
    else {
      node[0].setAttribute('direction', 'up');
    }
    // console.log(ch);
    console.log(str);
    // //console.log(treenode);
    // console.log(event.target.className);
  }
  public onclick(event: any) {

    let tam = document.getElementsByTagName("BUTTON")[0];
    let tam1 = document.getElementsByTagName("CDS-ICON")[2];
    //console.log(tam1);
    this.type = tam.getAttribute('aria-expanded');
    // tam.addEventListener('click', this.onclick.bind(this));
    //  console.log(this.type);
    if (this.type === 'true') {
      // this.renderer2.removeClass(this.elementRef.nativeElement, 'myClass');
      //  console.log('abc');
      tam.className = 'myClass';
      tam1.setAttribute('direction', 'up');
    }
    else {
      tam1.setAttribute('direction', 'down');
    }
    this.change_node();
  }
  public doExpand(event: any) {
    // console.log(event.target);
    // let tam = document.getElementsByTagName("BUTTON")[0];
    // let tam1 = document.getElementsByTagName("CDS-ICON")[2];
    //  console.log(tam1);
    // this.class_ = tam.getAttribute('class');
    // this.icon = tam1.getAttribute('shape');
    // tam1.setAttribute('shape', 'rewind');
    // tam1.setAttribute('solid', 'true');
    // // tam1.setAttribute('flip', 'vertical');
    // //tam1.setAttribute('', "solid");
    // // tam1.className = 'is-solid';
    // console.log(this.icon);
    // this.type = tam.getAttribute('aria-expanded');
    // console.log(this.type);
    // if (this.type === 'true') {
    //   // this.renderer2.removeClass(this.elementRef.nativeElement, 'myClass');
    //   console.log('abc');
    //   tam.className = 'myClass';
    //   tam1.setAttribute('direction', 'up');
    // }
    // else {
    //   tam1.setAttribute('direction', 'down');
    // }
  }

}
