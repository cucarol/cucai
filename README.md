# cucai

cucai is a set of small tools for AI coding agents. It is also a plugin marketplace that installs the tools in Claude Code and Codex.

## Plugins

The marketplace has three plugins:

| Plugin | What it does |
|---|---|
| [cross-agent](cross-agent/) | Sends a message from one agent session into another on the same computer, across Claude Code, Codex, DeepSeek Harness, and Antigravity. |
| [moyu](https://github.com/cucarol/moyu) | Lets you play roulette, blackjack, or Yacht dice with your agent at a table in your browser. cross-agent wakes the agent when its turn comes. |
| [tent](https://github.com/cucarol/tent) | Keeps a project's context as a graph of what you want, what was said, and what came of it. A page in your browser shows what each agent session did, and comments on it reach the session you choose. It carries its own cross-agent. |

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

To install moyu or tent, use `moyu@cucai` or `tent@cucai` in place of `cross-agent@cucai`. moyu needs cross-agent too; tent carries its own.

To use cross-agent with DeepSeek Harness, follow [Install in DeepSeek Harness](cross-agent/README.md#install-in-deepseek-harness). To use it with Antigravity, follow [Install in Antigravity](cross-agent/README.md#install-in-antigravity). To use tent with DeepSeek Harness, follow [its install guide](https://github.com/cucarol/tent/blob/main/docs/INSTALL.md#deepseek-harness).

## License

cucai is under the [MIT License](LICENSE).
