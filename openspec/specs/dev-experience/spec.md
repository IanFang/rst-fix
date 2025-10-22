# dev-experience Specification

## Purpose
TBD - created by archiving change organize-extension-structure. Update Purpose after archive.
## Requirements
### Requirement: Shared RST Fixtures
Project tests MUST source canonical reStructuredText samples from a shared fixtures directory to keep scenarios consistent.

#### Scenario: Tests load fixture content
- **WHEN** a test needs before/after RST samples
- **THEN** it reads them from the shared fixtures location instead of embedding strings inline

### Requirement: Modular Command Helpers
Formatting logic MUST live in dedicated helper modules so `src/extension.ts` remains focused on activation wiring.

#### Scenario: Extension activation imports helpers
- **WHEN** the extension registers commands
- **THEN** it imports formatting functions from helper modules under `src/lib/` (or equivalent) rather than defining them inline

### Requirement: Configurable Formatting Rules
The extension MUST expose a lightweight configuration layer so adornment characters and spacing behaviour can be customised without modifying source files.

#### Scenario: Helpers respect configuration defaults
- **WHEN** helper logic needs to know allowed adornment characters or spacing rules
- **THEN** it reads those values from the configuration layer, allowing overrides for different generators

