import { Component, input, output, inject } from '@angular/core';
import { Task } from '../task.model';
import { TaskService } from '../task.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-card',
  imports: [CommonModule],
  templateUrl: './task-card.html'
})
export class TaskCardComponent {
  task = input.required<Task>();
  edit = output<void>();
  isDragging = false;
  
  private taskService = inject(TaskService);

  get proximityColor() {
    const today = new Date();
    const due = new Date(this.task().due);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff < 0) return 'bg-gray-500'; // passed
    if (diff <= 1) return 'bg-red-500';
    if (diff <= 3) return 'bg-orange-400';
    if (diff <= 7) return 'bg-yellow-300';
    return 'bg-green-400';
  }

  get levelLabel() {
    const level = this.task().level;
    return level === 'high' ? 'Alta' : level === 'medium' ? 'Média' : 'Baixa';
  }

  onDragStart(event: DragEvent) {
    event.dataTransfer?.setData('text/plain', this.task().id);
    this.isDragging = true;
  }

  onDragEnd() {
    this.isDragging = false;
  }

  onEdit() {
    this.edit.emit();
  }

  onDelete() {
    this.taskService.deleteTask(this.task().id);
  }
}
