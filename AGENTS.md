# AGENTS.md

## Testing

After writing or changing tests, review them with the `test-guard` skill before reporting the work as done.

### DO

- Test observable behavior through public interfaces.
- Cover business rules, branches and boundary values.
- Structure each test as Arrange-Act-Assert.
- Reuse a named variable when an input passes through unchanged.
- Use independent literals as expected results of logic.
- Mock only system boundaries (network, database, filesystem, clock, randomness, third-party SDKs).
- Query UI elements by role or label.

### DON'T

- Write tests to raise coverage.
- Test framework, language or type system guarantees.
- Assert on CSS classes, inline styles or DOM structure.
- Recompute the expected value the way the code does.
- Mock internal modules or helpers.
- Rely on `toHaveBeenCalled()` or `expect.anything()` as the only check.
