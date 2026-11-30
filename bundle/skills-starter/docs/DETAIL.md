![A pack of skills installed as one bundle](preview.svg)

# Starter skills pack

Four skills delivered as a single DSH bundle. Installing it makes all four appear in the
agent's skill catalog; there is nothing else to configure.

## What it installs

One row, `ai-tpl-skills`, mounting `@deepseek-ai/dsh-skill-filesystem` a second time, rooted
at the `skills/` directory inside this package. The package carries no entry point: the root
path is resolved from the patch itself at activation.

## Skills

| Skill | Use when |
|---|---|
| `sql-readonly-guard` | caller-supplied SQL reaches a database |
| `api-error-contract` | designing or reviewing HTTP error responses |
| `changelog-from-commits` | turning a commit range into release notes |
| `assumption-log` | the request is underspecified and you must choose anyway |

## Notes

- `providerName: ai-tpl` is distinct from the built-in `filesystem` provider, so the pack
  never shadows project or user skills.
- Uninstalling the bundle removes the provider row and therefore the four skills.
