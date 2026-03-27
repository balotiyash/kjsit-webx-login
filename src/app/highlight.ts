import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class Highlight {
  private readonly el = inject(ElementRef<HTMLElement>);

  onMouseEnter(): void {
    this.el.nativeElement.style.backgroundColor = 'lightblue';
  }

  onMouseLeave(): void {
    this.el.nativeElement.style.backgroundColor = 'white';
  }
}