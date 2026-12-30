# Changelog

All notable changes to this project will be documented in this file.

## [calver-released]

<!-- USER-EDITABLE SECTION START -->
<!-- Add your curated release notes here. -->
<!-- USER-EDITABLE SECTION END -->

### 🚀 Features

- Gh repo create must seed the repo — bootstraps go through PRs (closes #7)
- Strip frontmatter and heading from vault body files on gh upload (closes #3)
- Glue-aware -R target resolution — drop the glued-short over-block (closes #27)
- *(rules)* Foreign-target gate follows -R/--repo presence, not command shape (closes #39)
- *(rules)* Lift the REPO_FLAG_ANCHOR leading-flag cap (? → *) — route any number of leading flag(+value) pairs (closes #41)
- *(rules)* Dynamic byte-diff block reason for the body-file rules (closes #43)
- *(rules)* Body-file reasons mirror received path + trace + slotted recipe (closes #50)
- *(rules)* Expand leading ~ in body-file paths via core helper (closes #53)
- Migrate to core command-first bash filter (closes #55) (closes #61) (closes #44)

### 🐛 Bug Fixes

- Correct reason-string quirks — issues/ path hint + merge grammar (closes #4)
- Restore vault path validation in missingVaultBodyFile (closes #12)
- *(rules)* Merge gate requires the closing keyword in --subject only (closes #15)
- (closes #17) pr-merge gate must not block gh pr merge --help
- *(rules)* Ship gh-repo-flag-before-subcommand — roster missing the -R gate (closes #19)
- Read the direct --body-file path through core ctx.readFile (closes #67) ([#68](https://github.com/cad0p/pi-steering-github/pull/68))
- Name each gh flag spelling once, -h as --homepage (closes #75)

### 🚜 Refactor

- *(rules)* Adopt @cad0p/pi-steering-flags for the -R redirect gate (closes #19)
- Adopt token-level info-only carve-out (closes #24)
- Src/ per-item layout (work-item-plugin structure) (closes #31)
- *(rules)* Declarative merge gate + cross-alias last-wins repo target (closes #23, closes #34)
- *(rules)* Extract foreignRepoTarget registered predicate, declarative repo target gate (closes #36)

### 📚 Documentation

- Fix stale H1-kept comments — the H1 is stripped too (closes #3)
- AGENTS.md — pinned base text (drop Goldmine variant) (closes #64) ([#65](https://github.com/cad0p/pi-steering-github/pull/65))

### 🧪 Testing

- Make rule-name extraction tolerant of the block-reason preamble (closes #46) ([#47](https://github.com/cad0p/pi-steering-github/pull/47))

### ⚙️ Miscellaneous Tasks

- Migrate hasFlag/getFlagValue to core root (closes #57)
- Bump flags to CalVer with P3 deletion (closes #57)
- Bump @cad0p/pi-steering-flags so the #68 release can publish (closes #69) ([#70](https://github.com/cad0p/pi-steering-github/pull/70))
- Bump @cad0p/pi-steering to 0.2.0-20261211.0 and pi-steering-flags to 0.1.1-20261211.0 (closes #71)
- A new build starts pi-config's own-packages run (closes #73)


## [Unreleased]

- Initial release: the `github` plugin for pi-steering, promoted from the live global-config prototype (2026-08-14) — PR issue-link policy + napkin vault body-file policy.
