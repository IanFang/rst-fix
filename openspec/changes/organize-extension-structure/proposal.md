## Why
- Current tests inline their sample RST strings, making reuse and future additions harder.
- Command logic and reusable helpers all live in `src/extension.ts`, which will become harder to maintain as features grow.
- There is no configuration story for tailoring adornment characters or spacing behaviour to different generators.

## What Changes
- Introduce a dedicated fixtures directory for canonical before/after RST samples shared across tests and docs.
- Split reusable logic out of `src/extension.ts` into focused modules while keeping activation lightweight.
- Add a configuration layer so users (and tests) can adjust supported adornments and spacing rules without editing code.

## Impact
- Cleaner organisation for tests and documentation examples.
- Easier maintenance and onboarding thanks to clearer module boundaries.
- Future enhancements and customisation require fewer code edits, reducing regression risk.
