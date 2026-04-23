import { Injectable, signal, computed } from '@angular/core';
import { Task, TaskStatus } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSignal = signal<Task[]>([
    { 
      id: '1', 
      title: 'Ler capítulo 3 de Algoritmos', 
      due: this.addDaysISO(2), 
      level: 'high', 
      desc: 'Priorizar exercícios 3.1-3.5', 
      status: 'todo' 
    },
    { 
      id: '2', 
      title: 'Resolver lista de TS', 
      due: this.addDaysISO(5), 
      level: 'medium', 
      desc: 'Atenção a generics', 
      status: 'doing' 
    },
    { 
      id: '3', 
      title: 'Revisão rápida: HTML/CSS', 
      due: this.addDaysISO(10), 
      level: 'low', 
      desc: '30 minutos', 
      status: 'done' 
    }
  ]);

  readonly tasks = this.tasksSignal.asReadonly();

  addTask(task: Omit<Task, 'id' | 'status'>) {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      status: 'todo'
    };
    this.tasksSignal.update(tasks => [...tasks, newTask]);
  }

  updateTask(id: string, updates: Partial<Task>) {
    this.tasksSignal.update(tasks => 
      tasks.map(t => t.id === id ? { ...t, ...updates } : t)
    );
  }

  deleteTask(id: string) {
    this.tasksSignal.update(tasks => tasks.filter(t => t.id !== id));
  }

  moveTaskTo(id: string, status: TaskStatus) {
    this.updateTask(id, { status });
  }

  private addDaysISO(n: number): string {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  }
}
