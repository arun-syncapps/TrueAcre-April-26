# Testing Guide

## Overview

The project uses [Jest](https://jestjs.io/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for unit and component tests.

---

## Running Tests

```bash
# Run all tests once
npm test

# Run in watch mode (re-runs on file changes)
npm run test:watch

# Run with coverage report
npm run test:coverage
```

---

## Writing Tests

### Where to put test files

Place test files alongside the code they test or in a `__tests__` subdirectory:

```
components/
  PropertyCard.tsx
  PropertyCard.test.tsx   ← component test
lib/
  security.ts
  security.test.ts        ← unit test
app/
  __tests__/
    page.test.tsx         ← page-level test
```

### Component test example

```tsx
import { render, screen } from "@testing-library/react";
import PropertyCard from "@/components/PropertyCard";

describe("PropertyCard", () => {
  it("renders the property title", () => {
    render(<PropertyCard title="Test Plot" price={500000} acreage={2} />);
    expect(screen.getByText("Test Plot")).toBeInTheDocument();
  });
});
```

### Utility test example

```ts
import { sanitizeString, isValidEmail } from "@/lib/security";

describe("sanitizeString", () => {
  it("strips HTML tags", () => {
    expect(sanitizeString("<script>alert(1)</script>Hello")).toBe("Hello");
  });
});

describe("isValidEmail", () => {
  it("accepts valid emails", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
  });

  it("rejects invalid emails", () => {
    expect(isValidEmail("not-an-email")).toBe(false);
  });
});
```

---

## CI/CD

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs tests automatically on every push and pull request. A build will not proceed if tests fail.

---

## Coverage

Run `npm run test:coverage` to generate a coverage report in the `coverage/` directory.  
Current thresholds (configured in `jest.config.js`):

| Metric | Threshold |
|---|---|
| Branches | 50% |
| Functions | 50% |
| Lines | 50% |
| Statements | 50% |
