import { Component, inject, input, output, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskLevel } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html'
})
export class TaskFormComponent {
  taskToEdit = input<Task | null>(null);
  closeForm = output<void>();

  private taskService = inject(TaskService);

  title = signal('');
  due = signal('');
  level = signal<TaskLevel>('low');
  desc = signal('');

  constructor() {
    effect(() => {
      const t = this.taskToEdit();
      if (t) {
        this.title.set(t.title);
        this.due.set(t.due);
        this.level.set(t.level);
        this.desc.set(t.desc);
      } else {
        this.title.set('');
        this.due.set('');
        this.level.set('low');
        this.desc.set('');
      }
    });
  }

  onSubmit() {
    if (!this.title() || !this.due()) return;

    const t = this.taskToEdit();
    if (t) {
      this.taskService.updateTask(t.id, {
        title: this.title(),
        due: this.due(),
        level: this.level(),
        desc: this.desc()
      });
    } else {
      this.taskService.addTask({
        title: this.title(),
        due: this.due(),
        level: this.level(),
        desc: this.desc()
      });
    }

    this.closeForm.emit();
  }

  onClose() {
    this.closeForm.emit();
  }
}
