import { Injectable } from '@angular/core';
import { Task } from '../models/task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Initial Task',
      description: 'Example task',
      status: 'not started',
      dueDate: '2025-12-28',
      priority: 'normal',
    },
    {
      id: 2,
      title: 'Design Landing Page',
      description: 'Create initial design mockups for landing page',
      status: 'in progress',
      dueDate: '2025-12-30',
      priority: 'high',
    },
    {
      id: 3,
      title: 'Setup Database',
      description: 'Install and configure PostgreSQL',
      status: 'not started',
      dueDate: '2025-12-29',
      priority: 'normal',
    },
    {
      id: 4,
      title: 'Write Unit Tests',
      description: 'Write tests for all service functions',
      status: 'in progress',
      dueDate: '2026-01-02',
      priority: 'low',
    },
    {
      id: 5,
      title: 'Deploy to Staging',
      description: 'Deploy current build to staging environment',
      status: 'completed',
      dueDate: '2025-12-27',
      priority: 'high',
    },
  ];

  getTasks() {
    return [...this.tasks];
  }

  addTask(task: Omit<Task, 'id'>) {
    const newTask = { ...task, id: Date.now() };
    this.tasks.push(newTask);
  }

  updateTask(updated: Task) {
    this.tasks = this.tasks.map((t) => (t.id === updated.id ? updated : t));
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }
}
