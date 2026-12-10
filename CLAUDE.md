# Project guide for agents

WarriorPilot Lite is a World of Warcraft addon for the **WoW: Forever** client (`## Interface: 16001`): a Warrior leveling HUD with Rage, XP/hour, time to level, between-pulls readiness, an in-combat flee warning, a next-steps guide with talent picks, mining stats and rotating tips. It is a solo project published at https://github.com/christosgkoros/warriorpilot.

## Stack

- Lua 5.1 (the WoW client's dialect), all addon code in `WarriorPilotLite.lua`, loaded by `WarriorPilotLite.toc`
- Tests: `tests/run_tests.lua` runs the real addon file against a WoW API mock in `tests/wowmock.lua`, with LuaJIT
- StyLua for formatting (`stylua.toml`), luacheck for linting (`.luacheckrc` declares the WoW API globals)
- No Node or package manager. Node is only used locally by the agent hooks in `.claude/hooks/`
- Tools: `brew install luajit stylua luacheck`

## Commands

| Task                                        | Command             |
| ------------------------------------------- | ------------------- |
| All checks (run before saying you are done) | `make check`        |
| Tests                                       | `make test`         |
| Lint                                        | `make lint`         |
| Format                                      | `make format`       |
| Format check (what CI runs)                 | `make format-check` |

## How the game picks up changes

This folder is the live addon inside the game install (`_forever_/Interface/AddOns/WarriorPilotLite`). There is no build step:

- A change to `WarriorPilotLite.lua` shows up after `/reload` in game.
- A change to the `.toc` (version, notes, SavedVariables, new files) needs a full game restart.
- Switching branches changes the addon the game loads at the next `/reload`.

## How to work in this repo

1. **Work comes from GitHub issues labelled `task`.** Read the issue's acceptance criteria and out-of-scope list before starting.
2. **Plan first** for anything bigger than a small fix: list the parts of `WarriorPilotLite.lua` you will touch and the tests you will add, and get the plan approved.
3. **Commit straight to `main` and push** once `make check` passes. This repo deliberately uses direct pushes, not PRs. One commit per feature or fix, subject `WarriorPilot Lite X.Y.Z: <summary>` with a bullet body. Never push when checks fail.
4. **Bump the version for every release** in all three places: the header comment on line 1 of `WarriorPilotLite.lua`, `local VERSION`, and `## Version:` in the `.toc`.
5. **Tests come with the change.** New behaviour gets a test in `tests/run_tests.lua`; a bug fix gets a test that failed before the fix. Drive the addon through events and `/wpl` commands as the existing tests do, and extend `tests/wowmock.lua` when the addon uses a new API.
6. **Keep changes small.** If a task grows past ~400 changed lines, stop and propose splitting it.

## Definition of done

- `make check` passes (format, lint, tests)
- New or changed behaviour is covered by tests
- The version is bumped in all three places if this is a release
- The user is told what to check in game with `/reload`, since the mock can't prove how the real client behaves

## Conventions

- **Never automate gameplay.** The addon never casts, targets, moves or performs protected actions. The one thing it changes is minimap tracking, out of combat.
- **Secret values.** In combat the client hides many values (`issecretvalue`). Read numbers through `Number()` and check `Secret()`; when a value can't be read, skip the check rather than guess. Pass Rage straight to the StatusBar without comparing it.
- Match spells by **name** (via `SpellName`) when any rank should count, and gate ability-specific tips and guidance on `IsPlayerSpell`.
- Thresholds and tunables live in the tables at the top of the file (`READY`, `FIGHT`, `TIP_ROTATE_SECONDS`, …).
- Per-character data lives in `WarriorPilotLiteDB` (SavedVariables). Keep restoring older saved shapes working; there is a test for 1.1.0 sessions.
- A new WoW global the addon reads goes in `.luacheckrc` `read_globals`.

## Boundaries

- Only edit files in this folder. Other folders in `Interface/AddOns/` are other addons, and `WTF/` holds SavedVariables the game overwrites on logout; the guard hook blocks edits to both.
- Do not force-push or skip hooks (`--no-verify`).
- Do not change CI, `.claude/` settings or this file unless the task is about them.
