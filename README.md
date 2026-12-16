# Motion Path Check
A private React + TypeScript demo comparing keyboard focus in two synthetic menu fixtures. It does not import Radix or reproduce the real project’s implementation. Its sole action is a non-destructive placeholder.

## Open the preview
Open Motion-Path-Check.html directly in a modern browser. No install or server is needed. The mode badge follows your system or browser’s reduced-motion preference. Select Correct or Flawed; focus lands on Actions. Press Enter, Escape, and immediately Enter again. Each step reports the focused control.

| Fixture | Standard motion | Reduced motion |
| --- | --- | --- |
| Correct | Reopen focuses Rename | Reopen focuses Rename |
| Flawed | Reopen during the 800 ms exit keeps focus on Actions | Reopen focuses Rename |

The visible exit ghost is non-interactive and aria-hidden. The synthetic faulty implementation confuses an active exit timer with permission to focus the newly opened item. The correct fixture restores focus without waiting for the visual exit.

## Build and test
Use Node 22.12+ (or a current supported LTS). On Windows PowerShell:
```powershell
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd test
```
For Bash, use npm/npx without `.cmd`. `npm run build` type-checks and writes standalone `dist/index.html`; `npm run dev` is optional for editing. `CHROMIUM_PATH` can override Playwright's browser executable. The tests use the standalone built file directly by file URL, with real Playwright keyboard events and both media preferences. They do not test Safari or assistive technology.
