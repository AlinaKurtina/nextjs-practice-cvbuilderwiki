This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# CV Builder Wiki

The goal of the project is to create a modern CV Builder application where users can:

- create and edit CVs
- manage profile information
- customize resume sections
- preview generated CVs
- communicate with backend APIs using GraphQL

## Requirements

- Node.js 22.22.2+ (22.x), 24.15+ (24.x) or 26+
- npm

## Dependencies

### Core
- [Next.js](https://nextjs.org) 16.4: application framework
- [React](https://react.dev) and React DOM 19.3: UI
- [TypeScript](https://www.typescriptlang.org) 5.9: type checking

### Data
- [Apollo Client](https://www.apollographql.com/docs/react) 4.3: GraphQL client
- `@apollo/client-integration-nextjs` 0.14: Apollo support for Next.js
- [GraphQL](https://graphql.org) 17 and [RxJS](https://rxjs.dev) 7.8: required by Apollo Client

### UI and styling
- [Tailwind CSS](https://tailwindcss.com) 4.3 with `@tailwindcss/turbopack`
- [shadcn/ui](https://ui.shadcn.com) 4.23 and [Base UI](https://base-ui.com) 1.9: components
- `class-variance-authority` 0.7 and `cn` 0.5: class name handling
- [Lucide](https://lucide.dev) 1.82: icons
- `tw-animate-css` 1.4: animations
- `next-themes` 0.4: theme switching

### Forms and state
- [React Hook Form](https://react-hook-form.com) 7.93: forms
- [Zustand](https://zustand.docs.pmnd.rs) 5.1: state management
- `input-otp` 1.5: one-time code input
- [React DayPicker](https://daypicker.dev) 10: date picker

### Development and testing
- [Biome](https://biomejs.dev) 2.4: linting and formatting
- [Vitest](https://vitest.dev) 5.1 with `@vitest/coverage-v8`
- `@vitejs/plugin-react` 6.3 and `jsdom` 29: test environment
- `babel-plugin-react-compiler` 1.0: React Compiler
- Type definitions for Node.js, React and React DOM 

## Getting started
First of all, you need to have the project required backend already running on your local machine.

Run the development server:
```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Testing

To see all the app tests, run thid command in your code editor's terminal:
```bash
npm run test
```
