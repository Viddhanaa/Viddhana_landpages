# Contributing to VIDDHANA

Thank you for your interest in contributing to VIDDHANA! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/viddhana/viddhana-platform/issues)
2. If not, create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, Node version)

### Suggesting Features

1. Check existing issues for similar suggestions
2. Create a new issue with the `enhancement` label
3. Describe the feature and its use case
4. Explain why it would benefit the project

### Pull Requests

#### Setup

```bash
# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/viddhana-platform.git
cd viddhana-platform

# Add upstream remote
git remote add upstream https://github.com/viddhana/viddhana-platform.git

# Install dependencies
npm install
```

#### Development Workflow

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Make your changes
# ...

# Run linting
npm run lint

# Run build to check for errors
npm run build

# Commit your changes
git commit -m "feat: add your feature description"

# Push to your fork
git push origin feature/your-feature-name
```

#### Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(dashboard): add portfolio allocation chart
fix(staking): correct APY calculation
docs(readme): update installation instructions
refactor(components): extract Button component
```

#### Pull Request Guidelines

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Keep PRs focused and small
5. Link related issues in the PR description

### Code Style

#### TypeScript

- Use TypeScript strict mode
- Define explicit types for function parameters and return values
- Use interfaces for object shapes
- Avoid `any` type

```typescript
// Good
interface UserProps {
  name: string;
  balance: number;
}

function formatUser(user: UserProps): string {
  return `${user.name}: $${user.balance}`;
}

// Avoid
function formatUser(user: any) {
  return `${user.name}: $${user.balance}`;
}
```

#### React Components

- Use functional components with hooks
- Use `"use client"` directive for client components
- Colocate related files (component, styles, tests)

```typescript
"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Button({
  variant = "primary",
  children,
  onClick,
  className,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-lg font-medium transition-colors",
        variant === "primary" && "bg-primary-green text-white",
        variant === "secondary" && "bg-surface text-foreground",
        className
      )}
    >
      {children}
    </button>
  );
}
```

#### Tailwind CSS

- Use design system tokens (colors, spacing)
- Prefer utility classes over custom CSS
- Use `cn()` utility for conditional classes

```typescript
// Good
<div className="p-4 bg-surface rounded-xl border border-border">

// Avoid inline styles
<div style={{ padding: '16px', background: '#1a1a1a' }}>
```

#### File Naming

- Components: `PascalCase.tsx` (e.g., `PortfolioCard.tsx`)
- Utilities: `camelCase.ts` (e.g., `formatCurrency.ts`)
- Hooks: `useCamelCase.ts` (e.g., `usePortfolio.ts`)
- Types: `camelCase.types.ts` or inline

### Project Structure

```
src/
├── app/              # Pages and routes
├── components/       # React components
│   ├── ui/          # Primitive UI components
│   └── [feature]/   # Feature-specific components
├── lib/
│   ├── hooks/       # Custom hooks
│   ├── services/    # API services
│   ├── store/       # Zustand stores
│   └── utils/       # Utility functions
└── providers/       # Context providers
```

### Testing

```bash
# Run tests (when available)
npm run test

# Run tests in watch mode
npm run test:watch
```

### Documentation

- Update README.md for significant changes
- Add JSDoc comments for complex functions
- Update API documentation for endpoint changes

```typescript
/**
 * Calculates the annual percentage yield for staking
 * @param amount - The staked amount in BTCD
 * @param tier - The staking tier (bronze, silver, gold, diamond)
 * @returns The calculated APY as a percentage
 */
function calculateAPY(amount: number, tier: StakingTier): number {
  // ...
}
```

## Getting Help

- Join our [Discord](https://discord.gg/viddhana) for discussions
- Check [existing issues](https://github.com/viddhana/viddhana-platform/issues) for solutions
- Ask questions in the `#dev-help` channel

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Community highlights

Thank you for contributing to VIDDHANA!
