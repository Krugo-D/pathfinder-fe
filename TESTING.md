# Testing in Pathfinder Frontend

This document outlines the testing approach for the Pathfinder Frontend project, following Test-Driven Development (TDD) principles.

## Test Stack

- **Vitest**: Fast and simple test runner built for Vite
- **React Testing Library**: Testing utilities for React components
- **JSDOM**: DOM environment for running tests

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode during development
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Test Structure

The project follows a standard test structure:

```
src/
├── components/
│   ├── __tests__/      # Component tests
│   └── Component.tsx
├── pages/
│   ├── __tests__/      # Page component tests
│   └── Page.tsx
├── services/
│   ├── __tests__/      # Service tests
│   └── service.ts
└── tests/
    ├── setup.ts        # Global test setup
    └── test-utils.tsx  # Common test utilities
```

## Pre-commit Hooks

We use Husky and lint-staged to enforce code quality and testing before commits:

1. **Pre-commit hook**: Automatically runs tests related to changed files before allowing a commit
2. **Commit message validation**: Ensures commit messages follow the conventional commit format

This ensures that:
- Tests are always run before code is committed
- Only code that passes tests is committed
- Commit messages are consistent and descriptive

### Commit Message Format

We follow the [Conventional Commits](https://www.conventionalcommits.org/) standard:

```
<type>(<optional scope>): <description>

[optional body]

[optional footer(s)]
```

Types include: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`

Examples:
- `feat: add user authentication`
- `fix(api): handle network errors properly`
- `docs: update README with deployment instructions`

## Writing Tests

We follow a TDD approach:

1. Write tests first that describe the expected behavior
2. Implement the feature to make the tests pass
3. Refactor code while keeping tests passing

### Example Test (Service)

```typescript
// src/services/__tests__/api.service.test.ts
import { describe, it, expect, vi } from 'vitest';
import { apiService } from '../api.service';

vi.mock('axios');

describe('API Service', () => {
  it('should fetch data successfully', async () => {
    // Arrange
    const mockData = { /* ... */ };
    
    // Act
    const result = await apiService.getData();
    
    // Assert
    expect(result).toEqual(mockData);
  });
});
```

### Example Test (Component)

```typescript
// src/components/__tests__/Button.test.tsx
import { render, screen, fireEvent } from '../../tests/test-utils';
import Button from '../Button';

describe('Button', () => {
  it('renders correctly and handles clicks', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByText('Click me');
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## Current Test Status

Most core components and services have test coverage, but some areas still need improvement:

1. Some UI component tests need to be updated to match the current implementation
2. Mock data handling needs better isolation from real API calls
3. End-to-end tests will be added in a future update

## Continuous Integration

Tests are automatically run on each pull request and merge to the main branch via the Vercel CI pipeline. 