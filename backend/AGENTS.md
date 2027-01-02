# AGENTS.md — backend

Backend-specific directives. The root `AGENTS.md` (language, tone, planning, testing rules) still applies.

## Commands

Run from `backend/`. Bun is the package manager, Node >= 24 is the runtime.

| Task                              | Command                                                        |
| --------------------------------- | -------------------------------------------------------------- |
| Install (also installs git hooks) | `bun install`                                                  |
| Test                              | `bun run test` (not `bun test`, which runs Bun's own runner)   |
| Single file                       | `bun run test tests/users/domain/entities/user.entity.test.ts` |
| Single test by name               | `bun run test -t 'normalize'`                                  |
| Watch                             | `bun run test:watch`                                           |
| Typecheck                         | `bun run typecheck`                                            |
| Lint / fix                        | `bun run lint` / `bun run lint:fix`                            |
| Format check / fix                | `bun run format` / `bun run format:fix`                        |

`start` and `dev` point to `src/main.ts`, which does not exist yet.

Before reporting work as done, run `test`, `typecheck`, `lint` and `format`.

## Architecture

Clean Architecture, split by feature first and by layer second:

```
src/<module>/{domain,application,infrastructure}
src/shared/          cross-module code, same layering
tests/               mirrors src/
```

Dependencies point inward: `infrastructure` -> `application` -> `domain`.

- **domain**: entities and repository interfaces (ports).
- **application**: one use case per file, a class with `execute(input)`, receiving ports through its constructor.
- **infrastructure**: adapters that implement the ports (currently in-memory only).

Lint enforces these boundaries (`domain` cannot import `application`, `infrastructure` or `presentation`; `application` cannot import `infrastructure` or `presentation`) and forbids import cycles.

## Conventions

- Entities have a private constructor and a static `create()` that normalizes and validates, and are frozen. Never bypass `create()`.
- Throw the errors in `#shared/domain/errors/domain.errors.ts` (`ValidationError`, `ConflictError`), not bare `Error`.
- Uniqueness is checked in the use case and enforced again in the repository; the second check covers concurrent writes.
- Import through the `#<module>/*` subpath aliases, not relative paths.
- A new module needs its alias in `package.json` `imports`. `#payments/*` is already declared but has no code.

## TypeScript

Node runs the `.ts` sources directly by stripping types; there is no build step. Therefore:

- Import specifiers include the `.ts` extension.
- No syntax that emits code: `enum`, `namespace`, constructor parameter properties.
- Type-only imports use `import type`.

Vitest globals are enabled: do not import `describe`, `test` or `expect`.
