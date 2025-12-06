import { CommonModule } from '@angular/common';
import { Component, signal, ViewChild } from '@angular/core';
import { TaskList } from './task-list/task-list';
import { TaskForm } from './task-form/task-form';
import { ConfirmDelete } from './confirm-delete/confirm-delete';

@Component({
  selector: 'app-root',
  imports: [CommonModule, TaskList, TaskForm, ConfirmDelete],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo-list');
  showForm = false;
  showDelete = false;
  selectedTask: any = null;

  @ViewChild(TaskList) taskList!: TaskList;

  openAdd() {
    this.selectedTask = null;
    this.showForm = true;
    this.taskList.clearSearch();
  }

  openEdit(task: any) {
    this.selectedTask = task;
    this.showForm = true;
    this.showDelete = false;
  }

  openDelete(task: any) {
    this.selectedTask = task;
    this.showDelete = true;
    this.showForm = false;
  }

  closeForm() {
    this.showForm = false;
    this.taskList.update();
  }

  closeDelete() {
    this.showDelete = false;
    this.taskList.update();
  }
}
