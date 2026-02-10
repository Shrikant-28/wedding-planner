import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';
import { CATEGORIES } from '../../constants/app.constants';

@Component({
  selector: 'app-task-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-modal.html',
  styleUrl: './task-modal.css'
})
export class TaskModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() editTask: Task | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Partial<Task>>();

  categories = CATEGORIES;
  
  formData: Partial<Task> = {
    title: '',
    assign: '',
    dueDate: '',
    category: 'venue',
    priority: 'medium',
    status: 'todo',
    notes: ''
  };

  title = 'Add Wedding Task';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editTask'] && this.editTask) {
      this.title = 'Edit Wedding Task';
      this.formData = { ...this.editTask };
    } else if (changes['isOpen'] && this.isOpen && !this.editTask) {
      this.title = 'Add Wedding Task';
      this.resetForm();
    }
  }

  resetForm(): void {
    this.formData = {
      title: '',
      assign: '',
      dueDate: '',
      category: 'venue',
      priority: 'medium',
      status: 'todo',
      notes: ''
    };
  }

  onSave(): void {
    if (!this.formData.title?.trim()) return;
    
    if (this.editTask) {
      this.save.emit({ ...this.editTask, ...this.formData });
    } else {
      this.save.emit(this.formData);
    }
    
    this.resetForm();
  }

  onClose(event?: MouseEvent): void {
    if (!event || (event.target as HTMLElement).classList.contains('modal')) {
      this.close.emit();
      this.resetForm();
    }
  }
}
