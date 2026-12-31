// Screenshots of chosen spots at one width, through an installed Chrome. No packages needed.
// node scripts/shoot.mjs <outDir> <width> <spots.json> [baseUrl] [reduced]
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [, , out, widthText, spotsFile, base = "http://localhost:3200", reduced] = process.argv;
const width = Number(widthText);
const height = Number(process.env.H) || (width < 500 ? 844 : width < 1000 ? 1024 : 860);
const spots = JSON.parse(readFileSync(spotsFile, "utf8"));
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "shoot-"));
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "--enable-gpu", "--use-angle=d3d11", `--window-size=${width},${height}`, "about:blank"]);
const ws = await new Promise((ok, no) => {
  let log = "";
  chrome.stderr.on("data", (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
  setTimeout(() => no(new Error("Chrome did not start")), 15000);
});
const port = new URL(ws).port;
const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((ok) => (socket.onopen = ok));
let id = 0;
const waiting = new Map();
const errors = [];
socket.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { waiting.get(m.id)?.(m); waiting.delete(m.id); }
  else if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  else if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) errors.push(m.params.args.map((a) => a.value ?? a.description).join(" "));
};
const send = (method, params = {}) => new Promise((ok) => { waiting.set(++id, ok); socket.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) errors.push(`script: ${r.result.exceptionDetails.exception?.description}`); return r.result.result?.value; };
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
await send("Runtime.enable");
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 1000 });
if (reduced) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Page.navigate", { url: base });
await wait(3500);
for (const s of spots) {
  const value = await run(`(async()=>{ ${s.run} })()`);
  await wait(s.wait ?? 1100);
  if (s.name) { const r = await send("Page.captureScreenshot", { format: "jpeg", quality: 82 }); writeFileSync(join(out, `${s.name}-${width}.jpg`), Buffer.from(r.result.data, "base64")); }
  if (s.print) console.log(width, s.name ?? "", JSON.stringify(value));
}
if (errors.length) console.log(width, "ERRORS", [...new Set(errors)].slice(0, 8));
await send("Browser.close");
process.exit(0);
