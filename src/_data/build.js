import { execSync } from "node:child_process";

function gitSha() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execSync("git rev-parse HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
}

const sha = gitSha();

export default {
  sha,
  shortSha: sha.slice(0, 7),
  repo: process.env.GITHUB_REPOSITORY || "DLtxt/DLtxt.github.io",
  year: new Date().getUTCFullYear(),
};
