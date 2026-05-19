import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos = new BehaviorSubject<Todo[]>([
    { id: 1, text: 'Опанувати Angular', completed: false },
    { id: 2, text: 'Створити Todo додаток', completed: false },
    { id: 3, text: 'Розгорнути на GitHub', completed: false }
  ]);

  todos$ = this.todos.asObservable();
  private nextId = 4;

  addTodo(text: string): void {
    const newTodo: Todo = {
      id: this.nextId++,
      text,
      completed: false
    };
    const currentTodos = this.todos.value;
    this.todos.next([...currentTodos, newTodo]);
  }

  toggleTodo(id: number): void {
    const updatedTodos = this.todos.value.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.todos.next(updatedTodos);
  }

  deleteTodo(id: number): void {
    const filteredTodos = this.todos.value.filter(todo => todo.id !== id);
    this.todos.next(filteredTodos);
  }

  editTodo(id: number, newText: string): void {
    const updatedTodos = this.todos.value.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    );
    this.todos.next(updatedTodos);
  }

  clearCompleted(): void {
    const activeTodos = this.todos.value.filter(todo => !todo.completed);
    this.todos.next(activeTodos);
  }
}
