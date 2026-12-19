// npm run setup-2fa → optional two-factor sign-in with an authenticator app
import { generateSecret, generateURI } from "otplib";
import qrcode from "qrcode-terminal";

const secret = generateSecret();
const uri = generateURI({ issuer: "Shikhar Portfolio", label: "admin", secret });

console.log("\nScan this with Google Authenticator, Microsoft Authenticator or Authy:\n");
qrcode.generate(uri, { small: true });
console.log(`\nCan't scan? Choose "Enter a setup key" in the app and type: ${secret}\n`);
console.log("Then add this line to server/.env (and to Render → Environment later):\n");
console.log(`ADMIN_TOTP_SECRET=${secret}\n`);
console.log("To turn 2FA off again, delete that line.\n");
