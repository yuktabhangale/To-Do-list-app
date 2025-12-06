import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/task';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  tasks: Task[] = [];
  allTasks: Task[] = [];
  searchTerm = '';

  @Output() add = new EventEmitter<void>();
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();

  constructor(private taskService: TaskService) {
    this.update();
  }

  update() {
    this.allTasks = this.taskService.getTasks();
    this.filterTasks();
  }

  filterTasks() {
    if (!this.searchTerm.trim()) {
      this.tasks = this.allTasks;
    } else {
      this.tasks = this.allTasks.filter((task) =>
        task.title.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  clearSearch() {
    this.searchTerm = '';
    this.filterTasks();
  }
  getPriorityClass(priority: string): string {
    const classes: { [key: string]: string } = {
      high: 'slds-badge_error',
      medium: 'slds-badge_warning',
      low: 'slds-badge_success',
    };
    return classes[priority?.toLowerCase()] || '';
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'not started': 'slds-badge_neutral',
      'in progress': 'slds-badge_info',
      completed: 'slds-badge_success',
    };

    return classes[status?.trim().toLowerCase()] || 'slds-badge_neutral';
  }
}
