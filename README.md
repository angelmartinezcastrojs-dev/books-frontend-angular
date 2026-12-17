# Books Frontend — Angular

Angular admin interface for managing a book catalog, designed to consume the [Books Spring Boot backend](https://github.com/angelmartinezcastrojs-dev/books-backend-springboot). It provides a lazy-loaded admin area with a book list, a reactive create/edit form, and a categories section under development.

## Features

- Lazy-loaded admin feature (`loadChildren`) with its own layout and child routes.
- Book list loaded from the API, rendered with cover image, title, author, ISBN, category, and availability.
- Client-side search by title or author, driven by a signal and `computed` filtering.
- Reactive form to create and edit books, with required-field validation and inline error messages.
- Typed API models plus a mapper between API payloads (`BookRest`) and the UI model (`Book`).
- Loading and error states for the book list.
- Tailwind CSS 4 and daisyUI styling.

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Angular 21.2 (standalone components) |
| Language | TypeScript 5.9 |
| Reactivity | Angular Signals (`signal`, `computed`), RxJS 7.8 |
| Forms | Angular Reactive Forms |
| Styling | Tailwind CSS 4.2, daisyUI 5.5 |
| Testing | Vitest 4 (via Angular CLI) |

## Architecture

```text
src/app/
├── app.routes.ts                     # Root routes; lazy-loads the admin feature
└── features/boocksAdmin/
    ├── admin-books.routes.ts         # Admin child routes
    ├── layout/                       # Admin shell layout
    ├── pages/
    │   ├── books/                    # Book list and search
    │   │   └── books-form/           # Create/edit book form
    │   └── categories/               # Categories page (placeholder)
    ├── services/books.service.ts     # HTTP access to the books API
    ├── interfaces/book.interface.ts  # Book, BookRest, and request types
    └── mapper/book.mapper.ts         # API-to-UI mapping
```

## Routes

| Route | Screen |
| --- | --- |
| `/` | Redirects to `/admin/books` |
| `/admin/books` | Book list with search |
| `/admin/books/new` | Create-book form |
| `/admin/books/:id/edit` | Edit-book form (loads the book by ID) |
| `/admin/categories` | Categories (placeholder page) |

## Getting Started

### Prerequisites

- Node.js and npm compatible with Angular 21
- The Books backend (or another API exposing the endpoints below) running locally

### Install and Run

```bash
npm install
npm start
```

`npm start` runs `ng serve`; open `http://localhost:4200/`. The dev server reloads on file changes.

### API Configuration

There is no Angular `environment` file in this project yet. The API base URL is defined in `src/app/features/boocksAdmin/services/books.service.ts` and currently points to `http://localhost:8080/api/v1/books`. Update that constant if your backend runs elsewhere. No API keys are required by the frontend code.

## API Integration

`BooksService` uses `HttpClient` and RxJS `map` with the book mapper:

| Method | Endpoint | Used for |
| --- | --- | --- |
| `GET` | `/api/v1/books` | List books |
| `GET` | `/api/v1/books/{id}` | Load a book for editing |
| `POST` | `/api/v1/books` | Create a book |
| `PUT` | `/api/v1/books/{id}` | Update a book |
| `DELETE` | `/api/v1/books/{id}` | Defined in the service; no delete action in the UI yet |

Book payloads include `title`, `author`, `isbn`, `description`, `categoryId`, `coverUrl`, and `available`; list responses also expose `categoryName`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server (`ng serve`) |
| `npm run build` | Production build (`ng build`) |
| `npm run watch` | Development build in watch mode |
| `npm test` | Run unit tests (`ng test`, Vitest) |

## Testing

```bash
npm test
```

The only existing spec is the generated root-component test (`src/app/app.spec.ts`), which verifies that the app component is created. Feature pages, the form, and the service do not have dedicated tests yet, and no coverage is measured.

## Project Status

The admin UI for listing, searching, creating, and editing books is implemented against the endpoints above. Known gaps at the time of writing:

- The companion backend does not yet expose the `/api/v1/books` endpoints, so the list cannot load real data until that API surface is added.
- `app.config.ts` does not yet register `provideHttpClient()`, which `BooksService` requires.
- The categories page is a placeholder, and there is no authentication UI or route guard.

## Related Project

- Backend: [books-backend-springboot](https://github.com/angelmartinezcastrojs-dev/books-backend-springboot)

## Author

**Angel Josué Martínez Castro**

- GitHub: [angelmartinezcastrojs-dev](https://github.com/angelmartinezcastrojs-dev)
- LinkedIn: [Angel Josué Martínez Castro](https://www.linkedin.com/in/angel-josu%C3%A9-mart%C3%ADnez-castro-3804121a9/)
