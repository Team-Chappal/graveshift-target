# Grave Shift target

A small billing and pricing utility repository used as a real GitHub target for
[Grave Shift](https://github.com/Team-Chappal/graveshift) audits.

It contains intentional, real suppressed failures so the crew can prove them:

- a skipped discount test that fails when reopened
- an `eslint-disable-next-line no-undef` hiding an undeclared variable
- an `as any` hiding a TypeScript arithmetic type error
- a justified `eslint-disable-next-line` comment (kept by Scout)
- a `NOSONAR` marker parked because no style suppression can be proven without Sonar

Run the checks locally:

```bash
npm install
npm run lint
npm run typecheck
npm test
```
