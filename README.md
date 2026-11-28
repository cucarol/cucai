# cucai

cucai is a set of small tools for AI coding agents. It is also a plugin marketplace that installs the tools in Claude Code and Codex.

## Plugins

The marketplace has two plugins:

| Plugin | What it does |
|---|---|
| [cross-agent](cross-agent/) | Sends a message from one agent session into another on the same Windows computer, across Claude Code, Codex, and DeepSeek Harness. |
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

To install moyu, use `moyu@cucai` in place of `cross-agent@cucai`.

To use cross-agent with DeepSeek Harness, follow [Install in DeepSeek Harness](cross-agent/README.md#install-in-deepseek-harness).

## License

cucai is under the [MIT License](LICENSE).
