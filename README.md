# dsh-plugin-market-launch

**Read-only generator of market-submission material: summarizes plugin name, category, install command and evidence from session metadata.**

This is one of 14 read-only observability plugins for the DSH agent lifecycle (theme: **Market Launch Kit**). It reads only metadata from session events — never prompts, tool bodies, or file contents — and makes no network calls.

## Install

```powershell
dsh plugin --profile web add dsh-plugin-market-launch
```

Requires Node `^22.19.0 || >=24` and DSH `>=0.2.0-rc.2 <0.3.0`.

## 30-second demo

1. Use DSH normally for a few turns.
2. In any session, type `/market-launch`.
3. You get a compact, read-only report; use `/market-launch --json` for machine-readable output.

```text
[market-launch] need plugins + evidence · 0 plugin(s) · 2 evidence event(s)
  no plugin names observed in this session
```

## What it reads

Session event metadata only: event types, tool names, token counts, and route names. Credential-looking values are redacted before display. No file contents or prompts are read, stored, or transmitted.

## License

MIT — SSHOOTING.
