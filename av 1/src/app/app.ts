import { Component, signal } from '@angular/core';
import { TaskFormComponent } from './task-form/task-form';
import { TaskColumnComponent } from './task-column/task-column';
import { Task } from './task.model';

@Component({
  selector: 'app-root',
  imports: [TaskFormComponent, TaskColumnComponent],
  templateUrl: './app.html'
})
export class App {
  isFormOpen = signal(false);
  editingTask = signal<Task | null>(null);

  openForm() {
    this.editingTask.set(null);
    this.isFormOpen.set(true);
  }

  closeForm() {
    this.isFormOpen.set(false);
    this.editingTask.set(null);
  }

  editTask(task: Task) {
    this.editingTask.set(task);
    this.isFormOpen.set(true);
  }
}
