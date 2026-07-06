import { Component, effect, inject, input, output, resource } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BooksService } from '../../../services/books.service';
import { Author, Book, Category } from '../../../interfaces/book.interface';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-books-form',
  imports: [ReactiveFormsModule],
  templateUrl: './books-form.html',
})
export class BooksForm {

  private fb = inject(FormBuilder);
  private bookService = inject(BooksService);

  onSuccess = output<void>();

  bookToEdit = input<Book | null>(null);

  categoriasResource = resource<Category[], unknown>({
    loader: () => firstValueFrom(this.bookService.getAllCategories()),
  });

  bookForm = this.fb.group({
    id: [null as number | null], // Añadimos el ID oculto
    title: ['', [Validators.required, Validators.minLength(3)]],
    pages: [0, [Validators.required, Validators.min(1)]],
    category: this.fb.group({
      id: [null as number | null, Validators.required]
    }),
    authors: this.fb.array([
      this.fb.group({ name: ['', Validators.required] })
    ])
  });

  constructor() {
    // 2. Escucha reactivamente si el componente padre le pasa un libro para editar
    effect(() => {
      const libro = this.bookToEdit();
      if (libro) {
        // Rellenamos datos básicos y categoría
        this.bookForm.patchValue({
          id: libro.id,
          title: libro.title,
          pages: libro.pages,
          category: { id: libro.category?.id }
        });

        // Reemplazamos el FormArray de autores con los datos del libro
        this.setAuthors(libro.authors ?? []);
      } else {
        // Si es null, limpiamos todo para dejar el formulario listo para "Crear"
        this.resetForm();
      }
    });
  }

  private setAuthors(authors: Author[]) {
    const authorControls = authors.length
      ? authors.map(autor => this.fb.group({ name: [autor.name, Validators.required] }))
      : [this.fb.group({ name: ['', Validators.required] })];

    this.bookForm.setControl('authors', this.fb.array(authorControls));
  }

  get authors() {
    return this.bookForm.get('authors') as FormArray;
  }

  addAuthor() {
    this.authors.push(this.fb.group({ name: ['', Validators.required] }));
  }

  removeAuthor(index: number) {
    this.authors.removeAt(index);
  }

  // 3. Decidir dinámicamente si guarda (POST) o actualiza (PUT)
  async saveBook() {
    if (this.bookForm.invalid) return;

    try {
      const formValue = this.bookForm.value;

      if (formValue.id) {
        // SI TIENE ID -> Llama a tu endpoint de PUT (Actualizar)
        await this.bookService.updateBookPromise(formValue.id, formValue);
      } else {
        // NO TIENE ID -> Llama a tu endpoint de POST (Crear)
        await this.bookService.createBookPromise(formValue);
      }

      this.onSuccess.emit();
      this.closeModal();
    } catch (error) {
      console.error('Error al procesar el libro:', error);
    }
  }

  resetForm() {
    this.bookForm.reset({ id: null, pages: 0, category: { id: null } });
    this.setAuthors([]); // Deja al menos un renglón de autor vacío
  }

  closeModal() {
    (document.getElementById('add_book_modal') as any).close();
  }
}
