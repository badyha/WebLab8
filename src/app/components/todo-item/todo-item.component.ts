import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../services/todo.service';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="todo-item" [class.completed]="todo.completed">
      <input
        type="checkbox"
        [checked]="todo.completed"
        (change)="toggleTodo()"
        class="checkbox"
      >
      <span
        *ngIf="!isEditing"
        (dblclick)="startEdit()"
        class="todo-text"
        [class.completed-text]="todo.completed"
      >
        {{ todo.text }}
      </span>
      <input
        *ngIf="isEditing"
        [(ngModel)]="editText"
        (blur)="saveEdit()"
        (keyup.enter)="saveEdit()"
        (keyup.escape)="cancelEdit()"
        class="edit-input"
        autofocus
      >
      <button (click)="deleteTodo()" class="delete-btn">🗑️</button>
    </div>
  `,
  styles: [`
    .todo-item {
      display: flex;
      align-items: center;
      padding: 15px;
      background: #f9f9f9;
      border-left: 4px solid #667eea;
      border-radius: 6px;
      margin: 10px 0;
      gap: 12px;
      transition: all 0.3s;
    }

    .todo-item:hover {
      background: #f0f0f5;
      transform: translateX(5px);
    }

    .todo-item.completed {
      opacity: 0.6;
      background: #f5f5f5;
      border-left-color: #28a745;
    }

    .checkbox {
      width: 20px;
      height: 20px;
      cursor: pointer;
      accent-color: #667eea;
    }

    .todo-text {
      flex: 1;
      cursor: pointer;
      font-size: 1.05em;
      color: #333;
      user-select: none;
    }

    .todo-text:hover {
      text-decoration: underline;
    }

    .completed-text {
      text-decoration: line-through;
      color: #999;
    }

    .edit-input {
      flex: 1;
      padding: 8px;
      border: 2px solid #667eea;
      border-radius: 4px;
      font-size: 1.05em;
    }

    .delete-btn {
      background: none;
      border: none;
      font-size: 1.2em;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .delete-btn:hover {
      transform: scale(1.2);
    }
  `]
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() toggle = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<{ id: number; text: string }>();

  isEditing = false;
  editText = '';

  startEdit(): void {
    this.isEditing = true;
    this.editText = this.todo.text;
  }

  saveEdit(): void {
    if (this.editText.trim() && this.editText !== this.todo.text) {
      this.edit.emit({ id: this.todo.id, text: this.editText });
    }
    this.isEditing = false;
  }

  cancelEdit(): void {
    this.isEditing = false;
  }

  toggleTodo(): void {
    this.toggle.emit(this.todo.id);
  }

  deleteTodo(): void {
    this.delete.emit(this.todo.id);
  }
}
