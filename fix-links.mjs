import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = join(process.cwd(), "public", "mirror");
for (const f of readdirSync(DIR)) {
  if (!f.endsWith(".html")) continue;
  let h = readFileSync(join(DIR, f), "utf8");
  h = h.split("https://mdafc.com/ar/terms-conditions/").join("/ar/terms-conditions");
  h = h.split("https://mdafc.com/#").join("/#");
  h = h.split("https://mdafc.com/").join("/");
  h = h.split("https://mdafc.com").join("/");
  writeFileSync(join(DIR, f), h);
}
console.log("done");
