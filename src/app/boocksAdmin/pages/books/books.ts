import { Component, effect, inject, resource, signal } from '@angular/core';
import { BooksService } from '../../services/books.service';
import { firstValueFrom } from 'rxjs';
import { BooksForm } from './books-form/books-form';
import { Book } from '../../interfaces/book.interface';

@Component({
  selector: 'app-books',
  imports: [BooksForm],
  templateUrl: './books.html',
})
export default class Books {

  private booksService = inject(BooksService);

  // Controla qué libro se está editando. Si es null, es modo "Creación".
  selectedBook = signal<Book | null>(null);

  booksResource = resource({
    loader: () => firstValueFrom(this.booksService.getAllBooks()),
  });

  constructor() {
    // 2. Declaras el efecto dentro del constructor
    effect(() => {
      const librosActuales = this.booksResource.value();
      const cargando = this.booksResource.isLoading();
      const errorServidor = this.booksResource.error();

      console.log('--- [Estado del Recurso] ---');
      console.log('¿Está cargando?:', cargando);

      if (librosActuales) {
        console.log('¡Libros recibidos desde Spring Boot! 👇');
        console.table(librosActuales); // console.table los muestra como una tabla hermosa en la consola
      }

      if (errorServidor) {
        console.error('Error al conectar con la API:', errorServidor);
      }
    });
  }

  refreshBooks() {
    this.booksResource.reload(); // Re-ejecuta el loader y actualiza la UI
  }

  openModal() {
    (document.getElementById('add_book_modal') as any).showModal();
  }

  // Al dar clic en "Agregar Libro" limpio el estado
  openCreateModal() {
    this.selectedBook.set(null);
    (document.getElementById('add_book_modal') as any).showModal();
  }

  // Al dar clic en el botón de editar de una Card, inyecto el libro
  openEditModal(book: Book) {
    this.selectedBook.set(book);
    (document.getElementById('add_book_modal') as any).showModal();
  }
}
