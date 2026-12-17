import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { hash } from "bcryptjs";

function ask(question: string): Promise<string> {
  const rl = createInterface({ input: stdin, output: stdout });
  return new Promise(resolve => rl.question(question, answer => { rl.close(); resolve(answer); }));
}

function askHidden(question: string): Promise<string> {
  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    throw new Error("Run this command in an interactive VS Code terminal so the password can be hidden.");
  }
  return new Promise((resolve, reject) => {
    stdout.write(question);
    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    const finish = (error?: Error) => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.removeListener("data", onData);
      stdout.write("\n");
      if (error) reject(error);
      else resolve(value);
    };
    const onData = (chunk: Buffer | string) => {
      for (const char of Buffer.from(chunk).toString("utf8")) {
        if (char === "\u0003") { finish(new Error("Setup cancelled.")); return; }
        if (char === "\r" || char === "\n") { finish(); return; }
        if (char === "\u007f" || char === "\b") { value = value.slice(0, -1); stdout.write("\b \b"); }
        else if (char >= " " && char <= "~") { value += char; stdout.write("*"); }
      }
    };
    stdin.on("data", onData);
  });
}

function setEnvValue(source: string, key: string, value: string) {
  const line = key + "=" + value;
  const pattern = new RegExp("^\\s*#?\\s*" + key + "\\s*=.*$", "m");
  return pattern.test(source) ? source.replace(pattern, line) : source.trimEnd() + "\n" + line + "\n";
}

async function main() {
  const emailInput = await ask("Admin email [admin@example.com]: ");
  const email = (emailInput.trim() || "admin@example.com").toLowerCase();
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) throw new Error("Enter a valid admin email.");
  const password = await askHidden("New admin password (minimum 12 characters, hidden): ");
  if (password.length < 12) throw new Error("Password must contain at least 12 characters.");
  const confirmation = await askHidden("Confirm password: ");
  if (password !== confirmation) throw new Error("Passwords do not match.");

  let env = "";
  try { env = await readFile(".env.local", "utf8"); } catch { /* create local env */ }
  env = setEnvValue(env, "ADMIN_EMAIL", email);
  env = setEnvValue(env, "ADMIN_PASSWORD_HASH", await hash(password, 12));
  env = setEnvValue(env, "AUTH_SECRET", randomBytes(32).toString("hex"));
  if (!/^\\s*AUTH_URL\\s*=/m.test(env)) env = setEnvValue(env, "AUTH_URL", "http://localhost:3000");
  await writeFile(".env.local", env.endsWith("\n") ? env : env + "\n", { mode: 0o600 });
  console.log("\nAdmin credentials saved in .env.local. Existing MongoDB settings were preserved.");
  console.log("Restart your app: npm run dev");
}

main().catch(error => {
  console.error("\nAdmin setup failed: " + (error instanceof Error ? error.message : String(error)));
  process.exitCode = 1;
});
