// Checks both marketplace files against the plugins they list, without the Claude or Codex CLI.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const json = (...p) => JSON.parse(readFileSync(join(root, ...p), "utf8"));
const claude = json(".claude-plugin", "marketplace.json");
const codex = json(".agents", "plugins", "marketplace.json");

test("both marketplaces are cucai and list the same plugins in the same order", () => {
  assert.equal(claude.name, "cucai");
  assert.equal(codex.name, "cucai");
  assert.deepEqual(
    codex.plugins.map((p) => p.name),
    claude.plugins.map((p) => p.name),
  );
  assert.equal(new Set(claude.plugins.map((p) => p.name)).size, claude.plugins.length);
});

test("each Claude Code entry points at a plugin of the same name", () => {
  for (const p of claude.plugins) {
    assert.ok(p.description, `${p.name} has a description`);
    if (typeof p.source === "string") {
      assert.ok(p.source.startsWith("./"), `${p.name}: a local source starts with ./`);
      assert.equal(json(p.source, ".claude-plugin", "plugin.json").name, p.name);
    } else if (p.source.source === "github") {
      assert.match(p.source.repo, /^[\w.-]+\/[\w.-]+$/, `${p.name}: repo is owner/name`);
    } else {
      assert.equal(p.source.source, "git-subdir", `${p.name}: source kind`);
      assert.match(p.source.url, /^https:\/\//, `${p.name}: url`);
      assert.ok(p.source.path && !/^\.\/?$/.test(p.source.path), `${p.name}: git-subdir needs a subfolder, not the repository root`);
    }
  }
});

// Codex drops an entry it cannot use without an error, so the shape is checked here.
test("each Codex entry has a source Codex accepts", () => {
  for (const p of codex.plugins) {
    assert.equal(p.policy?.installation, "AVAILABLE", `${p.name}: policy.installation`);
    assert.ok(p.category, `${p.name} has a category`);
    const s = p.source;
    if (s.source === "local") {
      assert.ok(s.path.startsWith("./"), `${p.name}: a local path starts with ./`);
      const manifest = json(s.path, ".codex-plugin", "plugin.json");
      assert.equal(manifest.name, p.name);
      if (manifest.skills) assert.ok(existsSync(join(root, s.path, manifest.skills)), `${p.name}: skills folder exists`);
    } else if (s.source === "url") {
      assert.match(s.url, /^https:\/\/.+\.git$/, `${p.name}: url`);
    } else {
      assert.equal(s.source, "git-subdir", `${p.name}: source kind`);
      assert.match(s.url, /^https:\/\//, `${p.name}: url`);
      assert.ok(s.path && !/^\.\/?$/.test(s.path), `${p.name}: git-subdir needs a subfolder, not the repository root`);
    }
  }
});

test("cross-agent's manifests agree on its version", () => {
  const versions = [
    json("cross-agent", "package.json").version,
    json("cross-agent", "dsh", "package.json").version,
    json("cross-agent", ".claude-plugin", "plugin.json").version,
    json("cross-agent", ".codex-plugin", "plugin.json").version,
  ];
  assert.equal(new Set(versions).size, 1, versions.join(", "));
  assert.ok(json("cross-agent", "hooks", "hooks.json").hooks.SessionStart);
});
