# Blogora — React + Vite Blog Starter
(React all challenges)
A minimal blog application scaffolded with Vite and React. This README explains how to install, run, and explore the project structure and basic flow.

**Requirements**
- Node 16+ (LTS recommended)
- npm, yarn, or pnpm

**Install**

```bash
npm install
# or
yarn
# or
pnpm install
```

**Run (development)**

```bash
npm run dev
# opens Vite dev server with HMR at http://localhost:5173 (default)
```

**Build & Preview**

```bash
npm run build
npm run preview
```

**Lint**

```bash
npm run lint
```

**Test**

```bash
# Run all tests with Vitest
npm run test

# Run tests with UI
npm run test:ui
```

**Project Structure (important files)**

- `index.html` — Vite HTML entry
- `src/main.jsx` — React entrypoint and router mounting
- `src/App.jsx` — top-level routes and app layout
- `src/api/storage.js` — centralized localStorage logic for posts and comments
- `src/hooks/` — custom hooks for data fetching and state management
  - `usePosts.js` — manage posts (fetch, add, update, delete)
  - `usePost.js` — fetch single post by ID
  - `useComments.js` — manage comments per post
- `src/utils/validation.js` — Yup validation schemas for posts and comments
- `src/components/` — reusable UI components
  - `BlogPostList/`, `BlogPostItem/` — posts listing
  - `BlogPostDetail/` — post details and comments
  - `BlogPostForm/` — create / edit post form with validation
  - `CommentList/`, `CommentForm/` — comments UI with validation
  - `NavBar/`, `Layout/`, `SearchBar/`, `DeleteButton/`, `ConfirmationDialog/`
- `src/pages/` — page-level components
  - `PostPage.jsx` — view a single post (uses `BlogPostDetail`)
  - `CreatePostPage.jsx` — form for new posts
  - `EditPostPage.jsx` — edit existing posts
  - `AboutPage.jsx`
- `src/__tests__/` — unit tests for API and validation

**High-level Flow**

- **Routing**: `App.jsx` provides client routes (home/posts, post detail, create, edit, about).
- **Data Layer**: `src/api/storage.js` abstracts localStorage operations.
- **Custom Hooks**: `usePosts`, `usePost`, `useComments` handle data fetching and updates.
- **Pages**: `CreatePostPage`, `EditPostPage` use `BlogPostForm`.
- **Components**: `BlogPostForm`, `CommentForm` use Yup validation (`src/utils/validation.js`).
- **UI**: `NavBar` + `Layout` wrap pages; `SearchBar` filters posts client-side.

**Architecture Improvements (Refactored)**

1. **API Layer** (`src/api/storage.js`)
   - Centralized localStorage logic
   - Consistent CRUD operations for posts and comments
   - Easier to swap localStorage for a real API later

2. **Custom Hooks** (`src/hooks/`)
   - `usePosts()` — fetch all posts, add, update, delete with loading/error states
   - `usePost(id)` — fetch single post by ID
   - `useComments(postId)` — manage comments per post
   - Reusable across components, simplifies state management

3. **Form Validation** (`src/utils/validation.js`)
   - Yup schemas for type-safe validation
   - `validatePost()` and `validateComment()` helpers
   - Consistent error messages and validation rules

4. **Component Cleanup**
   - `BlogPostForm` — uses Yup validation, includes summary field, loading state
   - `CommentForm` — uses Yup validation, better error display
   - Removed inline validation logic; delegated to schemas

5. **Testing** (`src/__tests__/`)
   - Vitest test suite for validation schemas and storage API
   - `npm run test` to run tests
   - `npm run test:ui` for interactive test UI

**Dependencies Added**

```json
{
  "dependencies": {
    "yup": "^1.3.3"
  },
  "devDependencies": {
    "vitest": "^1.0.0",
    "@vitest/ui": "^1.0.0"
  }
}
```

**Helpful commands & notes**

- Development server: `npm run dev`
- Linter: `npm run lint`
- Unit tests: `npm run test`
- Tests with UI: `npm run test:ui`
- If ports conflict, set `PORT` environment variable before `npm run dev`

**Next Steps / Suggested Enhancements**

- **Backend API**: Replace `src/api/storage.js` with real API calls (`fetch` / `axios`)
- **State Management**: Use Context API or Redux for global state if app grows
- **Component Tests**: Add React Testing Library tests for UI components
- **E2E Tests**: Add Playwright or Cypress tests for critical user flows
- **TypeScript**: Migrate to TypeScript for better type safety
- **Styling**: Consider Tailwind CSS or styled-components for scalable CSS
- **PWA**: Add service workers and offline support
- **CI/CD**: Set up GitHub Actions for automated testing and deployment

**Notes**

This starter app uses localStorage for data persistence. For production use, connect to a real backend API. The architecture is designed to make this transition easy: just update `src/api/storage.js` to use HTTP calls instead of localStorage, and the rest of the app remains unchanged.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

-- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
