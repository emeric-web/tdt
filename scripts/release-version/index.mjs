import { execFileSync } from "node:child_process";

// Le dépôt est privé. Seul le numéro de version des manifestes npm change
// avant que @semantic-release/git ne crée le commit de release.
export function prepare(_config, { cwd, env, nextRelease }) {
  execFileSync(
    "npm",
    [
      "version",
      nextRelease.version,
      "--no-git-tag-version",
      "--allow-same-version",
    ],
    { cwd, env, stdio: "inherit" },
  );
}
