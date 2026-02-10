import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-add-button',
  imports: [],
  templateUrl: './add-button.html',
  styleUrl: './add-button.css'
})
export class AddButtonComponent {
  @Output() addClick = new EventEmitter<void>();

  onClick(): void {
    this.addClick.emit();
  }
}
