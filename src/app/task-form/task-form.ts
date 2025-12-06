import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/task';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  @Input() task: Task | null = null;
  @Output() close = new EventEmitter<void>();

  title = '';
  description = '';
  status: 'not started' | 'in progress' | 'completed' = 'not started';
  dueDate = '';
  priority: 'low' | 'normal' | 'high' = 'normal';

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    if (this.task) {
      this.title = this.task.title;
      this.description = this.task.description || '';
      this.status = this.task.status;
      this.dueDate = this.task.dueDate;
      this.priority = this.task.priority;
    }
  }

  saveTask() {
    if (this.task) {
      this.taskService.updateTask({
        ...this.task,
        title: this.title,
        description: this.description,
        status: this.status,
        dueDate: this.dueDate,
        priority: this.priority,
      });
    } else {
      this.taskService.addTask({
        title: this.title,
        description: this.description,
        status: this.status,
        dueDate: this.dueDate,
        priority: this.priority,
      });
    }

    this.title = '';
    this.description = '';
    this.status = 'not started';
    this.dueDate = '';
    this.priority = 'normal';
    this.close.emit();
  }
}
