# Utils Directory

Utility functions and constants for the application.

## Structure

```
utils/
├── constants.ts      # App constants and configuration
├── helpers.ts        # Utility functions
├── validators.ts     # Form validation functions
├── api.ts           # API client setup
├── classNames.ts    # Class name utilities
└── types.ts         # TypeScript type definitions
```

## Example Utilities

### Class Name Utility

```typescript
export const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};

// Usage
const buttonClass = cn(
  'btn',
  variant === 'primary' && 'btn-primary',
  isDisabled && 'opacity-50'
);
```

### Constants

```typescript
export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;
```

### API Client

```typescript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## Best Practices

- Keep functions pure when possible
- Use clear, descriptive names
- Add TypeScript types for parameters and returns
- Export only what's needed
- Group related utilities together
- Add JSDoc comments for complex functions
