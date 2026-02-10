import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header';
import { FiltersComponent } from './components/filters/filters';
import { TabsComponent } from './components/tabs/tabs';
import { TaskListComponent } from './components/task-list/task-list';
import { TaskModalComponent } from './components/task-modal/task-modal';
import { AddButtonComponent } from './components/add-button/add-button';
import { TaskService } from './services/task';
import { Task } from './models/task.model';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    HeaderComponent,
    FiltersComponent,
    TabsComponent,
    TaskListComponent,
    TaskModalComponent,
    AddButtonComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  currentStatus = 'todo';
  searchQuery = '';
  categoryFilter = 'all';
  isModalOpen = false;
  editingTask: Task | null = null;

  constructor(public taskService: TaskService) {}

  // Computed signal for filtered tasks
  filteredTasks = computed(() => {
    return this.taskService.filterTasks(
      this.currentStatus,
      this.searchQuery,
      this.categoryFilter
    );
  });

  // Computed signal for progress
  progress = computed(() => this.taskService.calculateProgress());

  onStatusChange(status: string): void {
    this.currentStatus = status;
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
  }

  onCategoryChange(category: string): void {
    this.categoryFilter = category;
  }

  openAddModal(): void {
    this.editingTask = null;
    this.isModalOpen = true;
  }

  openEditModal(task: Task): void {
    this.editingTask = task;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.editingTask = null;
  }

  saveTask(taskData: Partial<Task>): void {
    if (this.editingTask) {
      // Edit existing task
      this.taskService.updateTask(taskData as Task);
    } else {
      // Add new task
      this.taskService.addTask(taskData as Omit<Task, 'id'>);
    }
    this.closeModal();
  }
}
