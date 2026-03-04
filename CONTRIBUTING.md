# Contributing to AfriLink OSS

Thank you for helping build Africa's payment infrastructure.

## Development Setup
1. Fork and clone the repo
2. Run `npm install`
3. Copy `.env.example` to `.env` and add your sandbox keys
4. Run tests: `npm test`

## Adding a New Provider
1. Create `src/providers/yourprovider.js`
2. Implement all 4 methods: `collect`, `disburse`, `balance`, `verify`
3. Add the provider to `src/core/client.js` factory
4. Add country mapping to the validation map
5. Add environment variables to `.env.example`
6. Write tests in `tests/yourprovider.test.js`
7. Add examples in `examples/`
8. Update the README provider table

## Code Standards
- Use async/await, no callbacks
- Always throw AfriLinkError subclasses, never raw errors
- Add JSDoc comments to all public methods
- Ensure tests pass before submitting PR

## Commit Message Format
- `feat:` new feature or provider
- `fix:` bug fix
- `docs:` documentation changes
- `test:` test additions or fixes
- `refactor:` code restructuring
