import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoItemComponent } from '../todo-item/todo-item.component';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoItemComponent],
  template: `
    <div class="todo-container">
      <!-- Додавання завдання -->
      <div class="input-section">
        <input
          [(ngModel)]="newTodoText"
          (keyup.enter)="addTodo()"
          type="text"
          placeholder="Додайте нове завдання..."
          class="todo-input"
        >
        <button (click)="addTodo()" class="add-btn">Додати</button>
      </div>

      <!-- Фільтри -->
      <div class="filters">
        <button
          *ngFor="let filter of filters"
          (click)="currentFilter = filter"
          [class.active]="currentFilter === filter"
          class="filter-btn"
        >
          {{ filterLabels[filter] }}
        </button>
      </div>

      <!-- Статистика -->
      <div class="stats">
        <span>Всього: {{ todos.length }}</span>
        <span>Завершено: {{ completedCount }}</span>
        <span>Активних: {{ activeCount }}</span>
      </div>

      <!-- Список завдань -->
      <div class="todo-list">
        <div *ngIf="filteredTodos.length === 0" class="empty-message">
          {{ emptyMessage }}
        </div>
        <app-todo-item
          *ngFor="let todo of filteredTodos"
          [todo]="todo"
          (toggle)="toggleTodo($event)"
          (delete)="deleteTodo($event)"
          (edit)="editTodo($event.id, $event.text)"
        ></app-todo-item>
      </div>

      <!-- Кнопка очищення завершених -->
      <div class="actions" *ngIf="completedCount > 0">
        <button (click)="clearCompleted()" class="clear-btn">
          Видалити завершені
        </button>
      </div>
    </div>
  `,
  styles: [`
    .todo-container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      padding: 30px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    }

    .input-section {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .todo-input {
      flex: 1;
      padding: 12px;
      border: 2px solid #ddd;
      border-radius: 6px;
      font-size: 1em;
      transition: border-color 0.3s;
    }

    .todo-input:focus {
      outline: none;
      border-color: #667eea;
    }

    .add-btn {
      padding: 12px 25px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
      transition: background 0.3s;
    }

    .add-btn:hover {
      background: #764ba2;
    }

    .filters {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      justify-content: center;
    }

    .filter-btn {
      padding: 8px 15px;
      border: 2px solid #ddd;
      background: white;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s;
      font-weight: 500;
    }

    .filter-btn:hover {
      border-color: #667eea;
    }

    .filter-btn.active {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .stats {
      display: flex;
      justify-content: space-around;
      background: #f0f0f5;
      padding: 15px;
      border-radius: 6px;
      margin-bottom: 20px;
      font-weight: bold;
      color: #667eea;
    }

    .todo-list {
      margin-bottom: 20px;
      min-height: 50px;
    }

    .empty-message {
      text-align: center;
      color: #999;
      padding: 40px 20px;
      font-size: 1.1em;
    }

    .actions {
      text-align: center;
    }

    .clear-btn {
      padding: 10px 20px;
      background: #ff6b6b;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
      transition: background 0.3s;
    }

    .clear-btn:hover {
      background: #ff5252;
    }
  `]
})
export class TodoListComponent {
  newTodoText = '';
  todos: Todo[] = [];
  currentFilter: 'all' | 'active' | 'completed' = 'all';
  filters: ('all' | 'active' | 'completed')[] = ['all', 'active', 'completed'];
  filterLabels: { [key: string]: string } = {
    all: 'Усі',
    active: 'Активні',
    completed: 'Завершені'
  };

  constructor(private todoService: TodoService) {
    this.todoService.todos$.subscribe(todos => {
      this.todos = todos;
    });
  }

  get filteredTodos(): Todo[] {
    switch (this.currentFilter) {
      case 'active':
        return this.todos.filter(t => !t.completed);
      case 'completed':
        return this.todos.filter(t => t.completed);
      default:
        return this.todos;
    }
  }

  get completedCount(): number {
    return this.todos.filter(t => t.completed).length;
  }

  get activeCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  get emptyMessage(): string {
    switch (this.currentFilter) {
      case 'active':
        return 'Немає активних завдань 🎉';
      case 'completed':
        return 'Немає завершених завдань';
      default:
        return 'Немає завдань';
    }
  }

  addTodo(): void {
    if (this.newTodoText.trim()) {
      this.todoService.addTodo(this.newTodoText.trim());
      this.newTodoText = '';
    }
  }

  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  editTodo(id: number, newText: string): void {
    if (newText.trim()) {
      this.todoService.editTodo(id, newText.trim());
    }
  }

  clearCompleted(): void {
    this.todoService.clearCompleted();
  }
}
