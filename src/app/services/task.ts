import { Injectable, signal } from '@angular/core';
import { Task, ProgressInfo } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly STORAGE_KEY = 'wedding_tasks';
  
  // Using signals for reactive state management
  tasks = signal<Task[]>([]);

  constructor() {
    this.loadFromLocalStorage();
  }

  // Load tasks from localStorage
  private loadFromLocalStorage(): void {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      const loadedTasks = JSON.parse(data);
      const migratedTasks = this.migrateExistingData(loadedTasks);
      this.tasks.set(migratedTasks);
    }
  }

  // Save tasks to localStorage
  private saveToLocalStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks()));
  }

  // Ensure backward compatibility with old task format
  private migrateExistingData(tasks: any[]): Task[] {
    return tasks.map((task, index) => ({
      ...task,
      id: task.id || (Date.now() + index),
      category: task.category || 'other',
      priority: task.priority || 'medium',
      notes: task.notes || '',
      dueDate: task.dueDate || ''
    }));
  }

  // Get all tasks
  getTasks(): Task[] {
    return this.tasks();
  }

  // Get task by ID
  getTaskById(id: number): Task | undefined {
    return this.tasks().find(t => t.id === id);
  }

  // Add new task
  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = {
      ...task,
      id: Date.now()
    };
    this.tasks.update(tasks => [...tasks, newTask]);
    this.saveToLocalStorage();
  }

  // Update existing task
  updateTask(updatedTask: Task): void {
    this.tasks.update(tasks => 
      tasks.map(task => task.id === updatedTask.id ? updatedTask : task)
    );
    this.saveToLocalStorage();
  }

  // Delete task
  deleteTask(id: number): void {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
    this.saveToLocalStorage();
  }

  // Filter tasks based on criteria
  filterTasks(
    status: string,
    searchQuery: string = '',
    categoryFilter: string = 'all'
  ): Task[] {
    return this.tasks().filter(task => {
      // Status filter
      if (task.status !== status) return false;
      
      // Category filter
      if (categoryFilter !== 'all' && task.category !== categoryFilter) return false;
      
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchableText = `${task.title} ${task.assign} ${task.notes}`.toLowerCase();
        if (!searchableText.includes(query)) return false;
      }
      
      return true;
    });
  }

  // Calculate progress
  calculateProgress(): ProgressInfo {
    const allTasks = this.tasks();
    const total = allTasks.length;
    const completed = allTasks.filter(t => t.status === 'done').length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    
    return { completed, total, percentage };
  }

  // Format due date and determine its class
  formatDueDate(dueDate: string): { formatted: string; class: string } {
    if (!dueDate) return { formatted: '', class: '' };
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    
    const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    const formatted = due.toLocaleDateString('en-US', options);
    
    let cssClass = '';
    if (diffDays < 0) {
      cssClass = 'overdue';
    } else if (diffDays <= 3) {
      cssClass = 'due-soon';
    }
    
    return { formatted, class: cssClass };
  }

  // Check if task is due soon
  isDueSoon(dueDate: string): boolean {
    if (!dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  }

  // Check if task is overdue
  isOverdue(dueDate: string): boolean {
    if (!dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  }
}
