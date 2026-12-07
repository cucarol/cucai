# cucai

cucai is a plugin marketplace for Claude Code and Codex. It lists three plugins for working with AI coding agents. Each plugin lives in its own repository.

## Plugins

| Plugin | What it does |
|---|---|
| [cross-agent](https://github.com/cucarol/cross-agent) | Sends a message from one agent session into another on the same computer, across Claude Code, Codex, DeepSeek Harness, and Antigravity. |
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

To install moyu or tent, use `moyu@cucai` or `tent@cucai` in place of `cross-agent@cucai`. moyu needs cross-agent too. tent carries its own.

To use cross-agent with DeepSeek Harness or Antigravity, follow [its README](https://github.com/cucarol/cross-agent#install-cross-agent). To use tent with DeepSeek Harness, follow [its install guide](https://github.com/cucarol/tent/blob/main/docs/INSTALL.md#deepseek-harness).

## License

cucai is under the [MIT License](LICENSE).
