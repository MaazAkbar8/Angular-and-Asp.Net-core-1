import { Component } from '@angular/core';
import { Todo } from './todo.model';
import { TodoService } from './todo.service';

@Component({
  selector: 'app-todo',
  standalone: false,
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {
  todos: Todo[] = [];
  model: Todo = { title: '', isDone: false };
  editingId: number | null = null;

  constructor(private todoService: TodoService) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.todoService.getAll().subscribe(res => this.todos = res);
  }

  addOrUpdate() {
    if (!this.model.title.trim()) return;

    if (this.editingId == null) {
      this.todoService.create(this.model).subscribe(() => {
        this.model = { title: '', isDone: false };
        this.load();
      });
    } else {
      this.todoService.update(this.editingId, this.model).subscribe(() => {
        this.editingId = null;
        this.model = { title: '', isDone: false };
        this.load();
      });
    }
  }

  edit(todo: Todo) {
    this.editingId = todo.id!;
    this.model = { title: todo.title, isDone: todo.isDone };
  }

  remove(id?: number) {
    if (!id) return;
    this.todoService.delete(id).subscribe(() => this.load());
  }

  cancelEdit() {
    this.editingId = null;
    this.model = { title: '', isDone: false };
  }

  // ✅ FIXED: Add this missing method
  onToggle(todo: Todo) {
    this.todoService.update(todo.id!, todo).subscribe(() => this.load());
  }
}
