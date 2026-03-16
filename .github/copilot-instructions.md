# Copilot Instructions

## Project Context
- This is a Vite project using TypeScript
- Prefer ESM syntax and modern browser-compatible code
- Keep solutions simple, readable, and beginner-friendly

## Tech Stack
Frontend:
- Vite
- TypeScript
Backend:
- Node.js
- Express
- MongoDB 
- Mongoose

## Code Style
- Always write TypeScript with strict typing
- Avoid `any` unless explicitly requested
- Prefer `const` over `let`
- Use arrow functions
- Prefer small, pure functions where possible
- Prefer early returns instead of nested conditions
- Use clear variable/function names
- Add short comments only when logic is not obvious
- Do not introduce large dependencies without a reason
- Use async/await instead of promise chains

## Vite Conventions
- Keep source files in `src/`.
- Use module-based imports/exports.
- DOM logic should be separated into utility files
- Avoid inline HTML building when possible
- Do not use Node-only APIs in browser code.
- Keep `main.ts` focused on app startup/wiring.

## Backend Architecture
- Routes should be thin
- Business logic belongs in services
- Database logic belongs in models

## Error Handling
- Validate function inputs when relevant.
- Throw explicit `Error` messages for invalid values.
- Fail fast on invalid states.
- Always wrap async route handlers in try/catch
- Return proper HTTP status codes

## Output Preferences
- When generating code changes:
  - show complete file content if small, otherwise minimal patch
  - keep formatting consistent with existing code
  - include brief rationale in 1-3 bullets
