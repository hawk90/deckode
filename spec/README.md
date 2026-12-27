# spec: state of the project

Machine-checked by `npm run check:spec` ([tools/check-spec.mjs](../tools/check-spec.mjs)). Edit items in place.
IDs are stable: never renumber or reuse one.

## features.yaml

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | `<PREFIX>-<NNN>`. The prefix must match `area` (map at the top of the file). |
| `title` | yes | Short name. |
| `area` | yes | A key of `areas`. |
| `milestone` | yes | `v0.1` or `later`. |
| `status` | yes | `todo`, `partial`, `done`, `dropped`. |
| `acceptance` | yes | Checkable criteria. May be empty only for `later`. |
| `evidence` | yes | `path` or `path::symbol`. The path must exist and the symbol must appear in it. |
| `decisions` | no | Related `D-*` ids. |
| `notes` | no | Gaps and caveats. Required for `dropped`. |

- `done`: usable through the CLI or public API, acceptance met, and `evidence` includes a test.
- `partial`: some acceptance met, or code exists that nothing reaches.

## decisions.yaml

Only choices that are hard to reverse. Fields: `id` (`D-NNN`), `title`, `status`, `decision`, `reason`, `reconsider_if`.

- `proposed`: a draft the user has not confirmed. `accepted`: confirmed by the user. `superseded`: also needs `superseded_by`.
- Never delete one. Replace it with a new id.

## stack.yaml

Fields: `name`, `role`, `status` (`candidate`, `adopted`, `rejected`), `scope` (`build`, `check`, `runtime`), `notes` (optional).
`adopted` means it is in `package.json` (checked). `rejected` needs `notes`.
