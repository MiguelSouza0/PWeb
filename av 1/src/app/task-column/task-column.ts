import { Component, input, computed, inject, output } from '@angular/core';
import { TaskCardComponent } from '../task-card/task-card';
import { TaskService } from '../task.service';
import { TaskStatus, Task } from '../task.model';

@Component({
  selector: 'app-task-column',
  imports: [TaskCardComponent],
  templateUrl: './task-column.html'
})
export class TaskColumnComponent {
  status = input.required<TaskStatus>();
  editTask = output<Task>();
  
  private taskService = inject(TaskService);
  
  tasks = computed(() => {
    const allTasks = this.taskService.tasks();
    return allTasks.filter(t => t.status === this.status());
  });

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    const id = event.dataTransfer?.getData('text/plain');
    if (id) {
      this.taskService.moveTaskTo(id, this.status());
    }
  }

  onEdit(task: Task) {
    this.editTask.emit(task);
  }
}
