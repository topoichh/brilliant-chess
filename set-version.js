const fs = require("fs");
const v = require("./package.json").version;
const [a, b, c] = v.split(".").map(Number);
const code = a * 10000 + (b || 0) * 100 + (c || 0);
const p = "android/app/build.gradle";
let s = fs.readFileSync(p, "utf8");
s = s.replace(/versionCode\s+\d+/, "versionCode " + code).replace(/versionName\s+"[^"]*"/, 'versionName "' + v + '"');
fs.writeFileSync(p, s);
console.log("Version set to", v, "(code " + code + ")");
