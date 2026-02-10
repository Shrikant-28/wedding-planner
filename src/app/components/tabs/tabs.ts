import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  imports: [CommonModule],
  templateUrl: './tabs.html',
  styleUrl: './tabs.css'
})
export class TabsComponent {
  @Input() currentStatus = 'todo';
  @Output() statusChange = new EventEmitter<string>();

  tabs = [
    { status: 'todo', label: 'To Do' },
    { status: 'progress', label: 'In Progress' },
    { status: 'done', label: 'Done' }
  ];

  selectTab(status: string): void {
    this.currentStatus = status;
    this.statusChange.emit(status);
  }
}
