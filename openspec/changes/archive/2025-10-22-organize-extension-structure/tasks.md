## 1. Project Structure
- [x] 1.1 Scaffold `test/fixtures/` (or similar) with shared RST input/output samples and update tests to consume them.
- [x] 1.2 Move formatting helpers into `src/lib/headers.ts` and `src/lib/bullets.ts`; keep `src/extension.ts` focused on command registration.
- [x] 1.3 Ensure build outputs and import paths update cleanly after the refactor.

## 2. Configuration Layer
- [x] 2.1 Create a lightweight configuration module that exposes default adornment characters and spacing behaviour.
- [x] 2.2 Wire the configuration through helpers and command handlers.
- [x] 2.3 Document configuration options in README and project spec.

## 3. Validation
- [x] 3.1 Update or add tests covering configurable behaviour and fixture usage.
- [x] 3.2 Run lint, compile, and integration tests to confirm the reorganised project passes CI.
- [x] 3.3 Capture new structure and configuration expectations in `openspec/project.md` if needed.
