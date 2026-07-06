import { bootstrapApplication } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { firstValueFrom, Observable } from 'rxjs';
import { Book, Category } from '../interfaces/book.interface';

@Injectable({
  providedIn: 'root',
})
export class BooksService {

  private http = inject(HttpClient);

  getAllBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${environment.booksApiUrl}/api/books`);
  }

  createBookPromise(bookData: any): Promise<Book> {
    // Convertimos el Observable del POST a una Promesa limpia
    return firstValueFrom(this.http.post<Book>(`${environment.booksApiUrl}/api/books`, bookData));
  }

  updateBookPromise(id: number, bookData: any): Promise<Book> {
    return firstValueFrom(this.http.put<Book>(`${environment.booksApiUrl}/api/books/${id}`, bookData));
  }

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${environment.booksApiUrl}/api/category`);
  }



}
