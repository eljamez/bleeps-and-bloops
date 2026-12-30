# Optional Extension: Chore Auto-Merge Lane

**Default:** `chore_lane: off`

When opted in, low-risk maintenance PRs (such as Renovate dependency patches or docs-drift syncs) can be classified by `scripts/classify-pr` and squash-merged into `develop` by `.github/workflows/chore-lane.yml` once all required checks pass and the `bleeps:hold` label is absent.

- **Hard rule:** Features never enter the chore lane. Chores never build unticketed features.
- **Setup details:** See [docs/chore-lane-setup.md](../../docs/chore-lane-setup.md).
