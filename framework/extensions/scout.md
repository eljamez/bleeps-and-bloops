# Optional Extension: Scheduled Scout Patrol

**Default:** `proactive: off`

When opted in, `scripts/bleeps-scout` runs on a schedule to scan for failing tests, CI breaks, lint/type errors, dependency advisories, and friction-log items.

- Files findings as GitHub issues labeled `bleeps:found` (capped by `scout_cap`, default `2`).
- **Hard rule:** The scout only files issues for real defects or maintenance debt. It never invents or builds unticketed features.
