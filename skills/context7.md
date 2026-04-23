# Skill: context7

## Description
Retrieves up-to-date library documentation, API references, and code examples
via the context7 MCP server.

## When to Invoke
- Need to verify a specific library's current API signature
- Checking version compatibility
- Looking up correct usage patterns for a package

## How to Use
1. Call `mcp__context7-mcp__resolve-library-id` with the library name
2. Call `mcp__context7-mcp__query-docs` with the resolved ID and your query

## Example
```
resolve: "next" → /vercel/next.js
query: "App Router data fetching" → returns current docs
```

## Notes
- Always check the resolved library version matches your project's version
- Prefer this over web-search for API-level accuracy
