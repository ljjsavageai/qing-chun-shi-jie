import fs from "node:fs";
import path from "node:path";
const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
fs.rmSync("dist", { recursive: true, force: true });
for (const [p, meta] of Object.entries(manifest)) {
  const b64 = fs.readFileSync(`assets-b64/${meta.hash}.txt`, "utf8").trim();
  const out = path.join("dist", p);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(b64, "base64"));
}
fs.copyFileSync("worker.js", "dist/_worker.js");
console.log("built", Object.keys(manifest).length, "assets + _worker.js");
