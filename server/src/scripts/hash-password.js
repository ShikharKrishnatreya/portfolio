// npm run hash-password → asks for your admin password and prints the line to put in server/.env
import readline from "node:readline";
import bcrypt from "bcryptjs";

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  let muted = false;
  rl._writeToOutput = (s) => {
    if (!muted) rl.output.write(s);
  };
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
    muted = true;
  });
}

const pw = await ask("Choose an admin password (typing is hidden): ");
if (pw.length < 10) {
  console.error("✖ Use at least 10 characters.");
  process.exit(1);
}
const again = await ask("Type it again: ");
if (pw !== again) {
  console.error("✖ The passwords don't match.");
  process.exit(1);
}

const hash = await bcrypt.hash(pw, 12);
console.log("\nAdd this line to server/.env (and to Render → Environment later):\n");
console.log(`ADMIN_PASSWORD_HASH=${hash}\n`);
