# Changelog

## 1.2.1

### Explorer

- Remember "Start in last visited folder" independently per WSL distribution (#386) and apply the same setting to the Windows pane (#388).
- Prevent failed back/forward navigation from duplicating the current folder into the opposite history stack (#414).
- Add keyboard navigation, alphabetical sorting, auto-sync to the current directory, and distro-switch refresh to the folder tree (#341).
- Allow drilling down into subfolders and jumping directly to the largest files in the folder size panel (#339), and clearly mark unreadable directories and partial totals (#312).
- Add shortcut navigation, `~` home expansion, copy current path, and clear-search actions to the path and search bar (#346).
- Fix built-in editor character corruption, prevent saving into the wrong distribution after switching, and fix in-document find (#335).
- Calculate real folder sizes in the Properties dialog, add symlink-target copy and retry controls, and stop fabricating unknown permissions or owners (#349).
- Report Trash read failures instead of showing an empty list, and add search, select all, copy original path, and refresh (#353).
- Support arrow-key and first-letter navigation in context menus and restore focus to the file list on close (#357).
- Stop completed or failed file transfers from staying animated as in-progress and prevent duplicate cancel submissions (#361).
- Create numbered copies when pasting into the same folder instead of failing with "already exists" (#329), and update search results immediately after delete or rename (#332).
- Fix Linux attribute/type detection and permission-error classification on localized WSL distributions (#296).

### Dashboard, Diagnostics & Console

- Prevent the "Windows executables only" tools filter from locking the list in an empty state when zero items match (#411).
- Deduplicate low-disk-space warnings when `/home` shares the same filesystem as `/` (#398).
- Fix byte-size boundary rounding (`1,024 KB` / `1,024 MB`, `1024.0 MiB` / `1024MB`, and Docker reclaimable `1000kB` / `1000MB`) across Explorer, Dashboard, Docker card, WSL settings table, and Copy for LLM (#392, #394, #396).
- Report unknown instead of "no tools" in Copy for LLM when tool discovery has not finished or failed (#401).
- Preserve previous measurements and avoid false zero, uninstalled, or unmounted states when disk, connection/process, tool, inotify, or drive-mount queries fail or time out (#314, #316, #318), and mark partial disk-consumer cache totals when permissions block full scans (#298).
- Clear stale per-distro results, re-mask revealed secrets, and drop late responses on distribution switch across Environment Variables (#372), Package Finder / Updates / Dev Stacks (#375), Environment Doctor (#377), and Recovery (#379).
- Preserve service logs returned with hint messages and add line search, refresh, and command preparation in the service log dialog (#367).
- Respect custom WSL automount `root` paths in configuration diagnostics, drive listing (#294), and AI command path resolution (#308).
- Fix VM memory limit parsing with inline `.wslconfig` comments (#300), port-forwarding status and repair suggestions for rules targeting other hosts (#304), and post-switch/refresh port reachability and false service warnings (#306).
- Fix opening Explorer locations and the built-in editor directly from Dashboard config and tool entries (#320).
- Fix the console stalling after the first command in default prompt-less mode (#302), and keep cleared console output from reappearing after switching distributions (#323).

### Security, Settings & Test Infrastructure

- Mask secret and credential values from WSL configuration files across the UI, diagnostic bundles, and MCP responses (#310).
- Preserve saved settings instead of silently overwriting them with defaults when the settings file is temporarily unreadable (#326).
- Align fixture Explorer backend validation for Windows exports (#234) and trash collision naming (#236), and stabilize unit test reliability (#405), including MCP HTTP tests that could pick a port blocked by `fetch` on hosts whose dynamic port range starts at 1024 (#419).

## 1.2.0

- Stop console windows from flashing every second or two on Windows 11 with Windows Terminal as the default terminal. Each `wsl.exe -d` start makes WSL open a console for `wslhost.exe` that WSLPad's hidden-window flags cannot reach, and one dashboard tick used to start six of them. A tick's in-distro queries now share a single `wsl.exe`, the liveness probe and the installed-distro list reuse recent answers, and firewall, DNS, port-proxy, Defender and elevation reads are cached for minutes. Measured on Windows 11 build 26200 over 30 s: 70 → 13 wslhost consoles with the window on screen.
- Poll at the configured pace only while the window is on screen. Minimized, hidden or in the tray, the tiers stretch to at least 1 min / 5 min / 15 min (measured: 90 → 0 wslhost consoles in 30 s minimized), and anything stale refreshes the moment the window comes back.
- Start every child process through one module that enforces `windowsHide`, piped stdio, no shell and no detached console, and run PowerShell with `-NoProfile -NonInteractive -WindowStyle Hidden`. A lint rule and a regression test fail any launch that skips these rules.

- Add one versioned Developer Environment Context shared by `Copy for LLM → Agent context` and MCP, so both paths report the same bounded environment snapshot.
- Add the read-only MCP tools `GetDeveloperEnvironmentContext` and `GetEnvironmentDoctor`. The former returns the full context in Markdown and JSON; the latter returns Environment Doctor checks and prepared suggestions without running commands.
- Document the new context and tools in the MCP guide, architecture guide, and localized READMEs. The MCP catalog now contains 42 tools.
