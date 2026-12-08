import { appBySlug, type App } from "@/data/apps";

export const HOMEBREW_INSTALL =
  '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"';

export type Plan = {
  picked: App[];
  formulae: App[];
  casks: App[];
  direct: App[];
};

export function planFor(slugs: Iterable<string>): Plan {
  const picked: App[] = [];
  for (const slug of slugs) {
    const app = appBySlug.get(slug);
    if (app) picked.push(app);
  }
  return {
    picked,
    formulae: picked.filter((a) => a.kind === "formula"),
    casks: picked.filter((a) => a.kind === "cask"),
    direct: picked.filter((a) => a.kind === "direct"),
  };
}

export function commandLines(plan: Plan, withHomebrew = false): string[] {
  const lines: string[] = [];
  if (withHomebrew) lines.push(HOMEBREW_INSTALL);
  if (plan.formulae.length) {
    lines.push(`brew install ${plan.formulae.map((a) => a.token).join(" ")}`);
  }
  if (plan.casks.length) {
    lines.push(`brew install --cask ${plan.casks.map((a) => a.token).join(" ")}`);
  }
  return lines;
}

export function appCommand(app: App): string | null {
  if (app.kind === "formula") return `brew install ${app.token}`;
  if (app.kind === "cask") return `brew install --cask ${app.token}`;
  return null;
}

export function brewfile(plan: Plan): string {
  const out = ["# Brewfile from Fresh Mac. Run in this folder: brew bundle", ""];
  const taps = new Set(
    plan.casks
      .map((a) => a.token!)
      .filter((t) => t.split("/").length === 3)
      .map((t) => t.split("/").slice(0, 2).join("/")),
  );
  for (const tap of taps) out.push(`tap "${tap}"`);
  for (const a of plan.formulae) out.push(`brew "${a.token}"`);
  for (const a of plan.casks) out.push(`cask "${a.token}"`);
  if (plan.direct.length) {
    out.push("", "# Not on Homebrew, download these yourself:");
    for (const a of plan.direct) out.push(`# ${a.name}: ${a.url}`);
  }
  return out.join("\n") + "\n";
}

export function summary(plan: Plan): string {
  const n = plan.picked.length;
  if (n === 0) return "Nothing on your Mac yet";
  const brew = plan.formulae.length + plan.casks.length;
  const apps = `${n} ${n === 1 ? "pick" : "picks"}`;
  if (brew === n) return `${apps}, all via Homebrew`;
  return `${apps}, ${brew} via Homebrew`;
}
