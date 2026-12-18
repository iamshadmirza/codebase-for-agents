# Review guidelines

Use these when reviewing a diff in this package (human or agent).

* [ ] Edits landed in the file named by `docs/CONTEXT.md` for that concern.
* [ ] No new copy of the create gate; shared checks stay in `limits.ts`.
* [ ] Outsiders still import only from `src/index.ts`.
* [ ] `src/_generated/` untouched.
* [ ] Tests follow `docs/TEST_GUIDELINES.md` (seam, fail closed, no fantasy mocks).
* [ ] Docs updated in the same change when a flow or term moved.
