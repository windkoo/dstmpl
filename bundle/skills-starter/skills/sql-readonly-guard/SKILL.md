---
name: sql-readonly-guard
description: Make an agent's database access provably read-only. Use when an agent runs caller-supplied SQL against a production, ERP, or analytics database, or when reviewing database-access code for write, DDL, or side-effect risk.
whenToUse: The task lets a model or a user-supplied string reach a database, or reviews a read-only claim about database access.
---

# SQL read-only guard

"Read-only" must be a property of the code path, not an adjective in a prompt.

## The mistake to avoid

Shape checks answer "does this look like a query". They miss what a well-formed `SELECT`
can still do:

```sql
SELECT pg_read_file('/etc/passwd');
SELECT * FROM dblink('host=attacker','SELECT 1') AS t(x int);
SELECT * FROM orders; EXEC xp_cmdshell 'whoami'
```

## Checklist

1. Pin the session: read-only transaction plus a statement timeout.
2. Restrict at the role: `SELECT` on an allowlist of schemas only.
3. Allowlist the shape: single statement, no `CALL`, `DO`, `COPY … TO PROGRAM`.
4. Deny the capability list that survives shape checks: `pg_read_file`, `dblink`,
   `lo_import`, `xp_cmdshell`, `OPENROWSET`.
5. Bound the result server-side.
6. Log the statement with role and duration before execution.

## Report

One of: enforced (and where), best-effort (and what is missing), or not enforced. Never say
"read-only" without naming the mechanism.
