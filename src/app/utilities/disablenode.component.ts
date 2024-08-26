import {
  AfterViewInit,
  Input,
  ContentChild,
  Directive,
  ElementRef,
  HostBinding,
  OnChanges,
  Renderer2
} from "@angular/core";

@Directive({
  selector: "clr-tree-node[clrDisabled]"
})
export class disableNode implements OnChanges, AfterViewInit {
  @Input()
  public clrDisabled: boolean;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  public ngOnChanges() {
    this.ngAfterViewInit();
  }

  public ngAfterViewInit() {
    const checkboxWrapper = this.el.nativeElement.querySelector(
      ".clr-tree-node-content-container"
    );
    const tam =
      console.log('checkboxWrapper', checkboxWrapper)
    if (checkboxWrapper) {
      if (this.clrDisabled) {
        this.renderer.addClass(checkboxWrapper, "clr-form-control-disabled");
      } else {
        this.renderer.removeClass(checkboxWrapper, "clr-form-control-disabled");
      }
    }

    // const inputCheckbox = this.el.nativeElement.querySelector(".clr-checkbox");
    // if (inputCheckbox) {
    //   inputCheckbox.disabled = this.clrDisabled;
    // }
  }
}
