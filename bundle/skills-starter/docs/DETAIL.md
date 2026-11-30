![A pack of skills installed as one bundle](preview.svg)

# Starter skills pack

Three skills delivered as a single DSH bundle. Installing it makes all three appear in the
agent's skill catalog; there is nothing else to configure.

## What it installs

One row, `ai-tpl-skills`, mounting this package. Its entry point mounts the filesystem skill
provider a second time with `includeDefaultRoots: false`, rooted at the `skills/` directory
inside the package — so the pack is self-contained and carries no copy of the provider.

## Skills

| Skill | Use when |
|---|---|
| `sql-readonly-guard` | caller-supplied SQL reaches a database |
| `api-error-contract` | designing or reviewing HTTP error responses |
| `changelog-from-commits` | turning a commit range into release notes |

## Notes

- `providerName: ai-tpl` is distinct from the built-in `filesystem` provider, so the pack
  never shadows project or user skills.
- Uninstalling the bundle removes the provider row and therefore the three skills.
