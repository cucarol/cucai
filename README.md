# cucai

cucai is a plugin marketplace for Claude Code and Codex. It lists two plugins for working with AI coding agents. Each plugin lives in its own repository.

## Plugins

| Plugin | What it does |
|---|---|
| [cross-agent](https://github.com/cucarol/cross-agent) | Sends a message from one agent session into another on the same computer, across Claude Code, Codex, DeepSeek Harness, and Antigravity. |
| [moyu](https://github.com/cucarol/moyu) | Lets you play roulette, blackjack, or Yacht dice with your agent at a table in your browser. cross-agent wakes the agent when its turn comes. |

## Install a plugin

To install a plugin in Claude Code, add the cucai marketplace, then install the plugin by name:

```shell
claude plugin marketplace add cucarol/cucai
claude plugin install cross-agent@cucai
```

To install a plugin in Codex, add the cucai marketplace, then add the plugin by name:

```shell
codex plugin marketplace add cucarol/cucai
codex plugin add cross-agent@cucai
```

To install moyu, use `moyu@cucai` in place of `cross-agent@cucai`. moyu needs cross-agent too.

To use cross-agent with DeepSeek Harness or Antigravity, follow [its README](https://github.com/cucarol/cross-agent#install-cross-agent).

## License

cucai is under the [MIT License](LICENSE).
