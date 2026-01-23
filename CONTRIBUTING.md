# Contributing Guidelines

Thank you for considering contributing to this template!

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Make your changes
5. Test thoroughly: `npm run dev`
6. Lint your code: `npm run lint`
7. Commit your changes with a descriptive message
8. Push to your fork and submit a pull request

## Code Style

- Use TypeScript for all new files
- Follow the existing code structure
- Use absolute imports with `@/` prefix
- Add comments for complex logic
- Keep components small and focused
- Use Tailwind CSS for styling

## Component Guidelines

1. **Use Server Components by default**
   - Only add `'use client'` when necessary
   - Client components need: hooks, event handlers, browser APIs

2. **Props and Types**
   - Always define prop interfaces
   - Use descriptive prop names
   - Provide default values when appropriate

3. **Styling**
   - Use Tailwind utility classes
   - Follow mobile-first approach
   - Use CSS variables for theming

## File Structure

```
components/
  ui/          - Reusable UI components (buttons, inputs, etc.)
  layout/      - Layout components (header, footer, sidebar)
  
lib/           - Utility functions and helpers
hooks/         - Custom React hooks
types/         - TypeScript type definitions
```

## Commit Messages

Use conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Example: `feat: add dark mode toggle component`

## Pull Request Process

1. Update README.md if you're adding new features
2. Ensure all lint checks pass
3. Provide a clear description of changes
4. Link any related issues
5. Wait for review and address feedback

## Questions?

Feel free to open an issue for any questions or discussions!
