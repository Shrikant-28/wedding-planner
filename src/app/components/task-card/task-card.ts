import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';
import { CATEGORY_EMOJIS, PRIORITY_INDICATORS } from '../../constants/app.constants';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-card',
  imports: [CommonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() edit = new EventEmitter<Task>();

  categoryEmojis = CATEGORY_EMOJIS;
  priorityIndicators = PRIORITY_INDICATORS;
  notesExpanded = false;

  constructor(private taskService: TaskService) {}

  getDueDateInfo(): { formatted: string; class: string } {
    return this.taskService.formatDueDate(this.task.dueDate);
  }

  onEdit(): void {
    this.edit.emit(this.task);
  }

  toggleNotes(): void {
    this.notesExpanded = !this.notesExpanded;
  }
}
