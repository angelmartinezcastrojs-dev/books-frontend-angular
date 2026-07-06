import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-books-layout',
  imports: [RouterOutlet],
  template: `
    <section class="px-4">
      <router-outlet />
    </section>
  `,
})
export class AdminBooksLayout { }
