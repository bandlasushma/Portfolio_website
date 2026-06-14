# Hooks Directory

Custom React hooks for reusable logic.

## Available Hooks

### useScrollPosition
Track scroll position of the page.

```typescript
const scrollY = useScrollPosition();
```

### useMediaQuery
Responsive design hook for matching media queries.

```typescript
const isMobile = useMediaQuery('(max-width: 640px)');
```

## Structure

```
hooks/
├── useScrollPosition.ts
├── useMediaQuery.ts
├── useDebounce.ts
└── index.ts
```

## Creating a Custom Hook

```typescript
import { useEffect, useState } from 'react';

export const useCustomHook = () => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Hook logic
  }, []);

  return state;
};
```

## Hook Best Practices

- Prefix with `use` (React convention)
- Keep logic reusable and independent
- Document parameters and return values
- Handle cleanup in useEffect
- Use TypeScript for type safety
- Test hooks with `renderHook` from testing library
