# Angular - Todo List

Повнофункціональний Angular додаток для управління списком завдань.

## Запуск

```powershell
npm install
ng serve
# або
npm start
```

Додаток буде доступний на `http://localhost:4200`

## Функціональність

- ✅ Додавання нових завдань
- ✅ Позначення завдань як завершених
- ✅ Редагування завдань (двійний клік)
- ✅ Видалення завдань
- ✅ Фільтрування (Усі, Активні, Завершені)
- ✅ Статистика завдань
- ✅ Видалення всіх завершених завдань

## Архітектура

### Компоненти

1. **AppComponent** — головний компонент
2. **TodoListComponent** — контейнер списку завдань
3. **TodoItemComponent** — окремий елемент завдання

### Сервіси

- **TodoService** — управління станом завдань через RxJS BehaviorSubject

## Технологія

- Angular 17
- TypeScript
- RxJS
- Standalone Components (новий підхід)

## Структура проекту

```
angular-todo/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── todo-list/
│   │   │   │   └── todo-list.component.ts
│   │   │   └── todo-item/
│   │   │       └── todo-item.component.ts
│   │   ├── services/
│   │   │   └── todo.service.ts
│   │   └── app.component.ts
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── angular.json
├── tsconfig.json
├── tsconfig.app.json
├── package.json
└── .gitignore
```

## Комбіновані операції

- Фільтрування
- Редагування
- Видалення
- Статистика в реальному часі
