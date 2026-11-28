# cucai

Small tools for working with AI coding agents, and the `cucai` plugin marketplace that ships them to Claude Code and Codex.

## Plugins

| Plugin | What it does |
|---|---|
| [cross-agent](cross-agent/) | Sends a message from one Agent session into another on the same Windows machine, across Claude Code, Codex and DeepSeek Harness. |

## Install

Claude Code:

```powershell
claude plugin marketplace add cucarol/cucai
```

```powershell
claude plugin install cross-agent@cucai
```

Codex:

```powershell
codex plugin marketplace add cucarol/cucai
```

```powershell
codex plugin add cross-agent@cucai
```

For DeepSeek Harness, see [cross-agent's install section](cross-agent/README.md#install).

## License

[MIT](LICENSE)
