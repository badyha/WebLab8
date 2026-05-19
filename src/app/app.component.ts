import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TodoService } from './services/todo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoListComponent],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>📝 Angular Todo List</h1>
        <p>Управління вашими завданнями</p>
      </header>
      <app-todo-list></app-todo-list>
    </div>
  `,
  styles: [`
    .app-container {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }

    .app-header {
      text-align: center;
      color: white;
      margin-bottom: 30px;
    }

    .app-header h1 {
      font-size: 2.5em;
      margin: 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }

    .app-header p {
      font-size: 1.1em;
      margin: 10px 0 0 0;
      opacity: 0.9;
    }
  `]
})
export class AppComponent {
  title = 'Angular Todo List';
}
