// widget-starter/check-widget.mjs
import { open } from "node:fs/promises";

// src/shared/widget-format.js
var format = "afterbell.widget/v1";
var maxBytes = 16 * 1024;
var symbols = ["active", "JUP", "BONK", "PYTH"];
var plain = (s, n) => typeof s === "string" && s.length <= n && s.trim() && !/[\ud800-\udfff]/u.test(s) && !/[\x00-\x09\x0b-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/u.test(s);
var single = (s, n) => plain(s, n) && !s.includes("\n");
var object = (o, keys) => o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).every((key) => keys.includes(key));
function requireValue(valid, error) {
  if (!valid) throw new Error(error);
}
function validateWidget(data) {
  requireValue(
    object(data, ["format", "id", "name", "version", "description", "blocks"]) && data.format === format,
    "Expected a decamp v1 widget.json with supported fields only."
  );
  requireValue(single(data.id, 64) && /^[a-z0-9][a-z0-9._-]*$/.test(data.id), "Check the widget ID.");
  requireValue(
    single(data.version, 20) && /^(0|[1-9]\d{0,5})(\.(0|[1-9]\d{0,5})){2}$/.test(data.version),
    "Use a version like 1.0.0."
  );
  requireValue(single(data.name, 48), "Enter a name of up to 48 characters.");
  if (data.description !== void 0) requireValue(plain(data.description, 180), "Check the widget description.");
  requireValue(Array.isArray(data.blocks) && data.blocks.length >= 1 && data.blocks.length <= 6, "Include 1 to 6 blocks.");
  for (const b of data.blocks) {
    switch (b?.type) {
      case "quote":
        requireValue(object(b, ["type", "symbol", "trend"]) && symbols.includes(b.symbol) && (b.trend === void 0 || typeof b.trend === "boolean"), "Check the quote symbol and trend.");
        break;
      case "stats":
        requireValue(object(b, ["type", "symbol", "fields"]) && symbols.includes(b.symbol) && Array.isArray(b.fields) && b.fields.length >= 1 && b.fields.length <= 3 && b.fields.every((key) => ["open", "high", "low", "volume"].includes(key)) && new Set(b.fields).size === b.fields.length, "Choose up to three distinct market stats.");
        break;
      case "clock":
        requireValue(
          object(b, ["type", "zone", "label"]) && single(b.zone, 64) && single(b.label, 32),
          "Check the clock label and time zone."
        );
        try {
          new Intl.DateTimeFormat("en", { timeZone: b.zone });
        } catch {
          throw new Error("Use a time zone like Asia/Seoul or UTC.");
        }
        break;
      case "text":
        requireValue(object(b, ["type", "text"]) && plain(b.text, 400), "Enter 1 to 400 characters of plain text.");
        break;
      default:
        throw new Error("Unsupported block. Use quote, stats, clock or text.");
    }
  }
  requireValue(new TextEncoder().encode(JSON.stringify(data, null, 2)).length <= maxBytes, "Widget exceeds 16 KB.");
  return data;
}
function newer(version, installed) {
  const parts = installed.split(".").map(Number);
  for (const [index, current] of version.split(".").map(Number).entries()) {
    if (current !== parts[index]) return current > parts[index];
  }
  return false;
}
function parseWidget(text) {
  requireValue(typeof text === "string" && new TextEncoder().encode(text).length <= maxBytes, "Widget exceeds 16 KB.");
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Choose a valid widget.json file.");
  }
  return validateWidget(data);
}
function decodeWidget(bytes) {
  requireValue(bytes.byteLength <= maxBytes, "Widget exceeds 16 KB.");
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("Choose a UTF-8 widget.json file.");
  }
  return parseWidget(text);
}

// widget-starter/check-widget.mjs
async function readManifest(path) {
  const file = await open(path, "r");
  try {
    const stat = await file.stat();
    if (!stat.isFile() || stat.size > maxBytes) throw Error("Choose a regular file up to 16 KiB.");
    return decodeWidget(await file.readFile());
  } finally {
    await file.close();
  }
}
try {
  const [path = "widget.json", prior, ...extra] = process.argv.slice(2);
  if (extra.length) throw Error("Usage: node check-widget.mjs [widget.json] [previous.json]");
  const next = await readManifest(path);
  if (prior) {
    const installed = await readManifest(prior);
    if (next.id !== installed.id) throw Error("Keep the widget ID unchanged for updates.");
    if (!newer(next.version, installed.version)) throw Error("Increase the version above " + installed.version + ".");
  }
  console.log(next.id + " v" + next.version + " \xB7 " + next.blocks.length + " blocks \xB7 OK");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
