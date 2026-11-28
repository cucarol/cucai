# cucai

Small tools for working with AI coding agents, and the `cucai` plugin marketplace that ships them to Claude Code and Codex.

## Plugins

| Plugin | What it does |
|---|---|
| [cross-agent](cross-agent/) | Sends a message from one Agent session into another on the same Windows machine, across Claude Code, Codex and DeepSeek Harness. |
| [moyu](https://github.com/cucarol/moyu) | Lets you play luck games (roulette, blackjack, Yacht dice) with your agent at a table in your browser; it wakes the agent on its turns through cross-agent. |

## Install

Claude Code:

```powershell
claude plugin marketplace add cucarol/cucai
```

```powershell
claude plugin install cross-agent@cucai
```

```powershell
claude plugin install moyu@cucai
```

Codex:

```powershell
codex plugin marketplace add cucarol/cucai
```

```powershell
codex plugin add cross-agent@cucai
```

```powershell
codex plugin add moyu@cucai
```

For DeepSeek Harness, see [cross-agent's install section](cross-agent/README.md#install).

## License

[MIT](LICENSE)
