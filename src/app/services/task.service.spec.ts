import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should add a task', () => {
    service.addTask({
      title: 'Test',
      description: 'Test Desc',
      status: 'not started',
      dueDate: '',
      priority: 'normal',
    });

    const tasks = service.getTasks();
    expect(tasks.length).toBe(2); // Including the initial task
    expect(tasks[1].title).toBe('Test');
  });

  it('should delete a task', () => {
    service.addTask({
      title: 'A',
      description: 'B',
      status: 'not started',
      dueDate: '',
      priority: 'normal',
    });
    const tasks = service.getTasks();
    const taskId = tasks[1].id;
    service.deleteTask(taskId);

    const updatedTasks = service.getTasks();
    expect(updatedTasks.length).toBe(1); // Only the initial task remains
  });
});
