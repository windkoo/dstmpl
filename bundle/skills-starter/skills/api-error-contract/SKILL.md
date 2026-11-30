---
name: api-error-contract
description: Define a stable error contract for an HTTP API. Use when designing error responses, reviewing inconsistent error handling, or documenting what clients can rely on when a request fails.
whenToUse: A task adds or reviews error responses, status codes, or error payloads for an HTTP or RPC API.
---

# API error contract

An error contract is the set of promises a client can code against when a request fails.
Design it once; every endpoint then inherits it.

## Promise only what is stable

Four things must never change without a version bump:

1. **Status code semantics** — which codes this API can return, and what each means here.
2. **A machine-readable code** — a stable string (`rate_limited`), never derived from prose.
3. **A correlation id** — one id that ties the response to a server log line.
4. **The retry story** — whether the caller may retry, and after how long.

Everything else (human messages, field names inside `details`) is best-effort.

## Shape

```json
{
  "error": { "code": "rate_limited", "message": "Too many requests", "retry_after_s": 30 },
  "request_id": "req_01H..."
}
```

One envelope for every failure, including 5xx. A client should not have to branch on
whether the body is JSON.

## Rules worth enforcing

- Never put a stack trace, SQL, or an internal hostname in `message`.
- Validation failures carry a field list; authorization failures carry nothing.
- 404 and 403 must not be distinguishable for resources the caller cannot see.
- `Retry-After` on 429 and 503, on the header *and* in the body.

## Review checklist

Report each as pass or fail with the endpoint named: envelope consistency, code stability,
request id propagation, retry headers, leak check.
