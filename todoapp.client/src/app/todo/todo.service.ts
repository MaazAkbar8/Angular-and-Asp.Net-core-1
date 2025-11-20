import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Todo } from './todo.model';


@Injectable({ providedIn: 'root' })
export class TodoService {
  private baseUrl ='https://localhost:7170/api/Todos'; // match your ASP.NET Core port


  constructor(private http: HttpClient) { }


  getAll(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.baseUrl);
  }


  create(todo: Todo) {
    return this.http.post<Todo>(this.baseUrl, todo);
  }


  update(id: number, todo: Todo) {
    return this.http.put(`${this.baseUrl}/${id}`, todo);
  }


  delete(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
