// Safe to run again and again: creates the Android project only if missing, then applies version, files and icon.
const { execSync } = require("child_process"), fs = require("fs");
const run = c => execSync(c, { stdio: "inherit" });
if (!fs.existsSync("android")) run("npx cap add android");
run("node set-version.js");
run("npx cap sync android");
fs.cpSync("icons/res", "android/app/src/main/res", { recursive: true });
console.log("OK: app icon files copied into android/app/src/main/res");
run("npx cap open android");
